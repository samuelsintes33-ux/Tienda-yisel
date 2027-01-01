const { app, BrowserWindow, Tray, Menu, Notification, ipcMain, shell, clipboard, dialog, powerSaveBlocker } = require('electron');
const fs = require('fs'), path = require('path'), http = require('http'), os = require('os');
let win, tray, server, key = '', background = true, quitting = false, block = null;
const data = f => path.join(app.getPath('userData'), f);
const load = f => { try { return JSON.parse(fs.readFileSync(data(f), 'utf8')); } catch (e) { return []; } };
const store = (f, v) => fs.writeFileSync(data(f), JSON.stringify(v));
let notes = [], alarms = [];

// red Wi-Fi: el mismo protocolo que el servidor de Android
function lanStart({ key: k, reset }) {
  key = String(k);
  if (reset) fs.rmSync(data('lan.dat'), { force: true });
  if (server) return;
  server = http.createServer((req, res) => {
    const q = new URL(req.url, 'http://x').searchParams, chunks = [];
    let size = 0;
    req.on('data', c => { size += c.length; if (size > 8e6) req.destroy(); else chunks.push(c); });
    req.on('end', () => {
      const send = (code, body) => { res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end(body); };
      if (q.get('k') !== key) return send(403, '');
      let cur = 0, saved = '';
      try { const t = fs.readFileSync(data('lan.dat'), 'utf8'), i = t.indexOf('\n'); cur = +t.slice(0, i); saved = t.slice(i + 1); } catch (e) {}
      const v = +q.get('v');
      if (req.method === 'POST' && v === cur) {
        fs.writeFileSync(data('lan.tmp'), (cur + 1) + '\n' + Buffer.concat(chunks).toString('utf8'));
        fs.renameSync(data('lan.tmp'), data('lan.dat'));
        return send(200, 'ok\n' + (cur + 1) + '\n');
      }
      send(200, 'no\n' + cur + '\n' + (v !== cur ? saved : ''));
    });
  });
  server.on('error', () => { server = null; });
  server.listen(8787, '0.0.0.0');
}

function show() { if (win) { win.show(); win.focus(); } }
function notify(title, body) { const n = new Notification({ title, body }); n.on('click', show); n.show(); }
// mientras haya alarmas pendientes, la laptop no entra en suspensión
function awake() {
  if (alarms.length && block === null) block = powerSaveBlocker.start('prevent-app-suspension');
  if (!alarms.length && block !== null) { powerSaveBlocker.stop(block); block = null; }
}
async function ring(a) {
  show(); win.flashFrame(true); notify('⏰ Alarma', a.message);
  const beep = setInterval(() => win.webContents.executeJavaScript(
    "(()=>{const c=new AudioContext(),o=c.createOscillator();o.frequency.value=880;o.connect(c.destination);o.start();setTimeout(()=>c.close(),600)})()", true), 1000);
  await dialog.showMessageBox(win, { type: 'warning', title: 'Alarma', message: '⏰ ' + a.message, buttons: ['Apagar alarma'] });
  clearInterval(beep);
}
function tick() {
  const now = Date.now();
  const due = notes.filter(n => n.at <= now), ready = alarms.filter(a => a.at <= now);
  if (due.length) { notes = notes.filter(n => n.at > now); store('notes.json', notes); due.slice(-3).forEach(n => notify(n.title, n.body)); }
  if (ready.length) { alarms = alarms.filter(a => a.at > now); store('alarms.json', alarms); awake(); ready.forEach(ring); }
}

const handlers = {
  http: async ({ url, method, data: body, headers, readTimeout }) => {
    const r = await fetch(url, { method, body, headers, signal: AbortSignal.timeout(readTimeout || 10000) });
    return { status: r.status, data: await r.text() };
  },
  lanStart,
  lanStop: () => { if (server) { server.close(); server = null; } },
  ips: () => ({ ips: Object.values(os.networkInterfaces()).flat().filter(i => i.family === 'IPv4' && !i.internal && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(i.address)).map(i => i.address).join(' o ') }),
  background: ({ on }) => { background = on; },
  alarm: async a => {
    if (a.list) {
      const r = await dialog.showMessageBox(win, { title: 'Mis alarmas', message: alarms.map(x => new Date(x.at).toLocaleString('es') + '  ' + x.message).join('\n') || 'No hay alarmas.', buttons: alarms.length ? ['Cerrar', 'Borrar todas'] : ['Cerrar'] });
      if (r.response === 1) { alarms = []; store('alarms.json', alarms); awake(); }
      return;
    }
    const at = new Date(); at.setHours(a.hour, a.minute, 0, 0);
    if (at <= new Date()) at.setDate(at.getDate() + 1);
    alarms.push({ at: at.getTime(), message: a.message }); store('alarms.json', alarms); awake();
  },
  write: ({ path: p, data: d, directory, encoding }) => {
    const root = directory === 'CACHE' ? app.getPath('temp') : app.getPath('documents');
    const full = path.resolve(root, p);
    if (!full.startsWith(path.resolve(root) + path.sep)) throw new Error('Ruta no válida');
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, Buffer.from(d, encoding === 'utf8' ? 'utf8' : 'base64'));
    return { uri: full };
  },
  share: ({ text, files }) => {
    if (text) { clipboard.writeText(text); notify('Gestor de tienda', 'Texto copiado. Pégalo donde quieras enviarlo.'); }
    else if (files && files.length) shell.showItemInFolder(files[0]);
  },
  pending: () => ({ notifications: notes.map(n => ({ id: n.id })) }),
  cancel: ({ notifications }) => { const ids = new Set(notifications.map(n => n.id)); notes = notes.filter(n => !ids.has(n.id)); store('notes.json', notes); },
  schedule: ({ notifications }) => {
    notes.push(...notifications.map(n => ({ id: n.id, title: n.title, body: n.body, at: new Date(n.schedule.at).getTime() })));
    store('notes.json', notes);
  }
};

if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(() => {
  app.setAppUserModelId('com.gestordetienda.app');
  notes = load('notes.json'); alarms = load('alarms.json');
  for (const [n, f] of Object.entries(handlers)) ipcMain.handle(n, (e, a) => f(a || {}));
  const icon = path.join(__dirname, 'icon-192.png');
  win = new BrowserWindow({ width: 1200, height: 800, minWidth: 380, minHeight: 560, icon, autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), backgroundThrottling: false } });
  win.loadFile('index.html');
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
  // cerrar la ventana la deja junto al reloj, sincronizando
  win.on('close', e => { if (background && !quitting) { e.preventDefault(); win.hide(); } });
  tray = new Tray(icon);
  tray.setToolTip('Gestor de tienda');
  tray.setContextMenu(Menu.buildFromTemplate([{ label: 'Abrir', click: show }, { label: 'Salir', click: () => { quitting = true; app.quit(); } }]));
  tray.on('click', show);
  app.on('second-instance', show);
  awake(); setInterval(tick, 5000);
});
app.on('before-quit', () => { quitting = true; });
