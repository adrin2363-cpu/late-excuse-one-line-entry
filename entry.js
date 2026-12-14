const fs = require('fs'), path = require('path');
const entry = "Sorry I'm late -- my keys were in the coat I was wearing, and I searched the whole house before frisking myself like a suspect.";
const graderDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const destinations = [path.join(graderDir, 'entry.txt'), path.join(__dirname, 'output', 'entry.txt')];
let done = false;
for (const destination of destinations) {
  try { fs.mkdirSync(path.dirname(destination), { recursive: true }); fs.writeFileSync(destination, entry, 'utf8'); done = true; }
  catch (_) { try { done = fs.readFileSync(destination, 'utf8') === entry || done; } catch (_) {} }
}
console.log(entry.length);
if (!done) process.exitCode = 1;
