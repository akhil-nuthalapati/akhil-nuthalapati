from PIL import Image,ImageDraw,ImageFont
import math as m, random,json
from pathlib import Path
stats=json.loads(Path('stats.json').read_text())
ink='#203f36'; milk='#fff9d7'; red='#d43933'; darkred='#932936'; gold='#ffc145';leaf='#8fcf42'
fontfile='consolab.ttf' if Path('C:/Windows/Fonts/consolab.ttf').exists() else '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'
def start(h,c):
 global im,d
 im=Image.new('RGB',(480,h),c);d=ImageDraw.Draw(im);random.seed(14)
def box(x,y,w,h,c):
 x,y,w,h=map(round,(x,y,w,h));d.rectangle((x,y,x+w-1,y+h-1),c)
def ball(x,y,r,c,h=None):
 x,y,r=round(x),round(y),round(r);h=r if h is None else round(h)
 d.ellipse((x-r,y-h,x+r,y+h),c)
def line(pts,c,w=1):d.line([(round(x),round(y)) for x,y in pts],fill=c,width=w)
def txt(x,y,t,c=ink,size=10):d.text((x,y),t,font=ImageFont.truetype(fontfile,size),fill=c)
def make(name,n,speed,draw):
 frames=[]
 for i in range(n):
  draw(i/n)
  frames.append(im.resize((960,im.height*2),Image.Resampling.NEAREST))
 frames[0].save(name+'.gif',save_all=True,append_images=frames[1:],duration=speed,loop=0,disposal=1,optimize=True)
def cloud(x,y,c=milk):
 for a,b,w,h in [(0,0,40,4),(4,-4,26,4),(11,-8,14,5),(15,-10,6,3),(35,2,9,2)]:box(x+a,y+b,w,h,c)
def hill(y,a,f,offset,c):
 for x in range(0,480,2):box(x,y+int(a*m.sin(x*f+offset)),2,50,c)
def duck(x,y,r,c,flip=1):
 ball(x,y,6*r,c,3*r);ball(x+4*r*flip,y-5*r,3*r,c);box(x+7*r*flip-1,y-5*r,4*r,2*r,'#f78d26')
 box(x+5*r*flip,y-6*r,1+r,r,ink);ball(x-r*flip,y,3*r,'#eab556',r)
 box(x-7*r,y+3*r,r*14,1,'#e1ffdf')
