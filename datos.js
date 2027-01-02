async function load(){
 try{const o=indexedDB.open('micaja',1);o.onupgradeneeded=()=>o.result.createObjectStore('k');db=await req(o);const get=k=>req(db.transaction('k').objectStore('k').get(k));S=await get('s');if(S){const f=await get('photo'),g=await get('sign');if(f!==undefined)S.photo=f||undefined;if(g!==undefined)S.sign=g}}catch(e){db=null}
 S=S||seed();S.size=S.size||16;S.draft=S.draft||{};S.dev=S.dev??true;S.gastos=S.gastos||[];S.memo=S.memo||[];S.ops=S.ops||[];S.done=S.done||[];if(S.ver!==undefined||S.lver!==undefined)S.synced=true;record();if(S.lanMode=='hub'&&NAT)NAT.LanServer.start({key:S.lanKey});setTimeout(()=>backup(true),6000);S.bills=S.bills||[];setTimeout(rate,800);S.log=S.log||[];S.notes=S.notes||{};S.closeAt=S.closeAt||{};S.devId=S.devId||Date.now().toString(36)+Math.random().toString(36).slice(2,12);S.rev=S.rev||1;S.sent=S.sent||0;setTimeout(sync,1500);S.mov=S.mov||[];S.seq=S.seq||0;S.sign=S.sign||{};S.who=S.who||'both';S.view=S.view||'grid';S.sort=S.sort||'cat';
 const sub={1:'Soda',2:'Dulces',3:'Caramelos',4:'Barras',5:'Mixtos',6:'En polvo'};S.P.forEach(p=>p.sub=p.sub??sub[p.id]??'');try{navigator.storage.persist()}catch(e){}
 S.P.forEach(p=>p.lots=p.lots||[{q:Math.max(0,p.a+p.t+p.e),c:p.costo}]);S.rate=S.rate||0;S.rates=S.rates||{};role=S.role||'';tab=role=='v'?'Cierre':role?'Almacén':'';render();
}
function save(m){
 S.rev++;syncErr='';setTimeout(sync,150);record();
 S.log.unshift({t:Date.now(),who:role=='d'?'Dueña':'Vendedora',m});S.log=S.log.slice(0,1000);
 const fail=()=>say('No se pudo guardar en este equipo. Exporta un respaldo.');
 try{const x=store();x.oncomplete=()=>say(m);x.onerror=fail}catch(e){fail()}
 render();
}
let sub='',hd='',open=false,fopen=false,per='Día',reg=null;
const VER='0.9.11';
function take(p,n){const used=[];while(n>0&&p.lots.length){const l=p.lots[0],q=Math.min(n,l.q);if(q)used.push({q,c:l.c});l.q-=q;n-=q;if(!l.q)p.lots.shift()}if(n>0)used.push({q:n,c:p.costo});return used}
const rateLine=k=>S.rates[k]?`Tasa del ${fdate(k)}: 1 USD = ${S.rates[k]} CUP (elTOQUE o registrada a mano)`:'';
const usd=(v,r)=>r?`<small>≈ ${(v/r).toFixed(2)} USD</small>`:'';
function calendar(){const y=month.getFullYear(),m=month.getMonth(),gap=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();
 return`<div class="r"><button data-month="-1">Anterior</button><b style="text-align:center">${month.toLocaleDateString('es',{month:'long',year:'numeric'})}</b><button data-month="1">Siguiente</button></div><p></p><div class="cal">${[...'LMMJVSD'].map(x=>`<small>${x}</small>`).join('')+'<span></span>'.repeat(gap)}${Array.from({length:n},(_,i)=>{const k=day(new Date(y,m,i+1));return`<button data-day="${k}" class="${k==sel?'on':''} ${S.days[k]?'has':''}">${i+1}</button>`}).join('')}</div>`}
