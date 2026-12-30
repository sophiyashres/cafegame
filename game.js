export function mountGame(canvas){
const c=canvas.getContext("2d")
let raf
let W,H
function resize(){
 const s=Math.min(innerWidth/364,innerHeight/(innerWidth/innerHeight<1.5?400:320))
 W=Math.ceil(innerWidth/s);H=Math.ceil(innerHeight/s)
 canvas.width=W;canvas.height=H;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px'
 c.translate(Math.floor(W/2)-240,Math.floor(H/2)-160)
}
window.addEventListener("resize",resize);resize()
const ink='#2c192b',brown='#623039',wood='#ac5340',tan='#ea9256',gold='#ffcb60',white='#fff3c9',pink='#fa8274',mint='#86d899'
function r(x,y,w,h,f){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)}
function box(x,y,w,h,f,b=ink,d=2){
 r(x+d,y,w-2*d,h,b);r(x,y+d,w,h-2*d,b);r(x+d,y+d,w-2*d,h-2*d,f)
}
function panel(x,y,w,h,f=brown){
 box(x,y+2,w,h,ink);box(x,y,w,h,f);r(x+4,y+2,w-8,1,tan);r(x+4,y+h-4,w-8,2,'#421e30')
}
function oval(x,y,a,b,f){for(let i=-b;i<=b;i++){let j=Math.round(a*Math.sqrt(1-i*i/(b*b)));r(x-j,y+i,j*2+1,1,f)}}
const letters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 :.!-+/É?"
const glyphs='0e11111f111111 1e11111e11111e 0f10101010100f 1e11111111111e 1f10101e10101f 1f10101e101010 0f10101711110f 1111111f111111 1f04040404041f 0702020212120c 11121418141211 1010101010101f 111b1515111111 11191513111111 0e11111111110e 1e11111e101010 0e11111115120d 1e11111e141211 0f10100e01011e 1f040404040404 1111111111110e 11111111110a04 11111115151b11 11110a040a1111 11110a04040404 1f01020408101f 0e11131519110e 040c040404040e 0e11010204081f 1e01010e01011e 02060a121f0202 1f10101e01011e 0e10101e11110e 1f010204080808 0e11110e11110e 0e11110f01010e 00000000000000 00040000040000 00000000000606 04040404040004 0000001f000000 0004041f040400 01010204081010 1f10101e10101f 0e110102040004'.split(' ')
function label(t,x,y,s=1,f=white){
 t=String(t).toUpperCase();x=Math.round(x-(t.length*6-1)*s/2)
 for(let ch of t){let g=glyphs[letters.indexOf(ch)]
 if(ch=='É'){r(x+s,y-2*s,2*s,s,f);r(x+3*s,y-3*s,s,s,f)}
 for(let i=0;i<7;i++)for(let j=0;j<5;j++)if(parseInt(g?.slice(i*2,i*2+2),16)&16>>j)r(x+j*s,y+i*s,s,s,f)
 x+=6*s}
}
let seed=22
function rand(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
function glow(x,y,a){let g=c.createRadialGradient(x,y,0,x,y,a);g.addColorStop(0,'#ffb53599');g.addColorStop(1,'#ff802000');r(x-a,y-a,a*2,a*2,g)}
function city(t){
 seed=42
 let l=240-Math.ceil(W/2),top=160-Math.ceil(H/2)
 r(l,top,W+2,H+2,'#34315c')
 for(let i=0;i<W;i++)r(l+rand(W),top+rand(180-top),1,1,'#9383ad')
 for(let k=0;k<2;k++)for(let x=l;x<l+W;x+=42){
 let y=42+rand(65)+k*50,b=k?'#191933':'#282646'
 r(x,y,41,220,b);r(x+5,y-7,24,8,b);r(x+12,y-22,2,22,b)
 for(let a=x+4;a<x+40;a+=9)for(let v=y+7;v<240;v+=16)r(a,v,5,9,rand(6)?'#413b64':rand(2)?'#da8363':'#ffbd77')
 }
 r(l,233,W+2,H+2,'#181733')
 for(let i=0;i<W*2;i++){let y=235+rand(H/2-75),x=l+rand(W);r(x,y,rand(22)+2,rand(2)+1,Math.abs(Math.abs(x-240)-190)<23&&rand(3)==1?'#bc6156':['#332950','#514067','#262344'][rand(3)])}
 for(let i=0;i<W*0.5;i++){let y=top+(rand(H)+t*95)%H,x=l+rand(W)-Math.floor(y/4);r(x,y,1,5,'#abcfff65');r(x-1,y+5,1,3,'#abcfff65')}
}
function plant(x,y,s){
 box(x-s,y,s*2,s+4,wood);box(x-s-2,y,2*s+4,6,tan)
 for(let i=0;i<17;i++){let a=x+rand(s*2)-s,b=y-rand(s*2);r(a,b,2,y-b,'#376053');oval(a,b,5,5,ink);oval(a,b,4,4,['#417158','#74a454','#a5c660'][i%3]);r(a-2,b-2,3,2,'#c7d975')}
}
function cafe(t){
 seed=55
 for(let x of [49,431]){
 r(x-1,53,3,45,ink);r(x-17,60,34,4,ink)
 glow(x,109,47);box(x-7,85,14,47,ink);box(x-13,91,26,35,'#d34937');box(x-10,93,20,31,'#ff933a',wood);r(x-6,95,12,27,gold);r(x-3,96,6,24,white)
 for(let y=99;y<124;y+=8)r(x-11,y,22,2,'#d4513266')
 plant(x,218,15)
 }
 box(72,46,336,203,wood)
 for(let x=80;x<400;x+=16){r(x,63,15,80,'#d77a4b');r(x+1,68,1,72,tan)}
 for(let x of [68,394]){panel(x,58,18,180,wood);r(x+4,65,3,160,tan)}
 for(let y of [88,111]){
 for(let x=92;x<=378;x+=17){
 let a=[white,mint,pink,gold,'#9dbcc1'][rand(5)],h=rand(6)+9
 box(x,y-h,13,h,a,brown,1);r(x+2,y-h+2,2,h-5,white);r(x+1,y-h-2,11,3,brown);r(x+6,y-6,5,4,white)
 }
 box(86,y,308,7,wood);r(88,y+1,304,2,gold)
 }
 box(98,96,73,42,'#719397');box(95,95,79,13,'#adcebd');r(101,98,65,2,white)
 box(106,109,57,25,brown);r(115,111,38,4,'#e1b67c')
 for(let x of [117,142]){r(x,115,6,6,ink);box(x-4,121,15,11,white)}
 for(let x of [147,155,163])r(x,102,4,3,x==147?pink:mint)
 plant(188,126,8);plant(378,123,10)
 box(298,101,68,38,'#844044');for(let y of [104,120]){
 r(301,y,62,13,'#58313c')
 for(let x=311;x<363;x+=20){oval(x,y+9,8,4,wood);oval(x,y+7,7,4,tan);r(x-4,y+4,8,3,y==104?white:gold);r(x-1,y+2,3,3,y==104?pink:wood)}
 r(300,y+13,64,2,tan)}
 r(302,104,3,28,'#fff7cc88');r(307,104,2,28,'#fff7cc66')
 hero(t)
 panel(65,135,350,104,wood)
 for(let x=70;x<411;x+=16){r(x,151,2,85,brown);r(x+2,151,2,85,'#cf7044');for(let j=0;j<4;j++)r(x+5+rand(8),154+rand(60),1,rand(17),brown)}
 panel(61,134,358,15,tan);r(64,136,352,3,'#ffd686')
 for(let i=0;i<16;i++){
 let x=64+i*22,f=i%2?'#ffe5aa':'#ec6256',b=i%2?'#dc9866':'#aa3843'
 box(x-1,48,24,20,b);r(x+1,47,20,16,f);r(x+3,63,16,2,b)
 for(let j=0;j<10;j++)r(x+Math.round((8-i)*j/6),47-j*2,23,2,j>6?b:f)
 }
 panel(76,24,328,7,wood)
 panel(129,4,222,37,brown);box(133,8,214,29,'#522735',tan,1)
 label('CAFÉ MARLOW',240,18,2,wood);label('CAFÉ MARLOW',240,16,2,gold)
}
function pixelShape(points,color){
 const ys=points.map(p=>p[1])
 for(let y=Math.min(...ys);y<Math.max(...ys);y++){
  const xs=[]
  points.forEach(([x1,y1],i)=>{
   const [x2,y2]=points[(i+1)%points.length]
   if((y1>y)!=(y2>y))xs.push(Math.round(x1+(x2-x1)*(y-y1)/(y2-y1)))
  })
  xs.sort((a,b)=>a-b)
  for(let i=0;i<xs.length;i+=2)r(xs[i],y,xs[i+1]-xs[i],1,color)
 }
}
let happyUntil=0
function hero(t){
 const happy=t<happyUntil, busy=brewing>0
 const skin='#ffca91',shadow='#e38b62',cream='#fff5d9'
 c.save()
 c.translate(240,97+Math.round(Math.sin(t*3)))
 oval(0,38,34,25,ink);oval(0,38,31,23,'#e9ad80')
 oval(0,35,29,20,cream)
 for(const d of [-1,1]){
  c.save();c.scale(d,1)
  pixelShape([[0,22],[19,16],[13,33],[0,26]],brown)
  pixelShape([[3,23],[16,19],[12,30]],white)
  box(16,30,9,10,'#edbd8c',brown,1)
  r(17,31,7,2,cream)
  const hand=happy?22:busy?30+Math.round(Math.sin(t*30)*3):34
  oval(31,hand,8,7,ink);oval(31,hand,6,5,shadow);oval(30,hand-1,5,4,skin)
  r(28,hand-2,2,3,shadow);r(32,hand-2,2,3,shadow)
  c.restore()
 }
 box(-4,24,9,7,'#ed5846',ink,1);box(-4,30,9,12,'#b2363f',ink,1);r(-2,31,3,6,pink)
 c.translate(0,happy?-2:busy?2:0)
 oval(0,-1,29,23,ink);oval(0,4,31,21,ink)
 oval(0,4,29,19,shadow);oval(0,2,28,19,skin)
 oval(0,-3,26,17,skin)
 for(const d of [-1,1]){
  c.save();c.scale(d,1)
  oval(21,9,6,4,'#ff9c7d')
  for(let x=17;x<=23;x+=3){r(x,9,2,3,'#d96053');r(x+1,8,2,2,'#d96053')}
  r(8,-7,7,2,ink);r(6,-6,3,2,ink);r(14,-8,3,2,ink)
  if(happy){
   r(8,0,9,2,ink);r(6,2,3,2,ink);r(16,2,3,2,ink)
  }else if((t+1)%4<.14)r(5,2,15,2,ink)
  else{
   oval(12,1,9,6,ink);oval(12,1,7,4,'#fff9e9')
   let x=11+d*Math.round(Math.sin(t*1.6)),y=busy?3:1
   oval(x,y,4,5,ink);r(x-2,y+2,5,2,'#995044')
   r(x-2*d-1,y-3,3,3,'#fff');r(x+d,y,1,1,white)
  }
  c.restore()
 }
 for(let x=-4;x<=4;x+=2)r(x,7+Math.floor(Math.abs(x)/3),1,2,brown)
 pixelShape([[-11,11],[-5,13],[4,13],[11,10],[10,15],[6,happy?21:18],[-5,happy?21:18],[-10,16]],ink)
 pixelShape([[-8,13],[0,15],[9,12],[7,15],[0,17],[-7,16]],cream)
 pixelShape([[-28,-3],[-27,-12],[-35,-11],[-26,-18],[-32,-25],[-19,-22],[-20,-31],[-9,-24],[-3,-32],[1,-26],[13,-33],[12,-26],[26,-31],[23,-24],[34,-24],[27,-17],[33,-12],[26,-13],[28,-4],[19,-12],[11,-9],[10,-13],[3,-10],[-2,-6],[-5,-12],[-14,-9],[-14,-13],[-23,-9]],ink)
 pixelShape([[-25,-12],[-20,-17],[-26,-21],[-15,-19],[-17,-26],[-8,-21],[-3,-27],[0,-22],[9,-28],[8,-22],[21,-27],[18,-21],[28,-22],[21,-17],[25,-15],[17,-17],[11,-14],[10,-17],[0,-12],[-3,-16],[-11,-13],[-10,-17]],'#533044')
 for(let x of [-19,-12,3,10,17]){r(x,-19,4,2,'#824457');r(x+2,-20,3,1,'#824457')}
 if(happy){
  const y=Math.round(-15+10*(happyUntil-t))
  for(let d of [-1,1]){r(36*d-4,y,9,2,gold);r(36*d-1,y-4,3,10,gold);r(36*d-1,y,3,2,white)}
 }
 c.restore()
}
const names=['Coffee','Matcha','Berry','Cocoa'],colors=['#994731','#83ad40','#fa6581','#632d21']
function drink(i,x,y){
 c.save();c.translate(x,y)
 let f=[white,'#bae879','#ff95ab','#ffac57'][i]
 box(6,-5,10,12,f);r(9,-2,4,6,brown)
 box(-12,-7,23,18,f);r(-8,9,15,3,ink);r(-9,6,17,3,['#e4ab79','#79b34c','#da5971','#d27034'][i]);r(-9,-2,2,7,white)
 oval(-1,-6,11,4,ink);oval(-1,-6,9,3,colors[i])
 if(i==2){oval(1,-10,5,5,'#cc3442');r(0,-16,5,3,mint);r(-2,-11,2,2,white)}
 if(i==1){r(1,-11,7,4,'#527232');r(5,-14,5,4,'#9ec748')}
 if(i==3){box(-7,-12,7,6,white,wood,1);box(1,-11,6,6,white,wood,1)}
 if(!i){r(-5,-7,8,2,tan);r(-3,-6,4,2,white);for(let a of [-6,1]){r(a,-15,2,4,white);r(a+2,-18,2,4,white)}}
 r(-4,0,2,2,brown);r(2,0,2,2,brown);r(-2,2,4,1,brown)
 c.restore()
}
function forestGuest(cat,t){
 const dark='#201823',fur=cat?'#292735':'#906f66',shade=cat?'#171724':'#685255'
 const blink=(t+(cat?2:1))%4<.14
 if(cat){
  for(let j=0;j<26;j++){
   const x=12+Math.round(j*.86), y=25-Math.round(j*j/25+Math.sin(t*3)*j/9)
   oval(x,y,4,4,dark);oval(x,y,2,2,fur)
  }
  oval(0,25,14,19,dark);oval(0,25,11,18,fur)
  for(let d of [-1,1]){
   for(let j=0;j<19;j++){
    let x=d*(15-Math.floor(j/7)),w=2+Math.floor(j*.4)
    r(x-w,j-28,2*w+1,3,dark)
    if(j>2)r(x-w+2,j-28,2*w-3,2,'#70669e')
    if(j>5)r(x-w+3,j-28,w-2,2,'#948ac2')
   }
   r(d*7,22,2,10,shade)
  }
  oval(0,0,23,16,dark);oval(0,0,21,14,fur)
  for(let d of [-1,1]){
   if(blink)r(d*10-6,0,13,2,white)
   else{
    oval(d*10,-1,7,8,'#e6e997');oval(d*10,-5,5,3,'#fffbd0')
    r(d*8-1,-6,3,10,'#12121c')
   }
   for(let j=0;j<3;j++){
    r(d*(23+j*3)-2,-1-j*2,4,2,dark)
    r(d*(22+j*3)-2,6+j*2,4,2,dark)
   }
  }
  r(-1,3,3,2,'#a593c3')
 }else{
  for(let d of [-1,1])for(let j=0;j<16;j++){
   const x=d*10+Math.round((14-j)/3),w=j<3?j+1:4
   r(x-w,j-28,2*w+1,2,dark)
   if(j>1)r(x-w+2,j-28,2*w-3,1,fur)
  }
  oval(0,19,27,30,dark);oval(0,19,25,28,shade)
  oval(0,3,20,19,dark);oval(0,3,18,17,fur)
  oval(-1,18,23,24,fur)
  oval(-1,27,20,19,'#c6b99e');oval(-2,21,18,13,'#fff7c2')
  for(let d of [-1,1]){
   oval(d*24,21,5,12,dark);oval(d*24,20,3,10,shade)
   if(blink)r(d*9-3,-5,7,2,dark)
   else{oval(d*9,-5,4,3,'#fffefa');r(d*9-2,-7,3,5,dark)}
   for(let j=0;j<3;j++)r(d*20-4,j*4-1,9,1,dark)
  }
  r(-4,-3,5,2,dark)
  for(let j=0;j<2;j++)for(let k=0;k<3+j;k++){
   const x=(k-1)*8-j*4,y=12+j*6+Math.round(Math.abs(x)/5)
   r(x-1,y,3,2,fur);r(x-3,y+2,2,2,fur);r(x+2,y+2,2,2,fur)
  }
 }
}

function animal(i,x,y,t){
 c.save();c.translate(x,y+Math.round(Math.sin(3*t+i)))
 if(i>=5){forestGuest(i===6,t);c.restore();return}
 let f=['#ffb455','#fff6de','#c78050','#8d96b5','#ffdf70'][i],b=['#dd6d35','#edaf94','#955037','#626589','#ffae37'][i]
 oval(0,22,23,18,ink);oval(0,22,21,16,f)
 for(let d of [-1,1]){
 if(i==0||i==3)for(let j=0;j<17;j++){r(16*d-3-j/2,j-24,7+j,4,ink);if(j>2)r(16*d-1-j/2,j-24,3+j,2,f);if(j>6)r(16*d+2-j/2,j-24,j-3,1,pink)}
 if(i==1||i==2){let h=i==1?15:9;oval(d*15,-15,9,h,ink);oval(d*15,-15,7,h-2,f);oval(d*15,-15,4,h-5,i==1?pink:b)}
 }
 oval(0,1,26,21,ink);oval(0,1,24,19,b);oval(0,-1,24,17,f)
 if(i==0||i==3)for(let a=-6;a<=6;a+=6)r(a-1,-18,3,a?6:9,b)
 oval(0,7,9,6,i==4?tan:white)
 for(let d of [-1,1]){
 oval(16*d,6,5,3,pink)
 if((t+i+.5)%5<.14)r(d*11-3,1,7,2,ink)
 else{oval(11*d,0,3,4,ink);r(d*11-1,-3,2,2,white)}
 r(d*2-1,8,3,2,ink);r(d*4,6,1,2,ink)
 }
 r(-2,4,5,3,ink);r(0,7,1,2,ink)
 box(-18,19,36,8,['#dc5347','#f58096','#569c92','#e39437','#719ccc'][i])
 for(let d of [-1,1]){oval(d*16,28,7,6,ink);oval(d*16,28,5,4,f)}
 c.restore()
}
let customers,score,left,selected,mode,drag,muted=false,ctx,notice='',until=0,day=1,served,missed,elapsed=0
let brewing=0,pending=-1
function reset(){
 happyUntil=0;brewing=0;pending=-1
 left=90;score=served=missed=0;mode='ready';drag=null;selected=-1;until=0
 customers=[5,1,6].map((kind,j)=>({kind,id:[2,0,1][j],life:1,delay:0}))
}
reset()
function beep(n){if(muted||!ctx)return
 let a=ctx.createOscillator(),g=ctx.createGain();a.frequency.value=n;a.connect(g);g.connect(ctx.destination);g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.17);a.start();a.stop(ctx.currentTime+.18)}