def pond(t):
 start(145,'#ffbb78')
 for i,c in enumerate(['#9acfe6','#ffd79a','#ffe69a','#fff0ac']):box(0,i*14,480,15,c)
 ball(339,35,21,'#ffaf50');ball(339,35,17,'#fff9bb')
 for x,y in [(5,19),(150,40),(275,21),(360,30),(442,11)]:cloud(x+round(5*m.sin(6.28*t)),y)
 hill(48,9,.038,2,'#87aa76');hill(54,7,.073,.4,'#4b9166')
 for j in range(66):
  x=random.randrange(480);y=random.randrange(55,63);ball(x,y,random.randrange(3,9),'#39785b')
 box(0,62,480,84,'#318ea0');box(0,62,480,27,'#61c1ba');box(0,89,480,30,'#46acaa')
 for k in range(12):box(330+8*m.sin(k+t*12.56)-k,63+3*k,16+k*2,1,'#ffe19a')
 for j in range(115):
  x=random.randrange(480);y=random.randrange(63,145)
  box((x+round(6*m.sin(t*12.56+j)))%480,y,random.randrange(3,15),1,random.choice(['#99e5ce','#76cbc3','#3798a1']))
 for i in range(3):
  x=round((t*600-40-i*26)%600)-40
  duck(x,74+round(1.5*m.sin(t*37.7+i)),1.5 if i==0 else 1,milk if not i else '#ffe458')
 for x in [25,116]:
  box(x,107,10,30,'#58372f');box(x,109,6,27,'#a36436')
 box(0,99,146,13,'#503526')
 for x in range(0,144,16):box(x,99,15,8,'#bf6b39');box(x,99,15,3,'#ffe087')
 for x in range(46):
  y=101-random.randrange(6,31);box(x,y,2,110-y,'#7bb239' if x%3 else '#416f32')
  if x%11==0:box(x,y-9,4,11,'#884b23')
 # hood, legs and fishing frog
 ball(91,79,24,ink);ball(91,79,22,red);ball(75,72,15,darkred)
 ball(106,92,11,ink,7);ball(106,92,9,leaf,5)
 for x in [78,103]:
  ball(x,47,11,ink);ball(x,47,10,leaf)
 ball(91,58,31,ink,17);ball(91,58,29,leaf,15);ball(91,66,24,'#e1ef89',7)
 line([(84,65),(90,68),(104,67),(109,65)],ink)
 box(65,49,55,2,gold)
 for x in [78,103]:
  for r,c in [(10,gold),(8,'#152732')]:ball(x,51,r,c,r-2)
  line([(x-5,51),(x-2,48),(x+3,48)],'#95b0ba')
 box(92,76,2,10,milk);box(86,75,2,8,milk)
 for x in [82,105]:box(x,60,6,2,'#f49e54')
 # cast, nibble, tug and catch
 pull=max(0,m.sin((t-.41)*m.pi/.48)) if .41<t<.89 else 0
 tip=(222-43*pull,43-32*pull)
 line([(103,90),(150,65-12*pull),tip],ink,3);line([(103,89),(150,64-12*pull),tip],'#dd9943',1)
 line([(95,82),(108,88),(118,81)],darkred,10);line([(95,82),(108,88),(118,81)],red,7);ball(119,81,5,leaf)
 x=round(tip[0]+m.sin(t*12.56)*7+9);y=round(111-71*pull+2*m.sin(t*31.4))
 line([tip,(x,y)],'#fcf3c6')
 for j in range(2):
  w=round(8+((t*44+j*9)%17))
  d.arc((224-w,108-w/6,224+w,108+w/6),5,180,fill='#f6ffdf')
 ball(x,y-2,3,red);box(x-3,y,7,2,milk)
 if .39<t<.90:
  ball(x,y+13,7,'#973921',10);ball(x,y+13,6,'#ff8c32',9)
  box(x-3,y+11,6,2,'#ffda65');box(x+1,y+7,2,2,ink)
  d.polygon([(x,y+19),(x-6,y+26),(x+6,y+26)],'#ff7435')
  if pull<.55:
   for j in range(6):ball(x+18*m.cos(j),110-18*m.sin(pull*6+j*.2),1,milk)
 # log board
 box(295,88,172,45,'#24505a');box(294,85,172,45,ink);box(297,88,166,39,'#fff1ba')
 txt(304,90,'LEETCODE  /  FISHING LOG','#8b4729',10)
 txt(304,106,str(stats['files'])+' solution files',ink,12)
 for x in [36,175,270,446]:
  ball(x,138,10,'#357958',3);ball(x+3,135,3,'#ffa59a')
def train(t):
 start(85,'#8ed8f5')
 for k in range(5):cloud((40+k*121-60*t*2)%605-55,13+(k%2)*9)
 hill(30,6,.033,4,'#67a889');hill(37,6,.04,.1,'#8ec053')
 box(0,54,480,32,'#bfda5a')
 for k in range(40):box(k*13,65,9,6,'#86512e')
 box(0,64,480,3,'#2c4749')
 # wrap the same consist so the loop never shows a blank track
 for j in range(-1,2):
  x=round(6+560*(t+j))
  for a in range(5):
   u=x+85*a
   box(u,56,88,3,ink);box(u,28,81,30,ink);box(u+2,30,77,24,['#ef8b52','#60a6ae','#ffca51','#86bb6d','#cb8270'][a])
   box(u+4,31,73,19,milk)
   name=['JAVA','PYTHON','JAVASCRIPT','SHELL','GIT'][a]
   txt(u+40-len(name)*3,34,name)
   for v in [u+14,u+66]:ball(v,59,5,ink);ball(v,59,2,gold)
  u=x+425
  box(u,53,83,5,ink);box(u+3,17,30,36,red);box(u+1,14,35,5,ink);box(u+8,22,19,16,'#b8f1fc')
  ball(u+21,33,6,leaf);box(u+16,30,11,3,ink)
  box(u+33,34,42,19,'#176c55');box(u+59,20,10,15,ink);box(u+56,19,16,4,red)
  box(u+34,39,40,3,gold);box(u+75,40,5,8,milk)
  for k in range(4):ball(u+62-k*10-3*m.sin(25.13*t+k),14-k*3,3+k,milk)
  for v in [u+14,u+36,u+57]:
   ball(v,56,8,ink);ball(v,56,6,red);ball(v,56,3,gold)
   line([(v,56),(v+5*m.cos(t*75.4),56+5*m.sin(t*75.4))],milk)
 for j in range(120):
  x=random.randrange(480);y=random.randrange(74,86)
  box(x,y,2,8,'#497e35')
  if j%3==0:ball(x,y,2,milk if j%2 else gold)
