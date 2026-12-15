import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pkgJson = path.join(__dirname, '../package.json');
const pkg = JSON.parse(await fs.readFile(pkgJson, 'utf8'));

const year = new Date().getFullYear();
const formatted = new Date().toISOString().slice(0, 10);

function getBanner(pluginFilename) {
    return `/*!
  * Compiled on: ${formatted}
  *
  * Lootstrap${pluginFilename ? ` ${pluginFilename}` : ''} v${pkg.version} (${pkg.homepage})
  * Copyright 2019-${year} ${pkg.author}
  * Licensed under MIT (https://github.com/krsln/Lootstrap/blob/master/LICENSE)
  */`;
}

export default getBanner;