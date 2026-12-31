package com.gestordetienda.app;
import java.io.*;import java.net.*;import java.nio.charset.StandardCharsets;import java.nio.file.*;
public class LanServer {
  private static ServerSocket server; private static String key=""; private static File store;
  public static synchronized void start(File file,String k,boolean reset) throws IOException {
    store=file;key=k;if(reset)store.delete();
    if(server!=null&&!server.isClosed())return;
    final ServerSocket ss=new ServerSocket(8787);server=ss;
    new Thread(()->{while(!ss.isClosed()){try{Socket s=ss.accept();new Thread(()->handle(s)).start();}catch(IOException e){}}}).start();
  }
  public static synchronized void stop(){try{if(server!=null)server.close();}catch(IOException e){}server=null;}
  private static String line(InputStream in) throws IOException {StringBuilder b=new StringBuilder();int c;while((c=in.read())>=0&&c!='\n'){if(c!='\r')b.append((char)c);if(b.length()>2000)break;}return b.toString();}
  private static void handle(Socket s){
    try(Socket x=s){x.setSoTimeout(20000);InputStream in=new BufferedInputStream(x.getInputStream());
      String req=line(in),h;int len=0;while(!(h=line(in)).isEmpty())if(h.toLowerCase().startsWith("content-length:"))len=Integer.parseInt(h.substring(15).trim());
      String[] p=req.split(" ");if(p.length<2)return;String q=p[1];
      if(!key.equals(param(q,"k"))){send(x,403,"");return;}
      if(len<0||len>8000000){send(x,413,"");return;}
      byte[] body=new byte[len];new DataInputStream(in).readFully(body);
      send(x,200,exchange(p[0].equals("POST"),Long.parseLong(param(q,"v")),new String(body,StandardCharsets.UTF_8)));
    }catch(Exception e){}
  }
  private static synchronized String exchange(boolean write,long v,String data) throws IOException {
    long cur=0;String saved="";
    if(store.exists()){String t=new String(Files.readAllBytes(store.toPath()),StandardCharsets.UTF_8);int i=t.indexOf('\n');cur=Long.parseLong(t.substring(0,i));saved=t.substring(i+1);}
    if(write&&v==cur){File tmp=new File(store.getPath()+".tmp");Files.write(tmp.toPath(),((cur+1)+"\n"+data).getBytes(StandardCharsets.UTF_8));Files.move(tmp.toPath(),store.toPath(),StandardCopyOption.REPLACE_EXISTING);return "ok\n"+(cur+1)+"\n";}
    return "no\n"+cur+"\n"+(v!=cur?saved:"");
  }
  private static String param(String q,String n){for(String a:q.substring(q.indexOf('?')+1).split("&"))if(a.startsWith(n+"="))return a.substring(n.length()+1);return "";}
  private static void send(Socket s,int code,String body) throws IOException {byte[] b=body.getBytes(StandardCharsets.UTF_8);OutputStream o=s.getOutputStream();o.write(("HTTP/1.1 "+code+" X\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: "+b.length+"\r\nConnection: close\r\n\r\n").getBytes());o.write(b);o.flush();}
}
