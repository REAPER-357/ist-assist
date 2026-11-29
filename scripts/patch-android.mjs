// Adds the permissions IST Assist needs to the Android manifest. Safe to re-run.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const file = 'android/app/src/main/AndroidManifest.xml';
if (!existsSync(file)) { console.log('No android/ folder yet. Run "npm run android:add" first.'); process.exit(0); }
let x = readFileSync(file, 'utf8');
const perms = [
  '<uses-permission android:name="android.permission.RECORD_AUDIO" />',
  '<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />',
  '<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />',
  '<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />',
  '<uses-permission android:name="android.permission.READ_MEDIA_AUDIO" />',
  '<uses-permission android:name="android.permission.WAKE_LOCK" />'
];
const add = perms.filter(p => !x.includes(p.match(/android:name="([^"]+)"/)[1]));
if (add.length) x = x.replace('<application', add.join('\n    ') + '\n\n    <application');
if (!x.includes('requestLegacyExternalStorage')) x = x.replace('<application', '<application android:requestLegacyExternalStorage="true"');
writeFileSync(file, x);
console.log('Android manifest patched (' + add.length + ' permission(s) added).');
