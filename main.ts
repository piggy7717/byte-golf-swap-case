const name = readdirSync('/input')[0];
const data = readFileSync('/input/' + name);
writeFileSync('/output/' + name.split('.in').join('.out'), data.map((byte) => byte ^ 32 * ((byte | 32) - 97 >>> 0 < 26)));
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
