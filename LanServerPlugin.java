package com.gestordetienda.app;
import com.getcapacitor.*;import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;import java.net.*;import java.util.*;
@CapacitorPlugin(name="LanServer")
public class LanServerPlugin extends Plugin {
  @PluginMethod public void start(PluginCall call){try{LanServer.start(new File(getContext().getFilesDir(),"lan.dat"),call.getString("key",""),call.getBoolean("reset",false));call.resolve();}catch(Exception e){call.reject(e.getMessage());}}
  @PluginMethod public void stop(PluginCall call){LanServer.stop();call.resolve();}
  @PluginMethod public void ips(PluginCall call){List<String> l=new ArrayList<>();try{for(NetworkInterface n:Collections.list(NetworkInterface.getNetworkInterfaces()))for(InetAddress a:Collections.list(n.getInetAddresses()))if(a instanceof Inet4Address&&a.isSiteLocalAddress())l.add(a.getHostAddress());}catch(Exception e){}JSObject r=new JSObject();r.put("ips",String.join(" o ",l));call.resolve(r);}
  @PluginMethod public void background(PluginCall call){try{android.content.Context c=getContext();android.content.Intent i=new android.content.Intent(c,SyncService.class);
    if(call.getBoolean("on",false)){if(android.os.Build.VERSION.SDK_INT>=33)getActivity().requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},1);
      if(android.os.Build.VERSION.SDK_INT>=26)c.startForegroundService(i);else c.startService(i);}else c.stopService(i);call.resolve();}catch(Exception e){call.reject(e.getMessage());}}
  @PluginMethod public void alarm(PluginCall call){try{android.content.Intent i;
    if(call.getBoolean("list",false))i=new android.content.Intent(android.provider.AlarmClock.ACTION_SHOW_ALARMS);
    else{i=new android.content.Intent(android.provider.AlarmClock.ACTION_SET_ALARM);i.putExtra(android.provider.AlarmClock.EXTRA_HOUR,(int)call.getInt("hour",0));i.putExtra(android.provider.AlarmClock.EXTRA_MINUTES,(int)call.getInt("minute",0));i.putExtra(android.provider.AlarmClock.EXTRA_MESSAGE,call.getString("message",""));i.putExtra(android.provider.AlarmClock.EXTRA_SKIP_UI,true);}
    getActivity().startActivity(i);call.resolve();}catch(Exception e){call.reject(e.getMessage());}}
}
