// Build step on Vercel: server first, then the website.
// Works whether Vercel runs it from the repo root or from the apps/web workspace.
import { execSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const run = (command) => execSync(command, { stdio: 'inherit', cwd: root });

run('npm run build:server');

if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
  console.warn('\nWARNING: FIREBASE_SERVICE_ACCOUNT is not set. The website will deploy, but sign-in, wallets and payments will not work.\n');
}

run('npm run build -w apps/web');
