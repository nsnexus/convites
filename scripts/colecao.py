from PIL import Image,ImageDraw,ImageFont
import numpy as np,random,subprocess,json,os
from math import *
def line(p,c,w=2):D.line(p,c,w,joint='curve')
def oval(x,y,w,h,c,b=None,t=2):D.ellipse((x-w,y-h,x+w,y+h),c,b,t)
def poly(p,c):D.polygon(p,c)
def ring(x,y,r,c,w=2):oval(x,y,r,r,None,c,w)
def star(x,y,r,c,n=4):
 poly([(x+cos(i*pi/n)*r*(.25 if i%2 else 1),y+sin(i*pi/n)*r*(.25 if i%2 else 1)) for i in range(2*n)],c)
def leaf(x,y,r,a,c):
 u,v=r*cos(a),r*sin(a)
 poly([(x+u*j/20+v*sin(j*pi/20)*k,y+v*j/20-u*sin(j*pi/20)*k) for k in [.23,-.23] for j in (range(21) if k>0 else range(20,-1,-1))],c)
# Coleção ilustrada. Executar na raiz com Pillow, NumPy, fontes URW e FFmpeg.
collection="""Camélias de seda|cas-rose|fff0de f8d7ca 7e3145 d88480 9d653e
Arcos de Florença|cas-marfim|f9dfb1 e99972 712e22 bb533d 854728
Constelação a dois|cas-marinho|101736 344586 ffe9b9 839aff f2bd72
Herbário de sálvia|cas-salvia|f6f1db cbd8bf 163d36 75957a a87847
Gatsby dourado|cas-bordo|240f20 66273b ffdb99 b76a68 d9a058
Maré de Capri|cas-marinho|fff3dd a0dfed 124879 328bb0 b16a34
Baile de máscaras|princesa|220e35 712859 ffe3a6 f387b0 f8c66f
Borboletas de lavanda|lavanda|f5e8ff cfbef8 512458 945bbc a65381
Disco de cristal|neon|201840 642078 fbeaff ef77d5 71f9ff
Coroa de pérolas|rose|fff0ea f9c3ce 96294c d65c84 bb7b34
Lua de cetim|noite|14183f 584688 ffe4c4 fcbccb e8b167
Diamante esmeralda|classico|072b2a 12544c f8e6bf 6bc5a6 e8b571
Bolo de cereja|rose|fff2de ffd6c3 96242b dd5144 c68838
Vinil retrô|ingresso|ffcc77 f69263 421c39 b63052 923045
Noite de brindes|grafite|130f24 373047 ffd587 e68150 fcefba
Festa junina|rustico|102749 305681 fff3bc f35146 ffc252
Pôr do sol tropical|areia|ffe89d f48174 6c2032 cb3648 8a452e
Confete de carnaval|hq|452092 8524ad fff4ac ff5a87 3ff5d7
Balão de sonhos|sereno|fff5e3 a8dbef 244663 e77562 427e91
Ursinho de mel|linho|fff2d4 f5ce94 643924 c28a52 a4602d
Arco-íris de algodão|aquarela|fff5ed fbd2cc 873957 df726c 996439
Gatinho de laço|rose|ffe3dc f2acb8 601e48 db4572 97415c
Sorveteria doce|jardim|fff1cb acdfd1 1a5456 f16a86 287568
Circo encantado|ingresso|ffefcd f5cb89 8b1d2e e64539 186384
Missão espacial|noite|090f2f 153b83 e2fcff f85246 7ddfea
Picos da serra|oliva|ffdfaa efa26e 213939 4b7676 874438
Tesouro pirata|rustico|fff2c5 e5bb77 482a28 a23d33 896533
Fundo do mar|sereno|baf9ed 42bbd1 073c59 ff7958 116288
Safari na savana|oliva|fff0bc f6ae55 503422 b35b28 597034
Saturno pop|neon|25153e 563c99 ffdff0 ff8d78 9fffea"""
def label(y,s,size,color,font='URWGothic-Demi'):
 f=ImageFont.truetype('/usr/share/fonts/opentype/urw-base35/'+font+'.otf',size)
 x0,y0,x1,y1=D.textbbox((0,0),s,font=f)
 D.text((360-(x0+x1)/2,y-(y0+y1)/2),s,font=f,fill=color)
