package com.gestordetienda.app;
import android.app.*;import android.content.Intent;import android.os.*;
public class SyncService extends Service {
  private PowerManager.WakeLock lock;
  @Override public int onStartCommand(Intent i,int flags,int id){
    Notification.Builder b;
    if(Build.VERSION.SDK_INT>=26){((NotificationManager)getSystemService(NOTIFICATION_SERVICE)).createNotificationChannel(new NotificationChannel("sync","Sincronizacion",NotificationManager.IMPORTANCE_LOW));b=new Notification.Builder(this,"sync");}else b=new Notification.Builder(this);
    PendingIntent open=PendingIntent.getActivity(this,0,new Intent(this,MainActivity.class),PendingIntent.FLAG_IMMUTABLE);
    startForeground(1,b.setSmallIcon(android.R.drawable.stat_notify_sync).setContentTitle("Gestor de tienda").setContentText("Sincronizando en segundo plano").setContentIntent(open).setOngoing(true).build());
    if(lock==null){lock=((PowerManager)getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK,"gestor:sync");lock.acquire();}
    return START_NOT_STICKY;
  }
  @Override public void onDestroy(){if(lock!=null&&lock.isHeld())lock.release();super.onDestroy();}
  @Override public IBinder onBind(Intent i){return null;}
}
