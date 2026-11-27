// For each `const handle* =` in app/login-button.tsx, print the minified binding and the `name` its source-map mapping carries.
import fs from 'node:fs';
import path from 'node:path';
import { AnyMap, eachMapping, sourceContentFor } from '@jridgewell/trace-mapping';

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const rows = new Map();

for (const file of walk('.next/static/chunks').filter((f) => f.endsWith('.js'))) {
  const code = fs.readFileSync(file, 'utf8');
  const ref = code.match(/sourceMappingURL=(\S+)\s*$/);
  const mapFile = ref ? path.join(path.dirname(file), ref[1]) : `${file}.map`;
  if (!fs.existsSync(mapFile)) continue;
  const map = new AnyMap(fs.readFileSync(mapFile, 'utf8'));
  const lines = code.split('\n');
  eachMapping(map, (m) => {
    if (!m.source?.endsWith('app/login-button.tsx')) return;
    const original = sourceContentFor(map, m.source)?.split('\n')[m.originalLine - 1] ?? '';
    const declared = original.slice(m.originalColumn).match(/^[A-Za-z_$][\w$]*/)?.[0];
    if (!/^(LoginButton|handle\w+)$/.test(declared ?? '') || !/\bconst\s+$/.test(original.slice(0, m.originalColumn))) return;
    const minified = lines[m.generatedLine - 1].slice(m.generatedColumn).match(/^[A-Za-z_$][\w$]*/)?.[0];
    rows.set(declared, `minified as ${minified}, mapping name: ${m.name ?? 'null'}`);
  });
}
for (const k of ['LoginButton', 'handleClick', 'handleLogin']) console.log(`${k.padEnd(14)} ${rows.get(k) ?? 'no mapping at the declaration'}`);
