import path from "node:path";
import {fileURLToPath} from "node:url";
import fs from "node:fs/promises";
// we need to run our script, so we need to run a new process
import {execSync} from 'child_process';


const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pkgJson = path.join(__dirname, '../package.json');
const pkg = JSON.parse(await fs.readFile(pkgJson, 'utf8'));

// --live: release version. Without it: beta version.
const isLive = process.argv.includes('--live');


//
// OLD Version
//

let oldVer = pkg.version;

// If there is beta version
if (pkg.version.indexOf('-') > -1) {
    oldVer = pkg.version.substring(0, pkg.version.indexOf('-'));
}


let oldBeta = 0;
if (pkg.version.lastIndexOf('-beta.') > -1) {
    oldBeta = +pkg.version.substring(pkg.version.lastIndexOf('.') + 1);
}

console.log('OLD Version \t', oldVer, '\t', `-beta.${oldBeta}`);

//
// NEW Version
//

const date = new Date();
const newVer = `${date.getFullYear().toString().substring(2)}.${date.getMonth() + 1}.${date.getDate()}`;

// Reset beta counter if it's not at the same day
if (newVer !== oldVer) {
    console.log('OLD & NEW versions are NOT at the same day!');
    oldBeta = -1;
}

const newBeta = `-beta.${(oldBeta + 1)}`;
const version = isLive ? newVer : newVer + newBeta;
console.log('New Version \t', newVer, '\t', isLive ? '(live)' : newBeta);


// # this sets the version in package.json
// --allow-same-version: a failed publish can be retried on the same day
execSync(`npm version ${version} --no-git-tag-version --allow-same-version`);
