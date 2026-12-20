type C=CanvasRenderingContext2D
const truck=new Image();truck.src=(import.meta.env.BASE_URL||'/')+'truck.svg'
const {sin,cos,atan2,PI,abs,max,min,floor}=Math, tau=PI*2
const rand=(i:number)=>{const n=sin(i*134.42+42)*43531;return n-floor(n)}
function hill(x:number){
 if(x<60)return 0
 if(x<360)return 34*(1-cos((x-60)*PI/300))
 if(x<910)return -18+86*cos((x-360)*PI/550)
 x-=910
 return -104+80*(1-cos(x/151))+min(1,x/900)*(53*sin(x/90)+min(70,x/100)*sin(x/58)+60*sin(x/275))
}
function poly(c:C,color:string,...p:number[]){c.fillStyle=color;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
function dot(c:C,x:number,y:number,r:number,s:string){c.fillStyle=s;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function wheel(c:C,x:number,a:number){c.save();c.translate(x,0);c.rotate(a);dot(c,0,0,33,'#100f19');for(let i=0;i<16;i++){c.rotate(tau/16);c.fillStyle='#14131d';c.fillRect(-5,-35,10,10);c.fillStyle='#3c3946';c.fillRect(-4,-33,8,4)}
 for(const [r,s] of [[27,'#302d39'],[23,'#100f1a'],[19,'#a7a5a8'],[16,'#4d4d5c']] as const)dot(c,0,0,r,s)
 for(let i=0;i<6;i++){c.rotate(PI/3);dot(c,0,12,3.6,'#151522');dot(c,0,7,1.4,'white')}
 dot(c,0,0,6,'#161525');dot(c,0,0,4,'#dcdbce');c.restore()}
function coin(c:C,x:number,y:number){c.save();c.translate(x,y);c.shadowColor='#ff9d00';c.shadowBlur=13;dot(c,0,0,20,'#ac5005');c.shadowBlur=0;dot(c,0,-1,19,'#ffbd07');dot(c,0,-2,17,'#fff682');dot(c,0,-1,14,'#ec8500');dot(c,0,1,13,'#ffb900');const pts=[];for(let i=0;i<10;i++){const r=i%2?5:11;pts.push(r*sin(i*PI/5),-r*cos(i*PI/5))}poly(c,'#fff996',...pts);c.restore()}
function terrain(c:C,l:number,r:number,b:number){
 const a=floor(l/5)*5
 function layer(offset:number,color:string,jitter=0){c.beginPath();c.moveTo(a,b);for(let x=a;x<r+6;x+=5)c.lineTo(x,hill(x)+offset+jitter*rand(x));c.lineTo(r+6,b);c.fillStyle=color;c.fill()}
 layer(0,'#442633');layer(30,'#64392f',14);layer(58,'#503034',15)
 for(let i=floor(l/20)-2;i<r/20+2;i++)for(let j=0;j<24;j++){
 const k=i*30+j,x=i*20+rand(k)*18,y=hill(x)+46+j*23+rand(k+77)*16,w=3+rand(k+87)**3*24,h=w*.64
 if(y>b)continue
 poly(c,rand(k+9)>.45?'#402632':'#5d3634',x-w,y,x-w*.55,y-h,x+w*.38,y-h*1.15,x+w,y-h*.42,x+w*.63,y+h*.4,x-w*.5,y+h*.57)
 }
 
 // Grass tufts along the upper edge
 for(let i=floor(l/12);i<r/12;i++){const x=i*12,y=hill(x)+3,h=4+rand(i)**4*18;poly(c,'#94bf34',x-7,y,x-10,y-h,x-2,y-5,x+1,y-h-4,x+3,y-4,x+11,y-h,x+6,y+3)}
 function strip(d:number,s:string,j:number){c.beginPath();for(let x=a;x<=r+5;x+=5)c.lineTo(x,hill(x));for(let x=a+Math.ceil((r-a)/5)*5;x>=a;x-=5)c.lineTo(x,hill(x)+d+rand(x)*j);c.fillStyle=s;c.fill()}
 strip(29,'#663127',11);strip(22,'#42652a',9);strip(15,'#80af25',8);strip(7,'#c7e947',5);strip(3,'#effb75',1)
}
function sign(c:C,x:number){c.save();c.translate(x,hill(x));c.fillStyle='#371f26';c.fillRect(-9,-135,18,138);c.fillStyle='#aa6238';c.fillRect(-5,-132,8,130);c.rotate(-.06);poly(c,'#391e20',-50,-125,33,-125,59,-98,33,-69,-50,-69);poly(c,'#c77635',-45,-120,31,-120,52,-98,31,-75,-45,-75);poly(c,'#ffb84b',-45,-120,30,-120,34,-115,-45,-115);poly(c,'#fff3c2',-26,-103,8,-103,8,-114,32,-97,8,-80,8,-92,-26,-92);dot(c,-37,-98,3,'#402027');c.restore()}
export type Stats={distance:number,speed:number,fuel:number,coins:number,end:string}
export const initial:Stats={distance:0,speed:0,fuel:100,coins:0,end:''}
export function game(canvas:HTMLCanvasElement,keys:Set<string>,report:(s:Stats)=>void,sound:(type:string)=>void){
 const c=canvas.getContext('2d')!;let x=0,y=-35,v=0,vy=0,angle=0,spin=0,ground=true,cam=0,running=false,paused=false,last=0,frame=0,time=0,reported=0
 const stats={...initial},taken=new Set<number>();let dust:{x:number,y:number,t:number}[]=[]
 function pickup(p:number,fuel:boolean,draw:boolean){if(taken.has(p))return;const py=hill(p)-85+4*sin(time*3+p)
 if(draw){if(!fuel)coin(c,p,py);else{c.save();c.translate(p,py);c.fillStyle='#281823';c.fillRect(-15,-30,27,14);c.fillStyle='#ee3421';c.fillRect(-21,-22,42,44);poly(c,'#fff7ca',1,-16,-11,3,-2,3,-6,17,11,-4,3,-4);c.restore()}}
 else if(abs(x-p)<98&&abs(y-33-py)<81){taken.add(p);if(fuel)stats.fuel=100;else stats.coins++;sound(fuel?'fuel':'coin')}}
 function items(l:number,r:number,draw:boolean){for(let i=max(0,floor(l/1070));i<=r/1070;i++){for(let j=0;j<5;j++)pickup(i*1070+204+j*76,false,draw);if(i%3===2)pickup(i*1070+830,true,draw)}}
 function step(dt:number){
 const gas=keys.has('gas'),brake=keys.has('brake');if(gas||brake)running=true;if(!running||stats.end)return
 stats.fuel=max(0,stats.fuel-dt*(gas?6:2));const drive=stats.fuel?(+gas-Number(brake)):0
 if(ground){v+=dt*(drive*(brake&&v>0?710:408)+550*sin(angle)-v*.32);v=Math.sign(v)*max(0,abs(v)-dt*60)}else{spin+=dt*(-drive*3.6-spin*.58);angle+=spin*dt}
 v=max(-220,min(810,v));x+=v*dt;if(x<0){x=0;v=0}
 vy+=dt*1120;y+=vy*dt
 const h1=hill(x-66),h2=hill(x+66),slope=atan2(h2-h1,132),base=(h1+h2)/2-35
 if(y>=base){if(!ground&&cos(angle-slope)<.32){stats.end='Wipeout!';sound('crash')}
 y=base;vy=v*(hill(x+67)+hill(x-65)-hill(x+65)-hill(x-67))/4;ground=true;angle=slope;spin=0
 if(abs(v)>60&&Math.random()<dt*24)dust.push({x:x-78,y:y+30,t:0})
 }else ground=false
 dust=dust.filter(d=>(d.t+=dt)<.6);cam+=(hill(x)-cam)*dt*3;items(x-110,x+110,false)
 stats.speed=Math.round(abs(v)*.078);stats.distance=floor(x/42);if(!stats.fuel&&abs(v)<10&&ground)stats.end='Out of fuel'
 }
 function loop(t:number){const delta=min(.05,(t-last)/1000);last=t;if(!paused&&!stats.end){time+=delta;for(let i=0;i<6;i++)step(delta/6);if(t-reported>45||stats.end){report({...stats});reported=t}}
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=min(2,devicePixelRatio),scale=min(h/690,max(w/1440,h/1140));if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
 c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height);const l=x-w*(w<h?.3:.255)/scale,r=l+w/scale,b=.35*h/scale+cam
 c.scale(dpr*scale,dpr*scale);c.translate(-l,h/scale-b);terrain(c,l,r,b+10);for(let p=865;p<r+80;p+=3210)if(p>l-80)sign(c,p);items(l-20,r+20,true)
 for(const d of dust)dot(c,d.x-50*d.t,d.y-45*d.t,7+d.t*21,`rgba(255,211,131,${.55-d.t*.9})`)
 c.save();c.translate(x,hill(x));c.rotate(angle);c.scale(1,.1);dot(c,0,0,109,'#22142655');c.restore()
 c.save();c.translate(x,y);c.rotate(angle);if(truck.naturalWidth)c.drawImage(truck,-120,-104+sin(time*10)*.8,240,120);wheel(c,-67,x/35);wheel(c,67,x/35);c.restore();frame=requestAnimationFrame(loop)}
 frame=requestAnimationFrame(loop);return {pause:(p:boolean)=>paused=p,stop:()=>cancelAnimationFrame(frame)}
}
