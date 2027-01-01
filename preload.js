// La app del teléfono usa window.Capacitor; aquí se ofrece lo mismo con funciones de Windows
const { contextBridge, ipcRenderer } = require('electron');
const call = n => a => ipcRenderer.invoke(n, a);
contextBridge.exposeInMainWorld('Capacitor', { platform: 'win', isNativePlatform: () => true, Plugins: {
  CapacitorHttp: { request: call('http') },
  LanServer: { start: call('lanStart'), stop: call('lanStop'), ips: call('ips'), background: call('background'), alarm: call('alarm') },
  Filesystem: { writeFile: call('write'), requestPermissions: async () => ({}) },
  Share: { share: call('share') },
  LocalNotifications: { requestPermissions: async () => ({ display: 'granted' }), createChannel: async () => {}, getPending: call('pending'), cancel: call('cancel'), schedule: call('schedule') }
} });
