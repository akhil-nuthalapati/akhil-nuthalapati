from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import math as m,datetime,subprocess
import json
stats=json.loads(Path('stats.json').read_text())
data={(i//7,i%7):v for i,v in enumerate(stats['calendar'])}
total=stats['total']
fontfile='consolab.ttf' if Path('C:/Windows/Fonts/consolab.ttf').exists() else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'
green='#204d37';grass='#649d41';cream='#fff7d9';red='#d3432e';gold='#ffb321'
def rect(x,y,w,h,c):d.rectangle((x,y,x+w-1,y+h-1),c)
def label(x,y,t,n,c):
 d.text((x,y),t,fill=c,font=ImageFont.truetype(fontfile,n))
def chicken(x,y,peck,fly):
 # coordinates relative to the beak
 def b(u,v,w,h,c):rect(x+2*u,y+2*v,2*w,2*h,c)
 for a in [-14,-9]:
  b(a,-3,2,4 if not fly else 2,'#954122')
  b(a-(2 if fly else 0),0 if not fly else -2,4,1,'#954122')
 # tail and feathers
 for u,v,w,h,c in [(-22,-14,4,7,green),(-21,-13,3,4,cream),(-20,-11,5,8,green),(-19,-10,5,5,'#edd8ac'),(-17,-12,12,10,green),(-15,-13,10,12,green),(-16,-11,11,8,cream),(-14,-12,9,10,cream),(-13,-4,8,2,'#efcb8a')]:b(u,v,w,h,c)
 wing=-16 if fly else -10
 b(-17,wing,7,6,green);b(-16,wing+1,7,4,'#ffeab8');b(-17,wing,4,2,cream);b(-16,wing+3,6,1,'#e5a958')
 z=9 if peck else 0
 for u,v,w,h,c in [(-10,-15,9,9,green),(-9,-16,7,10,green),(-9,-15,7,8,cream),(-8,-18,2,4,red),(-6,-19,2,5,red),(-4,-17,2,3,red),(-4,-12,2,2,green),(-5,-9,2,3,red),(-2,-11,3,2,'#ad5420'),(-2,-11,2,1,gold)]:
  b(u,v+z,w,h,c)
def pos(p):return (40+p[0]*17,78+p[1]*17)
base=Image.new('RGB',(960,255),'#f8f6dd');d=ImageDraw.Draw(base)
for (a,b),(day,count,l) in data.items():
 x,y=pos((a,b))
 if day.endswith('-01'):label(x-5,12,datetime.date.fromisoformat(day).strftime('%b'),15,green)
 rect(x-7,y-7,14,14,['#e0e7c0','#a5c94f','#71ad40','#398746','#185a3b'][l])
 if count:
  rect(x-3,y-2,6,5,'#9a5e1a');rect(x-3,y-3,6,4,'#ffe157');rect(x-2,y-3,2,2,cream)
for j,k in [(1,'M'),(3,'W'),(5,'F')]:label(11,68+j*17,k,15,grass)
rect(30,203,900,2,'#d6ddb1')
import tempfile
tmp=tempfile.TemporaryDirectory()
palette=Path(tmp.name)/'palette.png'
ref=base.copy()
d=ImageDraw.Draw(ref)
chicken(400,160,False,False)
label(31,216,'THE GRAIN RUN 0123456789',17,green)
for j,c in enumerate(['#c4d89c','#f5a510']):rect(5,5+5*j,4,4,c)

colors=ref.quantize(colors=256).getpalette()
pal=Image.new('RGB',(16,16));pal.putdata([tuple(colors[j:j+3]) for j in range(0,len(colors),3)]);pal.save(palette)
pipe=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pixel_format','rgb24','-video_size','960x255','-framerate','16','-i','-','-i',str(palette),'-lavfi','paletteuse=dither=none','-loop','0','hen.gif'],stdin=subprocess.PIPE)
targets=sorted((v[0],p,v[1]) for p,v in data.items() if v[1])
px,py=58,165;score=0
for idx,(day,p,n) in enumerate(targets):
 x,y=pos(p)
 length=max(5,int(m.hypot(x-px,y-py)/13))
 for k in range(length+4):
  t=min(1,k/length)
  xx=round(px+(x-px)*t);yy=round(py+(y-py)*t-min(52,25+length)*4*t*(1-t))
  if k==length+2:
   d=ImageDraw.Draw(base);rect(x-7,y-7,14,14,'#c4d89c');score+=n
  frame=base.copy();d=ImageDraw.Draw(frame)
  label(31,216,'THE GRAIN RUN',17,green)
  label(365,216,datetime.date.fromisoformat(day).strftime('%d %b %Y')+'   +'+str(n),17,green)
  label(732,216,f'{score:3} / {total} GRAINS',17,green)
  chicken(xx,yy,length+1<=k<=length+2,t<1)
  if k>=length+2:
   for dx,dy in [(4,-12),(9,-5),(-6,-3)]:rect(x+dx,y+dy,3,3,'#f5a510')

  pipe.stdin.write(frame.tobytes())
 px,py=x,y
assert score==total
for i in range(21):pipe.stdin.write(frame.tobytes())
pipe.stdin.close();assert pipe.wait()==0
