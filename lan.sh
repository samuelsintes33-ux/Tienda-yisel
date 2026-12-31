set -e
D=android/app/src/main/java/com/gestordetienda/app
cp LanServer.java LanServerPlugin.java MainActivity.java $D/
sed -i 's/<application/<application android:usesCleartextTraffic="true"/' android/app/src/main/AndroidManifest.xml
