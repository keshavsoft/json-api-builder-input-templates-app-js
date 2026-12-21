import fs from "node:fs";import path from "node:path";
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>{const p=path.join(d,e.name);return e.isDirectory()?walk(p):[p]});
const files=walk("src").filter(x=>x.endsWith(".json"));for(const f of files)JSON.parse(fs.readFileSync(f,"utf8"));console.log(`Validated ${files.length} JSON files.`);
