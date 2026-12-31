const {chromium}=require('playwright');
const fs=require('fs');
(async()=>{
const b=await chromium.launch({args:['--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:960,height:630}});
 p.on('pageerror',e=>console.log(e.message));
 await p.goto(require('url').pathToFileURL(process.cwd()+'/Village.html').href);
 await p.addStyleTag({content:'body{margin:0!important;padding:0!important}canvas{width:960px!important;height:550px!important}'});await p.waitForFunction(()=>document.querySelector('canvas').width===960); const n=160;fs.mkdirSync('frames',{recursive:true});
 for(let i=0;i<n;i++){
 const image=await p.evaluate(t=>{Farm.renderFrame(t);return document.querySelector('canvas').toDataURL().split(',')[1]},i/n);
 fs.writeFileSync('frames/frame'+String(i).padStart(3,'0')+'.png',Buffer.from(image,'base64'));
 }
}finally{await b.close()}
})();
