from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import random,math as m
out=Path('.')
def rect(x,y,w,h,c):
 x,y,w,h=map(round,(x,y,w,h));d.rectangle((x,y,x+w-1,y+h-1),c)
def oval(x,y,w,h,c):d.ellipse((round(x),round(y),round(x+w-1),round(y+h-1)),c)
def poly(pts,c):d.polygon(pts,c)
def bar(p,c,w=1):d.line(p,c,width=w)
def cloud(x,y,s):
 for a,b,w,h in [(0,6,35,4),(4,3,20,4),(9,1,11,3),(11,-1,7,2),(22,4,7,3),(31,8,8,2)]:
  rect(x+a*s,y+b*s,w*s,h*s,'#fffef0')
 rect(x+2*s,y+9*s,32*s,s,'#d4f4f9');rect(x-4*s,y+12*s,9*s,s,'#edffff')
def hill(y,amp,f,off,c):
 for x in range(0,480,2):
  yy=y+int(amp*m.sin(x*f+off)+amp*.32*m.cos(x*.082))
  rect(x,yy,2,164-yy,c)
def bush(x,y,s):
 oval(x,y,s,s,'#256251');oval(x+1,y,s-2,s-4,'#41844b');oval(x+2,y,s-4,s//2,'#80b942')
def house(x,y,s):
 rect(x,y,17*s,11*s,'#f7de94');rect(x+11*s,y,6*s,11*s,'#c27241')
 for a in range(8):rect(x+(a-2)*s,y-(a+1)*s,(21-2*a)*s,s,'#a3432d' if a<2 else '#ed7042')
 rect(x+2*s,y+4*s,4*s,7*s,'#734331');rect(x+8*s,y+3*s,2*s,4*s,'#316070')
def stack(x,y,s):
 rect(x-1,y-14*s,2,15*s,'#8c5428')
 for k in range(11):
  w=round((3+k*.76)*s);rect(x-w,y+(k-11)*s,2*w,s,'#b66e2f');rect(x-w,y+(k-11)*s,round(1.55*w),s,'#f3ad30');rect(x-w+1,y+(k-11)*s,w,s,'#ffe568')
 for _ in range(24):
  v=random.randrange(9)
  rect(x+random.randrange(-v-2,v+2)*s//2,y+(v-10)*s,1,s,'#da8a2e')
def font(t,x,y,sz,color):
 d.text((x,y),t,font=ImageFont.truetype('consolab.ttf' if Path('C:/Windows/Fonts/consolab.ttf').exists() else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf',sz),fill=color)
def title():
 glyphs=['01110/11011/11011/11111/11011/11011/11011','11011/11011/11110/11100/11110/11011/11011','11011/11011/11011/11111/11011/11011/11011','1111/0110/0110/0110/0110/0110/1111','11000/11000/11000/11000/11000/11000/11111']
 for dx,dy,c,edge in [(0,3,'#164d45',2),(0,0,'#164d45',2),(0,0,'#fff8c9',0)]:
  x=28
  for g in glyphs:
   for row,r in enumerate(g.split('/')):
    for j,k in enumerate(r):
     if k=='1':rect(dx+x+j*5-edge,dy+25+row*5-edge,5+2*edge,5+2*edge,c if edge or row<6 else '#ffdc70')
   x+=len(r)*5+8
 rect(29,70,153,18,'#235545')
 font('N U T H A L A P A T I',36,71,11,'#fff5cc')
dark='#193f36';gr='#8fca40';shade='#459344';light='#cbe758';cream='#fcf4c2'
def frog(t):
 # stool and seated body
 rect(363,130,70,12,'#693d2e');rect(364,130,70,6,'#d57b3d')
 for x in [370,419]:rect(x,141,7,25,'#793c2c')
 # Red pullover, raised hood, ribbed hem and drawstrings
 oval(349,74,77,61,'#642637');oval(351,76,73,55,'#c62830')
 oval(354,78,55,51,'#ef4235')
 oval(387,71,41,37,'#752638');oval(388,73,38,31,'#e9392d')
 bar([(411,84),(421,89),(420,97),(406,103)],'#ff7850',3)
 rect(365,125,48,5,'#962037');rect(367,124,43,2,'#ff6643')
 for k in (361,370):
  rect(k,92,2,11,cream);rect(k-1,102,4,3,'#f8b64b')
 bar([(391,111),(403,111),(412,121)],'#a6202b',2)
 oval(410,115,16,16,dark);oval(412,117,12,12,gr)
 # head
 b=round(1.15*m.sin(t*2))
 for x in [342,383]:
  oval(x,30+b,35,36,dark);oval(x+2,32+b,31,32,gr)
 oval(330,44+b,94,52,dark);oval(332,46+b,90,48,shade);oval(332,46+b,84,43,gr)
 oval(336,68+b,72,24,'#ebf29a')
 # Gold wire frames and shaded lenses
 bar([(334,44+b),(419,44+b)],'#332332',4)
 bar([(334,43+b),(419,43+b)],'#ffcf4a',2)
 bar([(365,51+b),(380,48+b),(391,51+b)],'#a05a23',3)
 for x in [341,382]:
  for pad,c in [(0,'#562e21'),(1,'#ffcb48'),(3,'#101b25')]:
   d.rounded_rectangle((x+pad,41+b+pad,x+33-pad,64+b-pad),radius=9-pad,fill=c)
  bar([(x+5,50+b),(x+8,46+b),(x+19,46+b)],'#566875',2)
  bar([(x+10,56+b),(x+18,48+b)],'#354452',2)
  if t<.55: rect(x+8+round(t*25),47+b,2,3,'#fffbd2')
 rect(355,65+b,3,3,dark);rect(366,65+b,3,3,dark)
 rect(338,66+b,9,4,'#f6a562');rect(396,66+b,12,4,'#f6a562')
 bar([(344,74+b),(352,78+b),(382,78+b),(391,74+b)],dark,2)
 # pipe and drifting smoke
 bar([(386,77+b),(408,86+b),(435,79+b)],'#543730',4)
 rect(428,70+b,13,13,'#5e3728');rect(429,71+b,10,9,'#995132');rect(426,69+b,17,4,'#502b24')
 rect(429,69+b,10,2,'#f79938')
 for j in range(4):
  phase=(t/6.283185*2+j/4)%1
  x=434+round(m.sin(phase*10)*3+phase*12);y=66-int(phase*52)
  r=2+int(phase*6)
  oval(x-r,y-r,r*2,r*2,'#eff9eb' if phase<.7 else '#cbf1eb')
 # forearms
 for x,phase in [(340,0),(369,3.14)]:
  y=110+round(2*m.sin(8*t+phase))
  bar([(x+13,94),(x+7,y-3),(x-10,y)],dark,12)
  bar([(x+13,94),(x+7,y-3),(x-10,y)],'#ed392e',9)
  rect(x-9,y-5,5,10,'#9a2730')
  for k in range(3):oval(x-15+k*5,y-3,6,6,light)
def banner(i,mode=0):
 global d
 random.seed(117)
 im=Image.new('RGB',(480,164),'#7ad6f4');d=ImageDraw.Draw(im)
 t=i*2*m.pi/60
 for j,c in enumerate(['#55b9ec','#67c7f4','#76d5f7','#95e1f6','#b2eff7']):rect(0,j*17,480,18,c)
 oval(207,13,37,37,'#ffe387');oval(210,15,31,31,'#fffab3')
 for x,y,s in [(-36,39,2),(82,15,1),(131,51,2),(238,14,2),(307,35,1),(398,3,1),(457,41,2)]:cloud(x+round(5*m.sin(t)),y,s)
 hill(79,9,.035,.4,'#559d94');hill(86,7,.052,1.2,'#80bc63');hill(93,6,.028,2,'#b9d755')
 for x in range(0,480,5):bush(x,89+random.randrange(7),random.randrange(7,15))
 for x,y in [(10,89),(46,94),(162,91),(187,91),(458,94)]:house(x,y,1)
 # windmill on distant ridge
 poly([(210,98),(214,71),(224,71),(228,98)],cream)
 poly([(210,74),(219,65),(228,74)],'#d55a33')
 rect(218,90,3,8,'#944b28')
 for j in range(4):
  a=t+j*m.pi/2
  def pt(u,v):return (round(219+u*m.cos(a)-v*m.sin(a)),round(77+u*m.sin(a)+v*m.cos(a)))
  poly([pt(4,0),pt(20,0),pt(20,4),pt(4,3)],'#fffde7')
  bar([pt(0,0),pt(20,0)],'#714334',2)
 oval(216,74,6,6,'#bd5432')
 hill(101,3,.023,2,'#e8cc4a')
 for _ in range(400):rect(random.randrange(480),random.randrange(104,123),random.randrange(2,7),1,random.choice(['#ffec77','#c79531','#ffdc40']))
 hill(120,5,.032,.27,'#87bf44')
 for x in range(0,480,24):
  rect(x,112,4,20,'#9c632e');rect(x,112,3,14,'#efb05d')
 rect(0,118,480,3,'#b78143');rect(0,118,480,1,'#f4c170')
 stack(63,129,3);stack(105,121,2);stack(450,130,2)
 for _ in range(480):
  x=random.randrange(480);y=random.randrange(128,164)
  rect(x,y,random.randrange(1,6),2,random.choice(['#b3d838','#64a934','#d4df4a','#428c43']))
 for x in range(-6,480,12):
  if x<39 or x>423:bush(x,132+random.randrange(6),random.randrange(14,31))
 title()
 if mode:
  tint=['#ffffff','#3d5974','#ff854a','#142854'][mode]
  im=Image.blend(im,Image.new('RGB',im.size,tint),[0,.49,.31,.72][mode]);d=ImageDraw.Draw(im)
  if mode in (2,3):
   for y in range(72):
    for x in range(480):
     r,g,h=im.getpixel((x,y))
     if h>r and h>g:
      im.putpixel((x,y), (255-y//5,122+y,85+y//2) if mode==2 else (23+y//4,43+y//3,80+y//2))
   if mode==3:
    oval(207,13,38,38,'#233555');oval(210,15,31,31,'#fff4bd');oval(220,10,26,28,'#1c345e')
    for j in range(44):
     u=random.randrange(480);v=random.randrange(55)
     if u>185 or v<20:rect(u,v,1+(i//6+j)%2,1,'#fff8b5')
   for u,v in [(10,89),(46,94),(162,91),(187,91),(458,94)]:rect(u+8,v+3,2,4,'#ffe05b')
  if mode==1:
   for j in range(145):
    x=(random.randrange(480)-i*2)%480;y=(random.randrange(164)+i*6)%164
    if not (20<x<187 and 20<y<89):bar([(x,y),(x-2,y+4)],'#b2e2ef')
  title()
  random.seed(54)
 # desk
 for x in [253,367]:rect(x,124,10,38,'#633721');rect(x+2,128,5,34,'#ad5a2a')
 rect(225,113,169,15,'#5b3926');rect(226,115,167,7,'#dd8940');rect(227,115,165,2,'#ffcf72')
 rect(297,109,69,4,'#254137')
 for k in range(11):rect(299+k*6,108,5,3,'#f9dd9e')
 frog(t)
 # cream CRT
 rect(233,47,81,58,dark);rect(235,49,77,54,'#c1884e');rect(245,49,67,54,'#f9de9f')
 rect(235,49,76,3,'#fff3c6');rect(252,55,55,38,dark);rect(254,57,51,34,'#135188')
 for k in range(7):
  x=258+4*(k%3);w=[19,30,25,23,9,19,20][k]
  rect(x,60+4*k,w if k!=6 else 2+(i%20),2,['#67eff5','#ffca5a','#f8f6c8'][k%3])
 if i%15<10:rect(262+(i%20),84,2,4,cream)
 rect(298,97,5,2,'#509f51');rect(255,105,30,5,'#60402b');rect(244,109,53,4,'#ffe8b3')
 for k in range(6):rect(237,62+k*4,6,2,'#765032')
 random.seed(101)
 for x in range(0,480,5):
  y=random.randrange(147,164);c=random.choice(['#2a7543','#388a3b','#539f37'])
  rect(x,y,5,165-y,c)
  if random.random()<.45:
   rect(x,y-6,1,8,dark);oval(x-2,y-10,6,6,random.choice(['#fffbe1','#ff9259','#ffe974']));rect(x,y-8,2,2,'#e58b37')
 # butterflies
 for x,y in [(139,128),(200,42),(39,101)]:
  x+=int(6*m.sin(t));y+=int(3*m.cos(t*2+x))
  rect(x,y,1,4,'#573625')
  for a in [-1,1]:rect(x+a*(1+i%3),y-1,2,3,'#fff7da')
 if mode==3:
  for k in range(15):
   x=10+k*14+round(5*m.sin(t+k));y=125+round(12*m.sin(t*2+k))
   oval(x,y,3,3,'#faff7b')
 return im.resize((960,328),Image.Resampling.NEAREST)

if __name__=='__main__':
 frames=[]
 for mode in range(4):
  for i in range(60):
   f=banner(i,mode)

   frames.append(f)
 frames[0].save('frog.gif',save_all=True,append_images=frames[1:],duration=90,loop=0)