let expr='';
const UNITS={'Libra':453.59237,'Kilogramo':1000,'Gramo':1,'Onza':28.349523,'Arroba (25 lb)':11339.809,'Quintal (100 lb)':45359.237};
const fmt=n=>n.toLocaleString('es',{maximumFractionDigits:3});
function solve(s){const t=((s[0]=='−'?'0':'')+s).match(/\d*\.?\d+%?|[+−×÷]/g)||[];if(!t.length)return 0;
 const num=x=>x.endsWith('%')?parseFloat(x)/100:+x;let total=0,sign=1,term=num(t[0]);
 for(let i=1;i+1<t.length;i+=2){const o=t[i],x=t[i+1];if(o=='×')term*=num(x);else if(o=='÷')term/=num(x);else{total+=sign*term;sign=o=='+'?1:-1;term=x.endsWith('%')?total*parseFloat(x)/100:num(x)}}
 return total+sign*term}
function press(k){if(k=='C')expr='';else if(k=='⌫')expr=expr.slice(0,-1);else if(k=='='){const r=solve(expr);expr=isFinite(r)?String(+r.toFixed(6)).replace('-','−'):''}
 else if('+−×÷'.includes(k))expr=expr.replace(/[+−×÷]$/,'')+(expr?k:'');else if(k=='.'){if(!/\.\d*$/.test(expr))expr+=/\d$/.test(expr)?'.':'0.'}else if(k=='%'){if(/\d$/.test(expr))expr+='%'}else if(!expr.endsWith('%'))expr+=k;
 $('#scr').textContent=expr||'0'}
const opt=sel=>Object.keys(UNITS).map(u=>`<option ${u==sel?'selected':''}>${u}</option>`).join('');
const inp=(id,l,v='')=>`<label>${l}<input type="number" inputmode="decimal" id="${id}" data-conv value="${v}"></label>`;
const tools=()=>`${alarmBox()}${memoBox()}<div class="k"><div id="scr" aria-live="polite">${expr||'0'}</div><div class="keys">${['C','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='].map(k=>`<button data-key="${k}" ${k=='='?'class="pr" style="grid-column:span 2"':''}>${k}</button>`).join('')}</div></div>
<details class="k"><summary>⚖️ Peso</summary>${inp('w','Cantidad')}<label>De<select id="wf" data-conv>${opt('Libra')}</select></label><label>A<select id="wt" data-conv>${opt('Kilogramo')}</select></label><p id="wr"></p>${inp('wp','Precio de cada unidad del primer peso (opcional)')}</details>
<details class="k"><summary>💵 Dólar</summary>${inp('rate','Tasa: pesos por 1 USD',S.rate||'')}<small id="src">${rateInfo()}</small><p><button data-act="rate">Guardar tasa a mano</button></p>${inp('ca','Cantidad de dinero')}<p id="cr"></p></details>`;
function calc(){const w=+$('#w').value,f=$('#wf').value,t=$('#wt').value,pr=+$('#wp').value,a=+$('#ca').value,r=+$('#rate').value;
 $('#wr').innerHTML=w?`<b>${fmt(w*UNITS[f]/UNITS[t])}</b> ${t}`+(pr?`<br>Total a cobrar: <b>${fmt(w*pr)} $</b>`:''):'';
 $('#cr').innerHTML=a&&r?`Si son pesos: <b>${fmt(a/r)} USD</b><br>Si son dólares: <b>${fmt(a*r)} CUP</b>`:''}
async function updates(){if(NAT){say('Buscando…');try{const r=await(await fetch('https://api.github.com/repos/samuelsintes33-ux/Tienda-yisel/releases/latest',{signal:AbortSignal.timeout(20000)})).json(),a=r.assets?.find(x=>x.name.endsWith(window.Capacitor.platform=='win'?'.exe':'.apk'));if(!a||r.tag_name=='v'+VER)return say('Ya tienes la última versión.');say(`Descargando ${r.tag_name}. Instálala encima, sin desinstalar.`);window.open(a.browser_download_url,'_system')}catch(e){say('Sin conexión. Inténtalo más tarde.')}return}if(!reg)return say('Las actualizaciones funcionan en la app instalada desde tu sitio web.');
 try{await reg.update();const w=reg.installing||reg.waiting;if(!w)return say('Ya tienes la última versión.');
  const go=()=>{if(w.state=='installed'){navigator.serviceWorker.oncontrollerchange=()=>location.reload();w.postMessage('skip')}};w.onstatechange=go;go()}catch(e){say('Sin conexión. Inténtalo más tarde.')}}
