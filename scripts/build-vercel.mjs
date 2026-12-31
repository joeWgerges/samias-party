import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));

mkdirSync(root('public/vendor'), { recursive: true });
copyFileSync(root('node_modules/htm/preact/standalone.module.js'), root('public/vendor/preact.js'));
copyFileSync(root('node_modules/@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2'), root('public/vendor/display.woff2'));
copyFileSync(root('node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2'), root('public/vendor/body.woff2'));
copyFileSync(root('node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-ext-wght-normal.woff2'), root('public/vendor/body-ext.woff2'));

const serverUrl = (process.env.PARTY_SERVER_URL || '').trim().replace(/\/+$/, '');
writeFileSync(
  root('public/config.js'),
  `// Generated at build time by scripts/build-vercel.mjs\nwindow.SAMIAS_PARTY_CONFIG = {\n  serverUrl: ${JSON.stringify(serverUrl)},\n};\n`,
);

console.log(serverUrl
  ? `Built Samia's Party frontend for Vercel (PARTY_SERVER_URL=${serverUrl})`
  : "Built Samia's Party frontend (PARTY_SERVER_URL not set; using same-origin server)");