def flower(x,y,r,c,n=8):
 for j in range(n):
  a=j*2*pi/n
  oval(x+.62*r*cos(a),y+.62*r*sin(a),r*.4,r*.4,c)
 oval(x,y,r*.35,r*.35,G)
def box(x,y,w,h,c,r=0):D.rounded_rectangle((x,y,x+w,y+h),radius=r,fill=c)
def motif(i):
 x,y=360,242
 if i==0:
  for j in range(14):leaf(x,300,180+25*(j%3),j*.23-3.07,'#557766')
  for j in range(3):
   a=x+(j-1)*101;b=y+(j%2)*-50
   for r,c in [(77,F),(64,A),(46,'#ffc1a8'),(33,'#fff0df')]:
    for t in range(7):leaf(a,b,r,t*.898+r,c)
   oval(a,b,13,13,G)
 elif i==1:
  for j in range(13):
   r=142-10*j;D.arc((x-r,y-r,x+r,y+r),180,360,A,4)
   for k in [-1,1]:line([(x+k*r,y),(x+k*r,331)],A,4)
  oval(x,y+30,59,59,G)
 elif i==2:
  for h in [-48,48]:ring(x+h,y,87,G,6);ring(x+h,y,95,F)
  star(x+103,y-68,42,F)
 elif i==3:
  for k in [-1,1]:
   for j in range(16):
    a=j*.174;u=x+k*121*sin(a);v=y+121*cos(a)
    leaf(u,v,72,(0 if k==1 else pi)-k*(a+.68*(-1)**j),A if j%2 else F)
  star(x,y,52,G)
 elif i==4:
  for j in range(27):
   a=pi+j*pi/26;u=x+185*cos(a);v=321+185*sin(a)
   line([(x,321),(u,v)],G,4);oval(u,v,5,5,F)
  for r in range(30,148,12):D.arc((x-r,321-r,x+r,321+r),180,360,F,2)
 elif i==5 or i==16:
  oval(x,y,110,110,A if i==16 else G)
  for j in range(7):
   line([(u,257+j*13+9*sin(u/27+j*.6)) for u in range(167+j*12,554-j*12)],F,7)
  if i==16:
   line([(200,321),(246,168)],F,10)
   for j in range(8):leaf(246,168,100,j*pi/4,F)
 elif i==6:
  for k in [-1,1]:
   for j in range(6):leaf(x,280,222,(-.45-j*.16)*k+(pi if k<0 else 0),[G,A][j%2])
   oval(x+k*80,257,92,66,G,F,4);leaf(x+k*31,276,106,-.35 if k>0 else pi+.35,'#291031')
  star(x,259,64,F)
 elif i==7:
  for k in [-1,1]:
   for j in range(2):
    for r in range(85,12,-12):oval(x+k*(84-j*30),y-37+j*94,r*(1-.35*j),r*.78,[A,G,F,'#fff2de'][r//12%4])
   line([(x,y),(x+35*k,146)],F,4)
  oval(x,y,10,71,F)
 elif i==8:
  for j in range(-6,6):
   for k in range(-6,6):
    if hypot(j+.5,k+.5)<6:box(x+j*19,y+k*19,16,16,random.choice([A,G,F,'#9266cc']),3)
  star(282,181,50,'white');star(435,303,33,'white')
 elif i==9:
  p=[(205,180),(279,243),(315,165),(360,229),(405,165),(441,243),(515,180)]
  poly(p+[(477,315),(243,315)],G)
  for u,v in p:oval(u,v,14,14,'ivory',G,3)
  for u in range(260,471,40):oval(u,291,12,12,'ivory')
 elif i==10:
  oval(x,y,126,126,G);oval(x+44,y-39,110,110,'#272958')
  for j in range(38):star(random.randint(341,478),random.randint(136,282),random.randint(3,17),F)
 elif i==11:
  p=[(200,200),(266,140),(454,140),(520,200),(360,350),(200,200)]
  line(p,G,6);line([p[0],p[3]],G,4)
  for u in [266,454]:line([(u,140),(u+(.5*(360-u)),200),(360,350)],G,5)
  line([(313,200),(360,140),(407,200)],F,4)
 elif i==12:
  box(241,225,238,105,A,18);box(241,225,238,42,'ivory',18)
  for u in range(258,470,34):oval(u,261,17,23,'ivory')
  for u in (293,360,427):box(u,166,13,62,F);leaf(u+7,164,47,-pi/2,G)
 elif i==13:
  oval(x,y,122,122,F)
  for r in range(57,120,8):ring(x,y,r,A)
  oval(x,y,48,48,A);oval(x,y,11,11,F)
  line([(509,138),(509,226),(435,295)],G,12)
 elif i==14:
  for u in [298,422]:
   D.arc((u-50,109,u+50,253),0,180,F,5)
   for k in [-50,50]:line([(u+k,113),(u+k,184)],F,5)
   box(u-42,156,84,34,G);oval(u,184,42,58,G);line([(u,252),(u,325)],F,5);line([(u-42,325),(u+42,325)],F,6)
 elif i==15:
  for j in range(3):
   for u in range(110,600,67):
    v=111+j*82+41*sin((u-100)/166);poly([(u,v),(u+59,v),(u+59,v+65),(u+30,v+44),(u,v+65)],random.choice([G,A,'#58ded0',F]))
 elif i==17:
  for j in range(27):leaf(x,y,random.randint(90,170),j*.233,[A,F,G][j%3])
  flower(x,y,92,A,10)
 elif i==18:
  for u in [309,411]:line([(u,257),(360,352)],F,4)
  for r in [99,72,45,21]:oval(x,202,r,103,A if r%2 else 'ivory')
  box(325,307,70,46,G,6)
 elif i in [19,21,28]:
  if i==28:
   for j in range(20):oval(x+103*cos(j*pi/10),y+91*sin(j*pi/10),45,45,A)
  c=['#d69960','ivory','#ffc354'][[19,21,28].index(i)]
  for k in [-1,1]:
   if i==21:poly([(x+k*110,227),(x+k*103,112),(x+k*20,185)],c)
   else:oval(x+k*84,167,46,46,c);oval(x+k*84,167,26,26,A)
  oval(x,y,116,102,c)
  for k in [-1,1]:
   oval(x+k*44,y-6,9,12,F);oval(x+k*21,y+40,24,22,'#ffe6bf')
   if i==21:oval(x+k*32,353,35,19,A)
  oval(x,y+25,16,11,F)
 elif i==20:
  for j,c in enumerate([A,'#ffa75e','#ffd177','#83c7ab','#67acc8']):
   r=155-27*j;D.arc((x-r,291-r,x+r,291+r),180,360,c,24)
  for u in [210,510]:
   for v in [-38,0,38]:oval(u+v,298,39,31 if v else 52,'white')
 elif i==22:
  poly([(279,211),(441,211),(360,367)],'#c47e41')
  for u,v,c in [(314,209,A),(406,209,F),(360,141,'ivory')]:oval(u,v,57,57,c)
  oval(x,91,18,18,A)
 elif i==23:
  box(223,225,274,111,A)
  for j in range(7):
   u=223+j*39
   if j%2:box(u,225,39,111,'ivory')
   poly([(u-12,233),(u+51,233),(360,135)],A if j%2 else 'ivory')
  poly([(360,135),(360,89),(427,110)],G)
 elif i==24:
  poly([(262,318),(360,147),(458,318)],A);oval(x,216,62,123,'ivory')
  oval(x,210,33,33,G,F,6);leaf(x,310,68,pi/2,A)
 elif i==25:
  oval(442,185,74,74,'#ffedbe')
  for u,v,c in [(429,151,A),(266,192,G),(355,111,F)]:
   poly([(u-152,330),(u,v),(u+152,330)],c)
   poly([(u-47,v+(330-v)*.31),(u,v),(u+47,v+(330-v)*.31),(u,v+43)],'ivory')
 elif i==26:
  for r in [130,115,86]:ring(x,y,r,G,4)
  for j in range(8):
   a=j*pi/4;u=x+130*cos(a);v=y+130*sin(a)
   for k in [-1,1]:poly([(x,y),(u,v),(x+33*cos(a+k*.41),y+33*sin(a+k*.41))],A if k==1 else F)
 elif i==27:
  for u,v,r in [(294,202,78),(443,308,49)]:
   poly([(u+r*.6,v),(u+1.6*r,v-r*.62),(u+1.6*r,v+r*.62)],G)
   oval(u,v,r,.67*r,A);oval(u-r*.56,v-6,8,8,F)
   for j in range(2):oval(u+j*r*.3,v,7,r*.59,'ivory')
 else:
  oval(x,y,107,107,A)
  for r in [155,168,188]:
   line([(x+r*cos(j/50),y+.34*r*sin(j/50)-.31*r*cos(j/50)) for j in range(-47,205)],G,5)
import sqlite3,pathlib,tempfile,sys
work=tempfile.TemporaryDirectory()
base=work.name+"/base.png"
spark=work.name+"/sparks.png"
db=sqlite3.connect(':memory:')
db.row_factory=sqlite3.Row
sql="""INSERT OR IGNORE INTO categorias(id,nome,ordem) VALUES ('aniversario','Aniversário',2),('infantil','Infantil',3);
"""
for i,row in enumerate(collection.splitlines()):
 random.seed(i)
 name,style,palette=row.split('|')
 C,B,F,A,G=['#'+s for s in palette.split()]
 cat=['casamento','15-anos','aniversario','infantil','aventura'][i//6]
 ident='atelie'+str(i+1).zfill(2)
 file='public/modelos/'+ident
 seal=i<6
 radius=136 if seal else [201,195,210,197,204,208][i%6]
 y=[647,626,655,676,640,656][i%6]
 invert=i in (1,4,10,13,22)
 if invert: y=1280-y
 rect=[round(n,6) for n in [.5-radius/720,(y-radius)/1280,radius/360,radius/640]]
 frames=json.dumps([rect]*(120 if seal else 1),separators=(',',':'))
 sql+=f"""INSERT OR IGNORE INTO modelos(id,nome,categoria_id,video_url,poster_url,fps,inicio,forma,chave,quadros,ordem,tipo,estilo) VALUES ('{ident}','{name}','{cat}','/modelos/{ident}.mp4','/modelos/{ident}.jpg',24,{0 if seal else 35},'circulo',0,'{frames}',{(i%6)*5+i//6},'{'selo' if seal else 'foto'}','{style}');
"""
 if os.path.exists(file+'.mp4') and '--render' not in sys.argv and ident not in sys.argv:continue
 rgb=lambda h:np.array(list(bytes.fromhex(h[1:])))
 yy,xx=np.mgrid[:1280,:720]
 f=(.48+.29*np.cos(yy/219)+.21*np.sin(xx/130))[...,None]
 im=Image.fromarray(np.clip(rgb(B)+(rgb(C)-rgb(B))*f+np.random.default_rng(i).normal(0,1.8,f.shape),0,255).astype('uint8'))
 D=ImageDraw.Draw(im)
 for j in range(195):
  u=random.randrange(720);v=random.randrange(1280)
  if 120<u<600 and (v<380 or v>925):continue
  star(u,v,random.choice([3,4,6,11,17]),random.choice([G,A,'ivory']))
 for d in [27,36]:D.rounded_rectangle((d,d,720-d,1280-d),radius=[0,43,210,12,95][i%5],outline=G,width=2)
 for k in [1,-1]:
  for l in [1,-1]:
   u=360+k*313;v=640+l*585
   if i in [0,3,7,12,16,19,21,25,28]:
    if l==1: v+=31;u+=k*27
    for j in range(14):
     a=j*.118;leaf(u,v,random.randrange(75,145) if l==1 else random.randrange(89,181),atan2(-l*sin(a),-k*cos(a)),random.choice(['#386656','#719c71','#94ad79']))
    for j in range(4):flower(u-k*random.randint(0,78),v-l*random.randint(0,68),random.randint(24,50),[A,'ivory'][j%2])
   elif i%3==1:
    for j in range(10):line([(u-k*16*j,v),(u,v-l*(160-j*16))],G,2)
   else:star(u-k*27,v-l*27,39,F)
 if invert:
  layer=Image.new("RGBA", im.size)
  D=ImageDraw.Draw(layer)
  motif(i)
  im.paste(layer,(0,816),layer)
  D=ImageDraw.Draw(im)
 else:motif(i)
 r=radius
 for j in range(90):
  a=j*pi/45
  u=360+(r+28)*cos(a);v=y+(r+28)*sin(a)
  if i%5==0:leaf(u,v,47,a+.86,G if j%2 else A)
  elif i%5==1:line([(u,v),(360+(r+72)*cos(a),y+(r+72)*sin(a))],G,2)
  elif i%5==2:oval(u,v,5,5,G)
  elif i%5==3 and j%3==0:flower(u,v,18,A if j%2 else 'ivory',6)
  elif i%5==4 and j%5==0:star(u,v,23,G)
 for a in [r+12,r+20,r+53]:ring(360,y,a,G,3)
 oval(360,y,r+3,r+3,'#fed79b' if seal else '#fff4e3',F,5)
 star(360,y-r-51,30,F)
 dy=850 if invert else 0
 label(1013-dy,['C A S A M E N T O','M E U S   1 5   A N O S','A N I V E R S Á R I O','É   D I A   D E   F E S T A','A   A V E N T U R A'][i//6],24,F)
 label(1092-dy,['Vamos casar!','Meu baile','Vem celebrar!','Vem brincar!','Começa aqui'][i//6],[93,94,69,60,67][i//6],F,['Z003-MediumItalic','P052-Italic','NimbusRoman-Italic','URWBookman-Demi','NimbusSansNarrow-Bold'][i//6])
 line([(259,1182-dy),(461,1182-dy)],G);star(360,1182-dy,14,F)
 im.save(base)
 label(y,'A & L' if seal else 'Sua foto',58,F if i not in [2,4,6,8,10,11,14,15,17,24,29] else '#603451','P052-Italic')
 im.resize((405,720),Image.Resampling.LANCZOS).save(file+'.jpg',quality=90)
 # A câmera estabiliza antes da entrada da foto. O monograma permanece fixo.
 z='1' if seal else '1+0.39*pow(max(0,1-on/34),3)'
 sparks=Image.new('RGBA',(720,2560));D=ImageDraw.Draw(sparks)
 for j in range(160):
  u=random.randrange(720)
  if abs(u-360)>r+6:star(u,random.randrange(2560),random.randrange(4,19),'#fff7d4cf')
 sparks.save(spark)
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',base,'-i',spark,'-filter_complex',f"[0]zoompan=z='{z}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=120:s=720x1280:fps=24[b];[b][1]overlay=0:'-1250+235*t',fade=in:d=0.42",'-c:v','libx264','-threads','2','-preset','veryfast','-crf','22','-pix_fmt','yuv420p','-movflags','+faststart',file+'.mp4'],check=True)
 print(ident,flush=True)
pathlib.Path('migrations/0009_colecao.sql').write_text(sql)
for p in sorted(pathlib.Path('migrations').glob('*.sql')):db.executescript(p.read_text())
data={'categorias':[dict(r) for r in db.execute('select id,nome from categorias where ativa order by ordem,nome')],'modelos':[]}
for m in db.execute('select * from modelos where ativo and not exclusivo order by ordem, criado_em'):
 data['modelos'].append(dict(id=m['id'],nome=m['nome'],categoria=m['categoria_id'],video=m['video_url'],poster=m['poster_url'],fps=m['fps'],inicio=m['inicio'],forma=m['forma'],mascara=m['mascara_url'],chave=bool(m['chave']),quadros=json.loads(m['quadros']),tipo=m['tipo'],estilo=m['estilo']))
pathlib.Path('public/modelos/modelos.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')))