const dlp=window.claude?.use?claude.use('downloads').catch(()=>null):Promise.resolve(null);
const fdate=k=>k.split('-').reverse().join('/');
function report(k){const d=S.days[k];return['CIERRE DE TIENDA '+fdate(k),'',...d.flatMap(r=>{const v=r.ini+r.ent-r.dev-r.fin;return[r.n,`  Inicio ${r.ini} | Entró ${r.ent}${r.dev?' | Devol. '+r.dev:''} | Quedan ${r.fin} | Vendido ${v} = ${money(v*r.venta)}`]}),'','TOTAL VENDIDO: '+money(sums(d).v),...(S.rates[k]?[`≈ ${(sums(d).v/S.rates[k]).toFixed(2)} USD`,rateLine(k)]:[])]}
function sheet(w,hh){const c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,w,hh);
 g.box=(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(x,y,a,b)};g.put=(t,x,y,size,col,bold,align,max)=>{g.fillStyle=col;g.font=`${bold?700:400} ${size}px system-ui,sans-serif`;g.textAlign=align||'left';g.fillText(t,x,y,max)};return[c,g]}
function wrap(t,n){const out=[];String(t).split('\n').forEach(line=>{let l='';line.split(' ').forEach(w=>{if((l+w).length>n&&l){out.push(l.trim());l=''}l+=w+' '});out.push(l.trim())});return out}
function picture(k){const cat=r=>S.P.find(p=>p.id==r.id)?.cat||'General',rows=[...S.days[k]].sort((a,b)=>cat(a).localeCompare(cat(b))),dev=rows.some(r=>r.dev);
 const cols=[['Inicio',90],['Entró',90],...(dev?[['Devol.',90]]:[]),['Quedan',100],['Vendido',100],['Importe',170]],W=1120,nameW=W-60-170-cols.reduce((s,c)=>s+c[1],0);
 const note=S.notes[k]?wrap(S.notes[k],80):[],nh=60+Math.max(2,note.length)*32,top=160,H=top+52+rows.length*52+64+nh+270;
 const[c,g]=sheet(W,H),sg=$('#sig');g.box(0,0,W,130,'#173a6a');
 g.put('CIERRE DE TIENDA',30,62,38,'#fff',1);g.put(S.shop||'Gestor de tienda',30,102,24,'#cfe0f7');
 g.put(fdate(k),W-30,62,34,'#fff',1,'right');g.put(S.closeAt[k]?'Hora: '+new Date(S.closeAt[k]).toLocaleTimeString('es'):'',W-30,102,24,'#cfe0f7',0,'right');
 let x=30,y=top;g.box(30,y,W-60,52,'#2a5ca8');g.put('Categoría',42,y+34,22,'#fff',1);g.put('Producto',212,y+34,22,'#fff',1);x=200+nameW;cols.forEach(([t,w])=>{g.put(t,x+w-12,y+34,22,'#fff',1,'right');x+=w});y+=52;
 rows.forEach((r,i)=>{const v=r.ini+r.ent-r.dev-r.fin;g.box(200,y,W-230,52,i%2?'#e8f0fb':'#f7faff');g.put(r.n,212,y+34,23,'#10203a',1,'left',nameW-18);x=200+nameW;
  [r.ini,r.ent,...(dev?[r.dev]:[]),r.fin,v,money(v*r.venta)].forEach((t,j)=>{const w=cols[j][1];g.put(t,x+w-12,y+34,23,'#10203a',j==cols.length-1,'right',w-16);x+=w});g.box(200,y+51,W-230,1,'#b9cbe6');y+=52});
 let start=top+52;rows.forEach((r,i)=>{if(i+1==rows.length||cat(rows[i+1])!=cat(r)){const end=top+52+(i+1)*52;g.box(30,start,170,end-start,'#c9dbf5');g.box(30,end-2,W-60,2,'#2a5ca8');g.put(cat(r),115,(start+end)/2+8,21,'#173a6a',1,'center',156);start=end}});
 g.box(30,y,W-60,64,'#173a6a');g.put('TOTAL VENDIDO',46,y+42,28,'#fff',1);g.put(money(sums(rows).v),W-46,y+(S.rates[k]?32:42),32,'#fff',1,'right');if(S.rates[k])g.put(`≈ ${(sums(rows).v/S.rates[k]).toFixed(2)} USD · tasa ${S.rates[k]}`,W-46,y+56,18,'#cfe0f7',0,'right');y+=84;
 g.strokeStyle='#b9cbe6';g.lineWidth=2;g.strokeRect(30,y,W-60,nh);g.put('Detalles',46,y+34,22,'#2a5ca8',1);note.forEach((t,i)=>g.put(t,46,y+68+i*32,23,'#10203a'));y+=nh+10;
 if(S.sign[k]&&sg)g.drawImage(sg,W-480,y,420,140);g.box(W-480,y+145,420,2,'#10203a');g.put('Firma',W-270,y+176,22,'#566',0,'center');return c}