function info(msg){notice=msg;until=elapsed+1.3}
function serve(j){
 let p=customers[j]
 if(!p||p.delay>0||selected<0)return
 if(brewing>0){pending=j;return}
 if(selected!=p.id){info('Try another customer!');beep(140);return}
 happyUntil=elapsed+.85;score+=10;served++;selected=-1;p.delay=1.3;p.win=true;beep(880);info('+10 coins!')
}
function choose(i){if(mode=='ready')mode='play';selected=i;brewing=.48;pending=-1;until=0;beep(460+i*50)}
function pause(){if(mode=='play'||mode=='ready'){mode='pause';drag=null}else if(mode=='pause')mode=left===90?'ready':'play'}
function point(e){return {x:e.clientX/innerWidth*W-Math.floor(W/2)+240,y:e.clientY/innerHeight*H-Math.floor(H/2)+160}}
const seat=j=>140+j*100,cup=i=>129+i*74
function nearest(x,fn,n,a){for(let j=0;j<n;j++)if(Math.abs(x-fn(j))<=a)return j;return -1}
canvas.onpointerdown=e=>{
 if(!e.isPrimary)return
 ctx??=new AudioContext()
 let {x,y}=point(e)
 if(mode=='end'){if(y>181&&y<217&&Math.abs(x-240)<86){day++;reset()}return}
 if(y-hudY()>3&&y-hudY()<41&&Math.abs(x-(434-Math.max(15,245-W/2)))<15){muted=!muted;beep(600);return}
 if(y-hudY()>3&&y-hudY()<41&&Math.abs(x-(465-Math.max(15,245-W/2)))<16){pause();return}
 if(mode=='pause'){pause();return}
 let i=nearest(x,cup,4,36)
 if(i>=0&&y>=238&&y<=297){choose(i);drag={x,y};canvas.setPointerCapture(e.pointerId)}
 else if(y>134&&y<238)serve(nearest(x,seat,3,49))
}
canvas.onpointermove=e=>{let p=point(e);if(drag&&e.isPrimary)drag=p;canvas.style.cursor=drag?'grabbing':p.y>140||p.y<42?'pointer':'default'}
canvas.onpointerup=e=>{if(!drag||!e.isPrimary)return;let {x,y}=point(e);drag=null;if(y>125&&y<238)serve(nearest(x,seat,3,49))}
canvas.onpointercancel=()=>drag=null
const keydown=e=>{
 if(e.repeat)return
 if(e.key==' '||e.key=='Escape')pause()
 if(mode=='end'&&e.key=='Enter'){day++;reset()}
 if(mode=='play'||mode=='ready'){
 if(/^[1234]$/.test(e.key))choose(+e.key-1)
 serve('qwe'.indexOf(e.key.toLowerCase()))
 }}
