package com.gestordetienda.app;
import com.getcapacitor.*;import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;import java.net.*;import java.util.*;
@CapacitorPlugin(name="LanServer")
public class LanServerPlugin extends Plugin {
  @PluginMethod public void start(PluginCall call){try{LanServer.start(new File(getContext().getFilesDir(),"lan.dat"),call.getString("key",""),call.getBoolean("reset",false));call.resolve();}catch(Exception e){call.reject(e.getMessage());}}
  @PluginMethod public void stop(PluginCall call){LanServer.stop();call.resolve();}
  @PluginMethod public void ips(PluginCall call){List<String> l=new ArrayList<>();try{for(NetworkInterface n:Collections.list(NetworkInterface.getNetworkInterfaces()))for(InetAddress a:Collections.list(n.getInetAddresses()))if(a instanceof Inet4Address&&a.isSiteLocalAddress())l.add(a.getHostAddress());}catch(Exception e){}JSObject r=new JSObject();r.put("ips",String.join(" o ",l));call.resolve(r);}
}