function pieces(k){const c=picture(k),n=S.days[k].length;if(n<=22)return[c];const m=Math.ceil(n/22),per=Math.ceil(n/m);
 return Array.from({length:m},(_,i)=>{const y=212+52*per*i,end=i==m-1?c.height:212+52*per*(i+1),[a,g]=sheet(c.width,212+end-y);g.drawImage(c,0,0,c.width,212,0,0,c.width,212);g.drawImage(c,0,y,c.width,end-y,0,212,c.width,end-y);g.put(`Hoja ${i+1} de ${m}`,c.width/2,124,20,'#fff',0,'center');return a})}
function toPdf(list,name){if(!window.jspdf)return say('No se pudo cargar el creador de PDF.');let d;list.forEach(c=>{const o=c.width>c.height?'l':'p';if(!d)d=new jspdf.jsPDF({unit:'pt',format:[c.width,c.height],orientation:o});else d.addPage([c.width,c.height],o);d.addImage(c.toDataURL('image/png'),'PNG',0,0,c.width,c.height)});give(name,d.output('blob'))}
const NAT=window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins:null;
async function nativeShare(name,blob){const data=await new Promise(ok=>{const r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.readAsDataURL(blob)});await keep(name,data);const f=await NAT.Filesystem.writeFile({path:name,data,directory:'CACHE'});try{await NAT.Share.share({title:name,files:[f.uri]})}catch(e){if(!/cancel/i.test(e.message))throw e}}
async function giveAll(l){if(!NAT){for(const[n,b]of l)await give(n,b);return}
 try{const files=[];for(const[n,b]of l){const data=await new Promise(ok=>{const r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.readAsDataURL(b)});await keep(n,data);files.push((await NAT.Filesystem.writeFile({path:n,data,directory:'CACHE'})).uri)}await NAT.Share.share({files})}catch(e){if(!/cancel/i.test(e.message))say('No se pudieron compartir las fotos.')}}
async function give(name,blob){if(NAT)try{await nativeShare(name,blob);return true}catch(e){say('No se pudo compartir el archivo.');return false}const d=await dlp;try{if(d)await d.save({filename:name,data:blob});else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click()}return true}catch(e){say('No se guardó el archivo.')}}
function pad(){const c=$('#sig');if(!c)return;const g=c.getContext('2d');c.width=900;c.height=300;g.lineWidth=6;g.lineCap=g.lineJoin='round';g.strokeStyle='#14285a';
 if(S.sign[sel]){const i=new Image;i.onload=()=>g.drawImage(i,0,0,900,300);i.src=S.sign[sel]}
 let last=null,mid;const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*300/r.height]};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=mid=at(e)};
 c.onpointermove=e=>{if(!last)return;const q=at(e),m=[(last[0]+q[0])/2,(last[1]+q[1])/2];g.beginPath();g.moveTo(...mid);g.quadraticCurveTo(...last,...m);g.stroke();mid=m;last=q};
 c.onpointerup=c.onpointercancel=()=>{if(!last)return;last=null;S.sign[sel]=c.toDataURL();save('Cierre firmado: '+fdate(sel))}}
