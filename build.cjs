const fs = require('node:fs');
const esbuild = require('esbuild');
const read = path => fs.readFileSync(path,'utf8');
const bundle = esbuild.buildSync({
  entryPoints:['village.js'], bundle:true, write:false, minify:true,
  globalName:'Farm', legalComments:'inline'
}).outputFiles[0].text;
const html = `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Contribution village · Akhil Nuthalapati</title>
<style>body{max-width:1100px;margin:3% auto;padding:0 2%;background:#fcf9ed;color:#204433;font:16px system-ui}
${read('village.css')}</style><h1>Contribution village</h1>
<p>Each cottage is one active day. Drag to rotate, zoom with + or − and select a cottage to see its date.</p>
${read('scene.html')}
<!-- ${read('node_modules/three/LICENSE')} -->
<script>${bundle}</script></html>`;
fs.writeFileSync('Village.html',html);

