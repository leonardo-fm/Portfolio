// Builds projects.json (Games, from projects/) and other.json (Other stuff, from other/). Run: node build.js
// One subfolder = one card. Folder name = title (unless the JSON has "title").
// Inside: one .json (description, date, role, tags, links), optionally an image (.jpg/.png/.webp) and a .mp4/.webm or .gif.
// GitHub runs this automatically on every push (.github/workflows/pages.yml).
const fs = require('fs'), path = require('path');

for (const DIR of ['projects', 'other']) {
if (!fs.existsSync(DIR)) { fs.writeFileSync(`${DIR}.json`, '[]'); continue; }
const projects = fs.readdirSync(DIR, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => {
  const files = fs.readdirSync(path.join(DIR, d.name));
  const find = re => files.find(f => re.test(f));
  const url = f => f && `${DIR}/${encodeURIComponent(d.name)}/${encodeURIComponent(f)}`;
  const json = find(/\.json$/i);
  let info = {};
  if (json) {
    try { info = JSON.parse(fs.readFileSync(path.join(DIR, d.name, json), 'utf8')); }
    catch (e) { throw new Error(`${DIR}/${d.name}/${json} is not valid JSON: ${e.message}`); }
  }
  return {
    title: d.name, ...info,
    image: url(find(/\.(jpe?g|png|webp)$/i)),
    video: url(find(/\.(mp4|webm)$/i)),
    gif: url(find(/\.gif$/i)),
  };
}).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));   // newest first

fs.writeFileSync(`${DIR}.json`, JSON.stringify(projects, null, 2));
console.log(`${DIR}.json: ${projects.length} cards`);
}