const visibility=()=>{if(document.hidden&&mode=='play')pause()}
function hudY(){return W<471?-42:0}
function draw(t){
 city(t);cafe(t)
 c.save();c.translate(0,hudY())
 let a=Math.max(15,245-W/2),b=480-a
 panel(a,7,60,34);label('Day '+day,a+30,12,1,gold)
 label(Math.floor(Math.ceil(left)/60)+':'+String(Math.ceil(left)%60).padStart(2,'0'),a+30,23,2)
 panel(b-111,9,47,26);oval(b-100,22,7,8,ink);oval(b-100,22,5,6,gold);r(b-101,19,2,7,wood);label(score,b-80,19)
 for(let x of [b-46,b-15])panel(x-14,9,28,26)
 let x=b-46;r(x-8,20,5,6,white);for(let j=0;j<5;j++)r(x-5+j,20-j,1,6+2*j,white)
 if(muted)label('X',x+6,19,1,pink)
 else{r(x+3,20,2,6,gold);r(x+7,18,2,10,gold)}
 for(let i of [-5,2])r(b-15+i,17,4,11,white)
 c.restore()
 customers.forEach((p,j)=>{
 let x=seat(j)
 if(p.delay>0){label(p.win?'+10':'BYE!',x,193,2,p.win?gold:white);return}
 animal(p.kind,x,207,t)
 box(x-27,139,54,39,white);r(x-5,177,11,4,ink);r(x-3,180,7,3,ink);r(x-3,176,7,3,white);r(x-1,179,3,2,white)
 drink(p.id,x,157)
 r(x-19,170,38,5,brown);r(x-18,171,Math.ceil(36*p.life),3,p.life<.27?pink:'#6ec77c')
 })
 panel(83,236,314,61,wood)
 names.forEach((n,i)=>{
 let x=cup(i),active=selected==i
 box(x-35,240,70,53,active?gold:'#f6bf81',active?white:ink)
 r(x-32,243,64,33,active?'#ffeb99':'#ffdfaa')
 oval(x,271,19,3,'#e6a570');drink(i,x,260)
 box(x-33,276,66,15,brown,brown,1);label(n,x,280)
 })
 if(brewing>0){box(cup(selected)-27,272,54,5,brown);r(cup(selected)-25,274,Math.round(50*(1-brewing/.48)),1,gold)}
 let msg=brewing>0?"Making "+names[selected]+"...":until>t?notice:selected>=0?'Serve '+names[selected]+' to a matching guest':'Drag a drink to its matching customer'
 box(114,301,252,16,ink);label(msg,240,305)
 if(drag)drink(selected,drag.x,drag.y-7)
 if(mode=='pause'||mode=='end'){
 r(239-W/2,159-H/2,W+3,H+3,'#171123bb')
 panel(125,100,230,124)
 label(mode=='pause'?'Paused':'Shop closed',240,117,2,gold)
 label(served+' served   '+missed+' missed',240,145)
 label(score+' coins',240,161,2)
 box(154,185,172,28,gold);label(mode=='pause'?'Tap to resume':'Next day',240,195,1,brown)
 }
}
let last=performance.now()
function frame(now){
 let dt=Math.min(0.25,(now-last)/1000);last=now
 if(mode!='pause')elapsed+=dt
 if(mode=='play'){
 if(brewing>0){brewing-=dt;if(brewing<=0){beep(740);serve(pending);pending=-1}}
 left=Math.max(0,left-dt)
 for(let p of customers){
 if(p.delay>0){
 p.delay-=dt;if(p.delay<=0){const available=[0,1,2,3,4,5,6].filter(k=>!customers.some(q=>q.kind===k));p.kind=available[randGame(available.length)];p.id=randGame(4);p.life=1}
 }else if((p.life-=dt/(9+left/10))<=0){missed++;p.delay=1.4;p.win=false;beep(180)}
 }
 if(!left){mode='end';drag=null;beep(330)}
 }
 draw(elapsed);raf=requestAnimationFrame(frame)
}
function randGame(n){return Math.floor(Math.random()*n)}
raf=requestAnimationFrame(frame)


window.addEventListener('keydown',keydown)
document.addEventListener('visibilitychange',visibility)
return ()=>{
 cancelAnimationFrame(raf)
 window.removeEventListener('resize',resize)
 window.removeEventListener('keydown',keydown)
 document.removeEventListener('visibilitychange',visibility)
 canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onpointercancel=null
 ctx?.close()
}
}