function accounts(inP,s){const mv=t=>S.mov.filter(m=>m.type==t&&inP(day(new Date(m.t)))),tot=(l,f)=>l.reduce((n,x)=>n+f(x),0);
 const buy=tot(mv('Compra').filter(m=>!m.void),m=>m.q*m.cost),lost=tot(mv('Pérdida'),m=>m.loss||0),own=mv('Retiro propio'),ownC=tot(own,m=>m.loss||0),ownV=tot(own,m=>m.q*m.price),g=S.gastos.filter(x=>inP(x.d)),spent=tot(g,x=>x.m),gross=s.v-s.c,net=gross-lost-spent;
 const stock=tot(S.P,p=>tot(p.lots||[],l=>l.q*l.c)),worth=tot(S.P,p=>Math.max(0,p.a+p.t+p.e)*p.venta),row=(l,v,b)=>`<div class="r"><span>${l}</span><span style="text-align:right">${b?'<b>':''}${money(v)}${b?'</b>':''}</span></div>`;
 return`<h3>Cuentas claras</h3><div class="opts"><button data-act="gasto">➕ Gasto</button><button data-act="own">🛍️ Retiro para mí</button></div><div class="k">${row('Ventas',s.v)+row('− Costo de lo vendido',s.c)+row('= Ganancia de las ventas',gross,1)+row('− Gastos del negocio',spent)+row('− Pérdidas',lost)+row('= Ganancia del negocio',net,1)+row('− Retiros para mí (al costo)',ownC)+row('= Queda en el negocio',net-ownC,1)}<small>Lo retirado se habría vendido en ${money(ownV)}.</small></div><div class="k">${row('Comprado en el período',buy)+row('Invertido en mercancía hoy',stock,1)+row('Si se vende todo, entraría',worth)}</div>${g.length?`<details class="k"><summary>Gastos (${g.length})</summary>${g.map(x=>`<div class="r"><span>${fdate(x.d)} · ${esc(x.desc)}: <b>${money(x.m)}</b></span><button data-gdel="${x.id}">${sure=='g'+x.id?'Confirmar':'Borrar'}</button></div>`).join('')}</details>`:''}`}
function insight(by){const l=Object.entries(by).filter(e=>e[1].u>0).sort((a,b)=>b[1].g-a[1].g);if(!l.length)return'<p>Sin ventas en este período.</p>';
 const card=(t,e,v)=>`<div class="k"><small>${t}</small><br><b>${esc(e[0])}</b><div class="big">${v}</div></div>`,top=l[0],low=l.at(-1),most=[...l].sort((a,b)=>b[1].u-a[1].u)[0];
 return`<h3>Tus productos</h3><div class="g">${card('🏆 Más ganancia',top,money(top[1].g))+card(low[1].g<0?'⚠️ Con pérdida':'🔻 Menos ganancia',low,money(low[1].g))+card('🔥 Más vendido',most,most[1].u+' unidades')}</div><details class="k"><summary>Ver todos (${l.length})</summary>${l.map(([n,x])=>`<p><b>${esc(n)}</b><br>Vendidos ${x.u} · Ventas ${money(x.v)} · Ganancia ${money(x.g)} (${x.v?Math.round(x.g*100/x.v):0}%)</p>`).join('')}</details>`}
