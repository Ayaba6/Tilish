/**
 * Compile l'appli Android.
 *
 *   node scripts/android-build.mjs test      → APK de test (pubs de démonstration), à installer sur ton téléphone
 *   node scripts/android-build.mjs release   → fichier AAB signé (vraies pubs), à envoyer sur le Play Store
 *
 * Pour « release », il faut :
 *   - android/keystore.properties (chemin de la clé et alias)
 *   - les mots de passe dans TILISH_STORE_PASSWORD (et TILISH_KEY_PASSWORD s'il est différent)
 */
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const mode = process.argv[2];
if (mode !== 'test' && mode !== 'release') {
  console.error('Usage : node scripts/android-build.mjs test|release');
  process.exit(1);
}

const env = { ...process.env };
const studioJbr = 'C:/Program Files/Android/Android Studio/jbr';
if (!env.JAVA_HOME && existsSync(studioJbr)) env.JAVA_HOME = studioJbr;

if (mode === 'release') {
  if (!existsSync(join(ROOT, 'android/keystore.properties'))) {
    console.error('✗ android/keystore.properties introuvable : crée d’abord la clé de publication.');
    process.exit(1);
  }
  if (!env.TILISH_STORE_PASSWORD) {
    console.error('✗ Mot de passe manquant : définis TILISH_STORE_PASSWORD dans ce terminal (voir README).');
    process.exit(1);
  }
}

const run = (cmd, cwd = ROOT) => {
  console.log(`\n▶ ${cmd}`);
  execSync(cmd, { cwd, env, stdio: 'inherit' });
};

run('npx tsc -b');
run(mode === 'release' ? 'npx vite build --mode release' : 'npx vite build');
run('npx cap sync android');

// chemin complet : certains Windows ne cherchent pas les programmes dans le dossier courant
const gradlew = JSON.stringify(join(ROOT, 'android', process.platform === 'win32' ? 'gradlew.bat' : 'gradlew'));
run(`${gradlew} ${mode === 'release' ? 'bundleRelease' : 'assembleDebug'} --no-daemon`, join(ROOT, 'android'));

const out =
  mode === 'release'
    ? 'android/app/build/outputs/bundle/release/app-release.aab'
    : 'android/app/build/outputs/apk/debug/app-debug.apk';
console.log(`\n✓ Terminé : ${out}`);
