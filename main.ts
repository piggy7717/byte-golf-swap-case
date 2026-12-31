import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = '/input';
for (const name of readdirSync(INPUT)) {
  const path = resolve(join(INPUT, name));
  const data = readFileSync(path);
  writeFileSync(join('/output', name.split('.in').join('.out')), data.map((byte) => byte ^ 32 * ((byte | 32) - 97 >>> 0 < 26)));
}