const opened=new Set;
function fold(){const icons={Nube:'☁️',Instalar:'📲',Tarjeta:'🪪',Versión:'🔄',Tamaño:'🔠',Acomodo:'🧩',Apariencia:'🎨',Contraseña:'🔒',Quién:'📥',Permisos:'✅',Cierres:'🧾',Copia:'💾',Borrar:'🗑️'};
 [...app.querySelectorAll(':scope>h3')].forEach(t=>{const key=t.textContent.split(' ')[0],id=t.textContent,d=document.createElement('details');d.className='k set';d.open=opened.has(id);d.innerHTML=`<summary>${icons[key]||'⚙️'} ${esc(id)}</summary>`;t.before(d);let n=t.nextSibling;while(n&&!(n.nodeType==1&&(n.matches('h3,nav,.ov')))){const nx=n.nextSibling;d.append(n);n=nx}t.remove();d.ontoggle=()=>d.open?opened.add(id):opened.delete(id)})}
const share=()=>`<div class="k"><label>Detalles del cierre<textarea id="note" placeholder="Escribe alguna observación">${esc(S.notes[sel]||'')}</textarea></label><b>Firma del cierre</b><canvas id="sig" aria-label="Espacio para firmar"></canvas><div class="r"><button data-act="clear">Borrar firma</button></div><div class="r"><button data-act="text">Copiar texto</button><button data-act="img">Imagen</button><button class="pr" data-act="pdf">PDF</button></div><textarea id="txt" aria-label="Texto del cierre" hidden readonly></textarea></div>`;
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const views3=()=>`<div class="opts">${chip('view','grid',S.view,'▦ Cuadrícula')+chip('view','list',S.view,'☰ Lista')+chip('view','comp',S.view,'▪ Mosaico')}</div>`;
const uniq=a=>[...new Set(a.filter(Boolean))];
const chip=(k,v,cur,l)=>`<button data-${k}="${esc(v)}" class="${v==cur?'on':''}">${esc(l||v)}</button>`;
function chips(){const s=cat?uniq(S.P.filter(p=>p.cat==cat).map(p=>p.sub)):[];
 return`<div class="chips">${chip('cat','',cat,'Todas')+uniq(S.P.map(p=>p.cat)).map(c=>chip('cat',c,cat)).join('')}</div>`+(s.length?`<div class="chips">${chip('sub','',sub,'Todo')+s.map(c=>chip('sub',c,sub)).join('')}</div>`:'')}
let tool='';
const tbtn=(k,i,l)=>`<button data-tool="${k}" class="${tool==k||(k=='q'&&q)||(k=='f'&&cat)?'on':''}"><span>${i}</span>${l}</button>`;
const bar=v=>`<div class="bar"><div class="tb">${tbtn('q','🔎','Buscar')+tbtn('f','🗂️','Filtros')+(v?tbtn('v','▦','Vista')+'<button data-act="iopen"><span>📤</span>Compartir</button>':'')}</div>
<div class="pop" data-pop="q" ${tool=='q'?'':'hidden'}><input id="q" placeholder="Escribe el producto" aria-label="Buscar producto" value="${esc(q)}"></div>
<div class="pop k" data-pop="f" ${tool=='f'?'':'hidden'}><div id="chips">${chips()}</div></div>${v?`<div class="pop k" data-pop="v" ${tool=='v'?'':'hidden'}>${views3()}</div>`:''}</div>`;
const cloud=()=>`<button id="sb" data-act="cloud" aria-label="Sincronizar"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 10.5 4.3 4.3 0 0 1 17.5 19z"/><g class="ar"><path d="M9.5 12.2a2.8 2.8 0 0 1 5 .3M14.7 10.4v2.2h-2.2M14.5 14a2.8 2.8 0 0 1-5-.3M9.3 15.8v-2.2h2.2"/></g></svg></button>`;
const tags=p=>`data-f="${esc(norm([p.n,p.cat,p.sub].join(' ')))}" data-c="${esc(p.cat||'')}" data-u="${esc(p.sub||'')}"`;
let timer;function say(m){$('#msg').textContent=m||'';clearTimeout(timer);timer=setTimeout(()=>$('#msg').textContent='',3500)}
