// Lance tous les parcours navigateur en même temps, avec leur durée.
//   NODE_PATH=$(npm root -g) node tools/tests-navigateur.cjs
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname, '../tests');
const files = fs.readdirSync(dir).filter(name => /^browser-|-browser\.cjs$/.test(name));
Promise.all(files.map(name => new Promise(resolve => {
  const start = Date.now(), child = spawn(process.execPath, [path.join(dir, name)]);
  let out = '';
  child.stdout.on('data', d => out += d); child.stderr.on('data', d => out += d);
  child.on('close', code => {
    console.log(`${code ? 'ÉCHEC' : 'OK   '} ${name} (${((Date.now() - start) / 1000).toFixed(0)} s)${code ? '\n' + out.slice(0, 1500) : ''}`);
    resolve(code);
  });
}))).then(codes => { process.exitCode = codes.some(Boolean) ? 1 : 0; });
