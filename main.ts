import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const name = readdirSync('/input')[0];
const data = readFileSync(join('/input', name));
writeFileSync(join('/output', name.split('.in').join('.out')), data.map((byte) => byte ^ 32 * ((byte % 256 | 32) - 97 >>> 0 < 26)));
