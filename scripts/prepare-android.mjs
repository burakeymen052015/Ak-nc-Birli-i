import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('android/app/src/main');
const write = (relative, content) => {
  const target = path.join(root, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};

const manifestPath = path.join(root, 'AndroidManifest.xml');
let manifest = fs.readFileSync(manifestPath, 'utf8');
const appStart = manifest.indexOf('<application');
const appEnd = manifest.indexOf('>', appStart);
let appTag = manifest.slice(appStart, appEnd + 1);
for (const attr of ['android:label', 'android:icon', 'android:roundIcon']) {
  appTag = appTag.replace(new RegExp(attr + '="[^"]*"'), '');
}
appTag = appTag.slice(0, -1) + ' android:label="@string/app_name" android:icon="@mipmap/ic_launcher" android:roundIcon="@mipmap/ic_launcher">';
manifest = manifest.slice(0, appStart) + appTag + manifest.slice(appEnd + 1);

const activityTags = manifest.match(/<activity[^>]*>/g) || [];
const mainActivity = activityTags.find(tag => tag.includes('android:name=".MainActivity"'));
if (mainActivity) {
  let updated = mainActivity.replace(/android:screenOrientation="[^"]*"/, '');
  updated = updated.slice(0, -1) + ' android:screenOrientation="landscape">';
  manifest = manifest.replace(mainActivity, updated);
}
fs.writeFileSync(manifestPath, manifest);

write('res/values/strings.xml', '<?xml version="1.0" encoding="utf-8"?>\n<resources><string name="app_name">Akıncı Birliği</string><string name="title_activity_main">Akıncı Birliği</string></resources>\n');

const foreground = '<?xml version="1.0" encoding="utf-8"?>\n' +
'<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">' +
'<path android:fillColor="#14251F" android:pathData="M0,0h108v108h-108z"/>' +
'<path android:fillColor="#CBA565" android:pathData="M54,7 A47,47 0,1 0,54 101 A47,47 0,1 0,54 7 M54,14 A40,40 0,1 1,54 94 A40,40 0,1 1,54 14"/>' +
'<path android:fillColor="#243A30" android:pathData="M54,18 A36,36 0,1 0,54 90 A36,36 0,1 0,54 18"/>' +
// The icon depicts the same mounted cavalry unit drawn in the game: horse, tack, rider and curved sabre.
'<path android:fillColor="#3A271D" android:pathData="M16,66 L19,56 L29,50 L40,49 L51,53 L59,50 L64,42 L72,39 L80,43 L84,50 L81,56 L74,58 L70,68 L67,82 L62,82 L62,68 L55,66 L51,82 L46,82 L45,65 L34,65 L30,82 L25,82 L25,63 L19,70 Z"/>' +
'<path android:fillColor="#8A6039" android:pathData="M19,59 L27,52 L41,51 L53,55 L60,51 L66,44 L73,42 L80,46 L82,52 L77,56 L70,56 L66,66 L61,65 L56,61 L45,62 L38,60 L31,64 L23,66 Z"/>' +
'<path android:fillColor="#C08A4E" android:pathData="M28,54 L41,53 L52,57 L60,54 L64,59 L56,64 L43,63 L33,61 Z"/>' +
'<path android:fillColor="#5B3825" android:pathData="M63,48 L67,37 L73,31 L80,34 L84,41 L81,48 L75,52 L68,54 Z"/>' +
'<path android:fillColor="#8A6039" android:pathData="M70,36 L75,28 L82,31 L86,38 L83,44 L76,45 Z"/>' +
'<path android:fillColor="#241A15" android:pathData="M73,28 L75,21 L80,29 L83,22 L85,33 L81,36 Z"/>' +
'<path android:fillColor="#D8B36F" android:pathData="M78,38 L84,39 L82,42 L77,42 Z"/>' +
'<path android:fillColor="#5A3826" android:pathData="M21,54 L13,47 L16,43 L25,49 L33,48 L36,53 L28,59 Z"/>' +
'<path android:fillColor="#B84737" android:pathData="M37,44 L43,32 L53,29 L64,34 L69,45 L64,56 L54,58 L44,54 Z"/>' +
'<path android:fillColor="#D9B36D" android:pathData="M39,43 L66,43 L64,48 L40,48 Z"/>' +
'<path android:fillColor="#263A31" android:pathData="M43,30 L45,22 L57,20 L66,26 L65,34 L54,37 L45,35 Z"/>' +
'<path android:fillColor="#CBA565" android:pathData="M42,29 L55,17 L68,28 L64,31 L55,25 L47,33 Z"/>' +
'<path android:fillColor="#E6C987" android:pathData="M66,37 L77,19 L80,21 L71,43 Z"/>' +
'<path android:fillColor="#E6C987" android:pathData="M76,20 L82,15 L80,24 Z"/>' +
'<path android:fillColor="#CBA565" android:pathData="M47,57 L52,57 L57,73 L52,76 L47,63 Z"/>' +
'<path android:fillColor="#CBA565" android:pathData="M36,59 L41,59 L37,78 L32,78 Z"/>' +
'<path android:fillColor="#CBA565" android:pathData="M62,61 L67,61 L64,79 L59,79 Z"/>' +
'<path android:fillColor="#CBA565" android:pathData="M23,62 L28,61 L26,79 L21,79 Z"/>' +
'<path android:fillColor="#D9B36D" android:pathData="M13,86 L95,86 L91,92 L17,92 Z"/>' +
'</vector>';
write('res/drawable/ic_launcher_foreground.xml', foreground);

const legacy = '<?xml version="1.0" encoding="utf-8"?>\n' +
'<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">' +
'<path android:fillColor="#14251F" android:pathData="M0,0h108v108h-108z"/>' +
'<path android:fillColor="#CBA565" android:pathData="M54,7 A47,47 0,1 0,54 101 A47,47 0,1 0,54 7 M54,14 A40,40 0,1 1,54 94 A40,40 0,1 1,54 14"/>' +
'<path android:fillColor="#8A6039" android:pathData="M16,66 L19,56 L29,50 L40,49 L51,53 L59,50 L64,42 L72,39 L80,43 L84,50 L81,56 L74,58 L70,68 L67,82 L62,82 L62,68 L55,66 L51,82 L46,82 L45,65 L34,65 L30,82 L25,82 L25,63 L19,70 Z"/>' +
'<path android:fillColor="#B84737" android:pathData="M37,44 L43,32 L53,29 L64,34 L69,45 L64,56 L54,58 L44,54 Z"/>' +
'<path android:fillColor="#263A31" android:pathData="M43,30 L45,22 L57,20 L66,26 L65,34 L54,37 L45,35 Z"/>' +
'<path android:fillColor="#CBA565" android:pathData="M42,29 L55,17 L68,28 L64,31 L55,25 L47,33 Z"/>' +
'<path android:fillColor="#E6C987" android:pathData="M66,37 L77,19 L80,21 L71,43 Z"/>' +
'<path android:fillColor="#D9B36D" android:pathData="M13,86 L95,86 L91,92 L17,92 Z"/>' +
'</vector>';
write('res/drawable/ic_launcher_legacy.xml', legacy);
// Capacitor also creates a higher-priority foreground drawable; replace it too.
write('res/drawable-anydpi-v24/ic_launcher_foreground.xml', foreground);
// Use the custom vector for pre-Android-8 launchers as well.
write('res/mipmap-anydpi-v21/ic_launcher.xml', legacy);
write('res/mipmap-anydpi/ic_launcher.xml', legacy);
write('res/mipmap-anydpi-v26/ic_launcher.xml', '<?xml version="1.0" encoding="utf-8"?>\n' +
'<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">' +
'<background android:drawable="@color/ic_launcher_background"/>' +
'<foreground android:drawable="@drawable/ic_launcher_foreground"/>' +
'</adaptive-icon>');
console.log('Android landscape settings, app name and custom Akıncı Birliği launcher icon prepared.');
