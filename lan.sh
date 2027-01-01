set -e
D=android/app/src/main/java/com/gestordetienda/app
cp LanServer.java LanServerPlugin.java MainActivity.java SyncService.java $D/
sed -i 's/<application/<application android:usesCleartextTraffic="true"/' android/app/src/main/AndroidManifest.xml
M=android/app/src/main/AndroidManifest.xml
sed -i 's#</application>#<service android:name=".SyncService" android:foregroundServiceType="connectedDevice" android:exported="false"/></application>#' $M
for P in FOREGROUND_SERVICE FOREGROUND_SERVICE_CONNECTED_DEVICE CHANGE_NETWORK_STATE WAKE_LOCK POST_NOTIFICATIONS SCHEDULE_EXACT_ALARM; do sed -i "s#</manifest>#<uses-permission android:name=\"android.permission.$P\"/></manifest>#" $M; done
sed -i 's#</manifest>#<uses-permission android:name="com.android.alarm.permission.SET_ALARM"/></manifest>#' $M
sed -i 's#<application#<application android:requestLegacyExternalStorage="true"#' $M
for P in WRITE_EXTERNAL_STORAGE READ_EXTERNAL_STORAGE; do grep -q "permission.$P\"" $M || sed -i "s#</manifest>#<uses-permission android:name=\"android.permission.$P\" android:maxSdkVersion=\"29\"/></manifest>#" $M; done
