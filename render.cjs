const {chromium}=require('playwright'),fs=require('fs'),url=require('url');
(async()=>{
 const browser=await chromium.launch();
 try{
 const page=await browser.newPage();
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href);
 fs.mkdirSync('routines',{recursive:true});
 fs.mkdirSync('frames',{recursive:true});
 for(let j=0;j<7;j++){
 const frames=await page.evaluate(j=>{
    clockMode=j;sync();openPage('day');const frames=[];
    for(let i=0;i<36;i++){
     t=i*.105;miniStart=0;mini(.1);
     const el=document.querySelector('canvas.game');c=el.getContext('2d');
     label(routines[j].toUpperCase()+'  /  '+times[j]+' IST',121,19);
     frames.push(el.toDataURL().split(',')[1])
    }
    c=ctx;return frames
 },j);
 frames.forEach((x,i)=>fs.writeFileSync('frames/scene'+i+'.png',Buffer.from(x,'base64')));
 require('child_process').execFileSync('ffmpeg',['-loglevel','error','-y','-framerate','10','-i','frames/scene%d.png','-vf','scale=960:304:flags=neighbor,split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=none','-loop','0','routines/'+j+'.gif'])
 }
 }finally{await browser.close()}
})();
