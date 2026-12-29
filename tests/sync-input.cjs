const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'02-input/presets.json'),'utf8'));
fs.writeFileSync(path.join(root,'03-simulator/presets.js'),'/* Generated from 02-input/presets.json by tests/sync-input.cjs */\n(function(g){const d='+JSON.stringify(data,null,2)+';if(typeof module!=="undefined"&&module.exports)module.exports=d;else g.OrbitInput=d;})(globalThis);\n');
