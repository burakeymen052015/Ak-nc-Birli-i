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
manifest = manifest.replace(/<application\\b([^>]*)>/, (match, attrs) => {
  let next = attrs.replace(/\\s+android:label="[^"]*"/, '');
  next = next.replace(/\\s+android:icon="[^"]*"/, '');
  next = next.replace(/\\s+android:roundIcon="[^"]*"/, '');
  return '<application' + next + ' android:label="@string/app_name" android:icon="@mipmap/ic_launcher" android:roundIcon="@mipmap/ic_launcher">';
});
manifest = manifest.replace(/(<activity\\b[^>]*android:name="\\.MainActivity"[^>]*)(>)/, (match, before, end) => {
  const clean = before.replace(/\\s+android:screenOrientation="[^"]*"/, '');
  return clean + ' android:screenOrientation="landscape"' + end;
});
fs.writeFileSync(manifestPath, manifest);

write('res/values/strings.xml', `<?xml version="1.0" encoding="utf-8"?>
<resources><string name="app_name">Akıncı Birliği</string></resources>
`);
write('res/values/colors.xml', `<?xml version="1.0" encoding="utf-8"?>
<resources><color name="ic_launcher_background">#142B24</color></resources>
`);

const foreground = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
 android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
 <path android:fillColor="#D8B56A" android:pathData="M54,13 A41,41 0,1 0,95 54 A41,41 0,1 0,54 13 M54,20 A34,34 0,1 1,54 88 A34,34 0,1 1,54 20"/>
 <path android:fillColor="#142B24" android:pathData="M64,25 A30,30 0,1 0,64 83 A24,24 0,1 1,64 25"/>
 <path android:fillColor="#F5DFA7" android:pathData="M78,28 L81,37 L90,37 L83,43 L86,52 L78,46 L70,52 L73,43 L66,37 L75,37 Z"/>
 <path android:fillColor="#B94736" android:pathData="M22,66 L86,66 L80,79 L28,79 Z"/>
 <path android:fillColor="#F5DFA7" android:pathData="M29,69 L79,69 L76,74 L32,74 Z"/>
 <path android:fillColor="#D8B56A" android:pathData="M19,84 L89,84 L84,91 L24,91 Z"/>
</vector>`;
write('res/drawable/ic_launcher_foreground.xml', foreground);
write('res/drawable/ic_launcher_legacy.xml', `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
 <path android:fillColor="#142B24" android:pathData="M0,0h108v108h-108z"/>
 <path android:fillColor="#D8B56A" android:pathData="M54,10 A44,44 0,1 0,98 54 A44,44 0,1 0,54 10 M54,18 A36,36 0,1 1,54 90 A36,36 0,1 1,54 18"/>
 <path android:fillColor="#142B24" android:pathData="M64,22 A32,32 0,1 0,64 86 A25,25 0,1 1,64 22"/>
 <path android:fillColor="#F5DFA7" android:pathData="M80,23 L83,33 L94,33 L85,40 L88,51 L80,44 L71,51 L75,40 L66,33 L77,33 Z"/>
 <path android:fillColor="#B94736" android:pathData="M17,66 L91,66 L84,81 L24,81 Z"/>
 <path android:fillColor="#F5DFA7" android:pathData="M27,70 L82,70 L78,76 L30,76 Z"/>
</vector>`);
write('res/mipmap-anydpi/ic_launcher.xml', `<?xml version="1.0" encoding="utf-8"?>
<bitmap xmlns:android="http://schemas.android.com/apk/res/android" android:src="@drawable/ic_launcher_legacy" />
`);
write('res/mipmap-anydpi-v26/ic_launcher.xml', `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
 <background android:drawable="@color/ic_launcher_background"/>
 <foreground android:drawable="@drawable/ic_launcher_foreground"/>
</adaptive-icon>
`);
console.log('Android landscape settings, app name and custom Akıncı Birliği launcher icon prepared.');