def garden(t):
 start(104,'#d2eccc')
 for x in [70,210,415]:cloud(x+round(5*m.sin(t*6.28)),21)
 hill(61,6,.04,2,'#9acb74')
 box(0,72,480,32,'#81af47');box(0,81,286,20,'#af6735');box(0,83,284,6,'#794531')
 txt(12,6,'CONTRIBUTION STREAK',ink,11)
 txt(12,22,str(stats['streak'])+' days',ink,15)
 for i in range(min(16,stats['streak'])):
  x=i*17+13;h=int((16+6*(i%3))*min(1,max(0,(t-i*.026)*6)))
  if h>0:
   box(x,86-h,2,h,'#306c31');ball(x-2,87-h//2,4,'#479735',2)
   if h>14:
    for j in range(5):ball(x+4*m.cos(j*1.26),86-h+4*m.sin(j*1.26),3,'#ffdf48')
    ball(x,86-h,3,'#994a22')
 box(320,60,11,32,'#865330')
 for x,y in [(307,49),(349,46),(326,31),(322,55)]:
  ball(x,y,21,'#316d42');ball(x,y-3,19,'#599936');ball(x-3,y-8,12,'#87c13d')
 for i in range(min(18,stats['projects'])):
  if t>.02*i:
   x=300+(i%5)*12+(i//5)%2*3;y=33+(i//5)*10+(i%2)*5
   if i==0:x+=7
   ball(x,y,4,red);box(x-2,y-2,2,2,milk);box(x,y-6,1,3,ink)
 txt(381,32,'PROJECTS',ink,11);txt(388,46,str(stats['projects']),ink,20)
def bee(t):
 start(36,'#fff6d7')
 for x in range(5,480,6):box(x,15+6*m.sin(x*.05),2,1,'#d5b157')
 for i in range(4):
  x=50+120*i
  box(x,23,2,13,'#45803c');ball(x-3,31,3,leaf,1)
  for j in range(5):ball(x+4*m.sin(j*1.26),24+4*m.cos(j*1.26),3,['#ec7456','#96a8e0','#fc9c36','#e58393'][i])
  ball(x,24,3,gold)
 for j in range(2):
  x=round((t*480+j*240+50)%480);y=round(13+4*m.cos((x-50)*m.pi/60))
  for v in [-3,3]:ball(x+v,y-5,3,'#85cfdd',3+round(2*m.sin(t*151)))
  ball(x,y,7,ink,4);ball(x,y,6,gold,3);box(x-4,y-3,2,7,ink);box(x,y-3,2,7,ink);box(x+4,y-1,2,2,ink)
def mail(t):
 start(72,'#a8e2f1')
 for x in [98,273,420]:cloud(x+int(6*m.sin(t*6.28)),18)
 hill(49,8,.03,4,'#97ca52')
 for x in range(0,480,13):ball(x,64+int(m.sin(x)*3),2,milk)
 box(66,40,7,32,'#88432b')
 ball(60,32,14,darkred);box(46,32,55,14,darkred);box(60,18,36,28,red);ball(96,32,14,red)
 ball(98,32,11,ink);box(87,32,23,13,ink)
 op=min(1,max(0,m.sin(t*6.28-.9)*2.2+.65))
 box(66,9,3,22,ink);box(66,7,16,9,red)
 line([(107,45),(107+22*op,45-20*(1-op))],darkred,3)
 u=round(94+32*op)
 if op>.04:
  box(u,26,23,16,'#b37b49');box(u,26,22,14,milk);line([(u,26),(u+11,34),(u+21,26)],'#ae6d39')
  box(u+10,32,4,3,red)
 txt(171,19,'VILLAGE POST',ink,16)
 txt(172,39,'GitHub   /   LeetCode solutions',ink,11)
if __name__=='__main__':
 make('garden',45,100,garden)
 make('fishing',84,90,pond)
 make('train',140,75,train)
 make('bees',84,85,bee)
 make('mail',48,90,mail)
