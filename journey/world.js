(()=>{
'use strict';
// art
const {drawHero,drawBoss,powers} = (() => {
// Art from Plouphy. The same drawing routines also run in the game.
const F = Math.floor, low=false;
function rand(seed,x,y=0){
 let n=Math.imul(x,1597334677)^Math.imul(y,3812015801)^seed;
 n=Math.imul(n^(n>>>16),2246822507);n=Math.imul(n^(n>>>13),3266489909);return ((n^(n>>>16))>>>0)/4294967296
}

const ink='#302034', cocoa='#663536',cream='#fff3c5',gold='#ffbd31',amber='#da6d24',teal='#41ded0',mint='#b8f475',green='#54a640',red='#ed4a39',ice='#a6e2ff',blue='#4476a2';
let c;
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function panelPixel(x,y,w,h,color,r=1){box(x+r,y,w-2*r,h,color);box(x,y+r,w,h-2*r,color)}
function sq(x,y,w,h,col,outline=ink){panelPixel(x-1,y-1,w+2,h+2,outline);box(x,y,w,h,col)}
function line(x,y,u,v,col,size=1){let n=Math.max(1,Math.abs(u-x),Math.abs(v-y));for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,size,size,col)}

function dotStar(x,y,col){box(x-2,y,5,1,col);box(x,y-2,1,5,col);box(x,y,1,1,'white')}

function wizardTail(t,run,jump){
 const flick=Math.round(2*Math.sin(t*4)+(jump?-2:0));
 const dots=[[-5,-4],[-8,-4],[-10,-5],[-12,-7],[-12,-10+flick],[-11,-12+flick],[-9,-13+flick]];
 for(const [x,y] of dots)panelPixel(x-1,y-1,5,5,ink);
 dots.forEach(([x,y],i)=>box(x,y,3,3,i===6?'#dac0ff':i===4?'#8f73cc':'#524278'));
 if(run&&Math.cos(t*7)>.32)dotStar(-14,-14+flick,gold)
}
function wizardFace(t,em){
 // Velvet cone with a bent tip, two ears poking through the brim and a tiny hanging star.
 const velvet='#6541b2',shade='#49347f',rim='#ab7dfa';
 const lift=Math.round(Math.sin(t*3));
 for(const [x,y,width] of [[-5,-24,11],[-4,-26,9],[-4,-28,7],[-6,-30,7],[-8,-31,6]]){
  box(x-1,y-1,width+2,4,ink);box(x,y,width,2,velvet);box(x,y,2,2,shade);box(x+width-2,y,2,2,rim)
 }
 box(-8,-30,1,4+lift,amber);dotStar(-8,-27+lift,gold);
 box(-4,-24,9,2,'#ff953a');box(-1,-24,3,2,cream);
 panelPixel(-11,-22,22,4,ink);box(-10,-21,20,2,shade);box(-8,-21,15,1,rim);
 for(const d of [-1,1]){
  for(let i=0;i<5;i++){
   const x=d<0?-7:8-i;
   box(x-1,-23+i,i+3,2,ink);
   box(x,-23+i,i+1,1,i>1?'#e993c0':'#66518b')
  }
  box(d<0?-9:6,-14,4,1,'#cdaff3');box(d<0?-8:6,-12,3,1,'#cdaff3')
 }
 box(-4,-12,9,2,'#f4dcff');box(-2,-13,6,1,'#f4dcff');box(0,-13,2,1,'#d85e89');
 if(t%4<=3.84&&em!==6&&em!==4)for(const u of [-3,3]){
  box(u,-16,2,3,'#52f6d0');box(u,-16,1,1,'#fff');box(u,-14,1,1,'#237f90')
 }
 box(-3,-9,7,2,shade);dotStar(0,-7,gold)
}

const coats=['#179b9a','#79b431','#d26081','#4055a1','#67812f','#9438a7','#6543b8'];
function hero(skin,x,y,face,t,run=0,armor='',em=-1,block=false,jump=false,sit=0){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(face,1);
 const coat=armor==='plate'?blue:armor?'#ba6428':coats[skin],fur=['#ef7023','#834327','#f4d9c1','#55343b','#91c740','#9b83de','#413559'][skin],lit=['#ffac45','#b85f32','#fff9e2','#9c633b','#d9f265','#d4b0ff','#957bc0'][skin],human=skin===1||skin===3;
 const wave=em===0,wiggle=em===4,bounce=em===1||em===3,rest=em===6;
 const step=jump?2:run?Math.round(Math.sin(t*13)*1.6):bounce?1:0;
 const bob=wiggle?Math.round(2*Math.sin(t*17)):bounce?-Math.round(2*Math.abs(Math.sin(t*8))):rest?2:Math.abs(step)>1?-1:Math.round(Math.sin(t*3)*.54);
 if(sit)c.translate(-Math.round(sit),-Math.round(5*sit));
 if(skin===6)wizardTail(t,run,jump);
 if(skin===0||skin===2||skin===4){
  const h=F(Math.sin(t*6)*1.5);
  panelPixel(-11,-9+h,9,8,ink,2);panelPixel(-10,-8+h,7,6,fur,1);box(-10,-8+h,3,3,cream);box(-8,-5+h,4,2,amber)
 }
 if(sit){
  for(let j of [1,-1]){
   const knee=Math.round(6*sit)+j*2,heel=F(sit*(3+Math.sin(t*4+j)));
   sq(0,-4,knee+3,4,j===1?cocoa:coat);
   sq(knee,-3,3,5+heel,cocoa);sq(knee,heel,5,3,j===1?'#c37744':'#eaa155');box(knee+1,heel,3,1,cream)
  }
 }else for(let j of [-1,1]){const xx=j*(2+step)-1;panelPixel(xx-1,-5,5,5,ink);box(xx,-4,3,2,cocoa);box(xx,-2,3,1,'#e39a50')}
 c.translate(0,bob);
 panelPixel(-5,-10,10,8,ink);box(-4,-9,8,6,coat);box(-3,-8,2,4,'#ffffff40');box(-4,-5,8,1,cocoa);box(-1,-5,2,1,gold);
 if(armor){box(-3,-7,6,1,cream);box(-2,-6,3,1,'#ffdc5e')}
 sq(-6,-8,2,4,fur);if(wave||bounce)sq(5,-11+F(Math.sin(t*11)),2,4,lit);else sq(4,-8+F(step*.5),2,3,lit);
 const scarf=skin===6?'#3cccc7':skin===0?teal:skin===1?gold:'#ff6352';
 box(-5,-10,10,2,scarf);box(-8,-10,4,2,scarf);box(-10,-10+Math.round(Math.sin(t*6)),3,2,scarf);
 if(!human&&skin!==6){
  for(let j of [-1,1]){
   let u=j<0?-7:3, h=skin===2?8:5;
   panelPixel(u,-19-h,5,h+5,ink);box(u+1,-18-h,3,h+2,fur);box(u+2,-17-h,2,h-1,skin===4?green:'#ffac91');
   if(skin===0)box(u+1,-18-h,3,1,cocoa)
  }
 }
 panelPixel(-7,-20,14,11,ink,2);panelPixel(-6,-19,12,9,fur,1);box(-5,-19,10,1,lit);
 if(human){panelPixel(-4,-17,10,7,skin===3?'#cd8256':'#ffc28a');box(-4,-18,3,3,fur);box(-1,-18,4,2,fur);box(2,-17,2,2,fur);box(-6,-17,3,5,fur);if(skin===1){panelPixel(-7,-22,12,4,ink);box(-6,-21,10,2,coat);box(-6,-19,13,1,mint);box(-4,-23,4,2,green)}else{box(-4,-20,4,2,fur);box(1,-21,3,3,fur);box(-6,-18,13,1,red)}}
 else {panelPixel(-5,-14,11,4,cream);box(-2,-15,6,2,lit);box(0,-13,2,1,ink)}
 if(skin===4||skin===5){box(-1,-22,2,3,ink);panelPixel(-4,-24,4,3,green);panelPixel(0,-25,5,4,mint)}
 for(const u of [-3,3]){
  if(t%4>3.84||em===6||wiggle)box(u,-14,2,1,ink);
  else{box(u,-16,2,3,ink);box(u,-16,1,1,cream)}
  if(em===2)box(u,-13,1,3,ice)
 }
 box(-5,-13,2,1,'#ff9772');box(5,-13,1,1,'#ff9772');
 if(skin===6)wizardFace(t,em);
 if(block){panelPixel(3,-11,7,10,ink);box(4,-10,5,7,blue);box(6,-9,1,7,gold);box(4,-8,5,1,gold)}
 c.restore()
}

function guardianArt(m,x,y,t){
 const phase=m.hp<m.max*.5,mode=m.kind,ang=t*(phase?2.25:1.25),pulse=Math.sin(ang*2);
 const glint=phase?'#ffe794':mode==='leviathan'?'#76fff0':mode==='antler'?'#ceff74':'#ff9442';
 const col=mode==='leviathan'?'#4d9bff':mode==='antler'?'#abef50':'#ff7139';
 const disc=(x,y,r,color)=>{for(let j=-r;j<=r;j++){const h=F(Math.sqrt(r*r-j*j));box(x-h,y+j,2*h+1,1,color)}};
 const bone=(x1,y1,x2,y2,color,n=2)=>{line(x1-1,y1-1,x2-1,y2-1,ink,n+2);line(x1,y1,x2,y2,color,n)};
 c.save();c.translate(Math.round(x),Math.round(y-18));c.scale(m.face,1);
 if(!low){
  const a=c.createRadialGradient(0,-4,1,0,-4,43);a.addColorStop(0,col+'b0');a.addColorStop(1,col+'00');c.fillStyle=a;c.fillRect(-44,-48,88,88);
  for(let i=0;i<16;i++){let r=29+rand(i,2)*15;box(Math.sin(ang*.4+i*2.4)*r,14-((i*7+t*18)%60),1+i%2,2,glint)}
 }
 if(mode==='vesper'){
  const enraged=m.hp<m.max*.33,hot=enraged?'#ff6352':phase?'#ff96f5':'#80fff4',violet=enraged?'#9c375c':'#6d4ab7';
  const drift=Math.round(2*Math.sin(t*3));
  c.translate(0,drift);
  for(let d of [-1,1]){
   for(let i=0;i<6;i++){
    const len=41-i*4,lift=Math.sin(t*3+i*.25)*6;
    bone(10*d,-10+i*2,len*d,-31+i*7+lift,violet,5);
    bone(len*d,-31+i*7+lift,(len+6)*d,-39+i*7+lift,'#2e254e',4);
    line((len+5)*d,-37+i*7+lift,len*d,-31+i*7+lift,i%2?hot:'#c4a5ff',2)
   }
   for(let j=0;j<6;j++){
    const a=t*2+j*.55;
    disc((15+Math.sin(a)*6)*d,j*4-4,5-j%3,ink);disc((15+Math.sin(a)*6)*d,j*4-4,4-j%3,violet)
   }
   bone(9*d,-16,17*d,-33,cream,4);bone(17*d,-33,15*d,-41,gold,3);
   bone(9*d,-20,22*d,-28,amber,2)
  }
  disc(0,-6,19,ink);disc(0,-6,17,violet);disc(0,-6,14,'#1c1337');
  for(let j=0;j<11;j++){
   let a=t*1.4+j*Math.PI*2/11;
   disc(Math.cos(a)*15,Math.sin(a)*15-6,1.5,j%2?gold:hot)
  }
  for(let j=-6;j<=6;j++){const v=12-Math.abs(j)*1.6;box(-v,j-7,v*2,1,hot)}
  disc(2*pulse,-7,5,'#4b2363');box(2*pulse-1,-12,3,10,ink);dotStar(-1+2*pulse,-9,cream);
  for(let j=0;j<3;j++)sq(-3,-24-j*5,6-j*2,4,gold);
  dotStar(0,-38,hot);
  for(let j=0;j<6;j++){
   const a=t*1.45+j*1.047,px=Math.sin(a)*43,py=Math.cos(a)*14-7;
   disc(px,py,3,ink);disc(px,py,2,hot)
  }
  c.restore();return
 }

}
const powers=[["Ember Rush","اندفاع الجمر","Dash through enemies and scorch them.","اندفع وأحرق الأعداء في مسارك.",10,"#ff9050"],["Orchard Song","نشيد البستان","Heal yourself and nearby allies.","عالج نفسك وحلفاءك القريبين.",19,"#a5eb70"],["Snow Globe","كرة الثلج","Freeze nearby enemies. Bosses resist part of the freeze.","جمّد الأعداء القريبين. يقاوم الزعماء بعض التجميد.",15,"#a6efff"],["Sun Guard","درع الشمس","Reflect contact damage and absorb hits.","اعكس ضرر التلامس وامتص الضربات.",18,"#ffca50"],["Bramble Ring","طوق العليق","Root enemies in a patch of thorns that deals damage over time.","ثبّت الأعداء في دائرة أشواك تضرهم مع الوقت.",16,"#86db68"],["Gravity Well","بئر الجاذبية","Pull foes together, then burst in a shockwave.","اجذب الأعداء معاً ثم أصبهم بموجة صادمة.",14,"#db8afa"],["Star Volley","وابل النجوم","Fire homing stars at enemies in range.","أطلق نجوماً تلاحق الأعداء في المدى.",12,"#80faf3"]];
function drawHero(ctx,id,x,y,t,wave=false){c=ctx;hero(id,x,y,1,t,0,"",wave?0:-1)}
function drawBoss(ctx,t){c=ctx; guardianArt({kind:"vesper",hp:90,max:100,face:1},56,66,t)}
return {drawHero,drawBoss,powers};
})();
// effects
const {landscape,carve,stand} = (() => {
// Tiny physics effects live above the landscape. Coordinates are in the artwork's space.
const {round:R,floor:F,sin,cos,min,max,PI}=Math;
const rnd=k=>{let a=sin(182.33*k+298.9)*2271.82;return a-F(a)};
function box(c,x,y,w,h,fill){
 c.fillStyle=fill;c.fillRect(R(x),R(y),R(w),R(h))
}
function star(c,x,y,l,col){
 box(c,x-l,y,2*l+1,1,col);box(c,x,y-l,1,2*l+1,col);box(c,x,y,1,1,'#fffbed')
}
function glow(c,x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
 box(c,x-r,y-r,r*2,r*2,g)
}
function landscape(layer,id){
 const cvs=layer.querySelector('.dust'),c=cvs.getContext('2d'),image=layer.querySelector('.backdrop');
 let width,height,iw,ih,left,top,tall;
 function resize(){
  const w=cvs.clientWidth,h=cvs.clientHeight;
  const pixel=max(1.7,w/670,h/470);
  width=cvs.width=R(w/pixel);height=cvs.height=R(h/pixel);
  const frame=image.getBoundingClientRect(),scene=cvs.getBoundingClientRect();
  tall=id===0&&matchMedia('(max-aspect-ratio:4/5)').matches;
  const fit=getComputedStyle(image).objectFit==='cover';
  const ratio=tall?.563:1.777;
  const pw=width*frame.width/scene.width,ph=height*frame.height/scene.height;
  iw=fit?max(pw,ph*ratio):pw;ih=fit?iw/ratio:ph;
  const [ax,ay]=getComputedStyle(image).objectPosition.split(' ').map(s=>parseFloat(s)/100);
  left=(frame.left-scene.left)/pixel+(pw-iw)*ax;top=(frame.top-scene.top)/pixel+(ph-ih)*ay;
 }
 const X=x=>left+iw*x,Y=y=>top+ih*y;
 function waterfall(x,y,w,h,t){
  c.globalAlpha=.36;
  for(let i=0;i<26;i++){
   const s=(t*(.78+rnd(i)*.7)+rnd(i+80))%1;
   const px=X(x+w*rnd(i+32)),py=Y(y+s*h);
   box(c,px,py,1,1+F(rnd(i+23)*3),'#eeffff')
  }
  c.globalAlpha=1;
 }
 function surface(t){
  let x=X(tall?.289:.294),y=Y(tall?.903:.765);
  glow(c,x,y,15+3*sin(t*7),'#ffc54978');
  for(let i=0;i<17;i++){
   const a=(rnd(i+483)+t*(.28+.45*rnd(i+23)))%1;
   c.globalAlpha=1-a;
   box(c,x+sin(t*3+i)*a*6+(rnd(i*22)-.5)*8,y-a*29,1,1+i%2,i%3?'#fff693':'#ffad2a')
  }
  c.globalAlpha=1;
  glow(c,X(tall?.094:.128),Y(tall?.684:.435),11+sin(t*4)*2,'#ffe27655');
  if(tall)waterfall(.786,.834,.027,.055,t);
  else waterfall(.789,.554,.033,.122,t);
  for(let i=0;i<12;i++){
   const a=(t*(.043+rnd(i+19)*.042)+rnd(i))%1;
   let x=width*(rnd(i+70)*.46+a*.36-.12)+19*sin(i+t*.89), y=(a-.06)*height*1.12+sin(t*2.5+i*4)*5;
   c.globalAlpha=.88*sin(a*PI);box(c,x,y,2+i%2,1,i%2?'#aff33d':'#70b523');box(c,x+1,y+Math.sign(sin(t*5+i)),1,1,'#ebfc67')
  }
  c.globalAlpha=1;
 }
 function cave(t){
  glow(c,X(.255),Y(.318),16+2*sin(t*6),'#ffd78563');
  glow(c,X(.253),Y(.55),12+sin(t*5),'#ffc35761');
  waterfall(.835,.477,.017,.26,t);
  for(const [x,y,i] of [[.07,.08,0],[.09,.696,3],[.156,.76,1],[.95,.045,2],[.87,.341,5],[.784,.722,4],[.345,.132,6]]){
   const a=sin(t*1.7+i*2.2);
   if(a>.55)star(c,X(x),Y(y),R((a-.55)*7),'#bdfeff')
  }
  for(let i=0;i<30;i++){
   const x=X(.2+rnd(i+38)*.64),y=Y(.78+rnd(i*19)*.139);
   c.globalAlpha=max(0,sin(i*31+t*2))*.7;
   box(c,x+sin(t*1.5+i)*5,y,rnd(i*37)*7+1,1,'#aafffa')
  }
  c.globalAlpha=1;
 }
 function fire(t){
  for(const [x,y,k] of [[.218,.828,1],[.246,.777,2],[.345,.855,3],[.471,.876,4],[.626,.846,5],[.714,.824,6],[.769,.813,7]]){
   const px=X(x),py=Y(y),height=ih*.078;
   glow(c,px,py,17+sin(t*5+k)*4,'#ff9e2470');
   for(let i=0;i<6;i++){
    const u=((t*.67+rnd(k+75))%1)*2.6-.1*i;
    if(u<0||u>1)continue;
    const dx=(rnd(99*k+i)-.5)*height*1.25,dy=height*(.2+rnd(i*89+k)*.84);
    const b=py-4*u*(1-u)*dy, a=px+dx*u;
    box(c,a-1,b,3,3,'#ff541f');box(c,a,b,1,2,'#ffe25c');
    if(i===0||i===2)box(c,a-1,b+3-6*u,1,1,'#ffbb33')
   }
  }
 }
 function draw(t){
  c.clearRect(0,0,width,height);
  if(id===0)surface(t);else if(id===1)cave(t);else fire(t);
  const count=id===2?88:42;
  for(let i=0;i<count;i++){
   let rise=(rnd(i+2)+t*(.025+rnd(i)*.055)*(id===2?2:1))%1;
   const x=rnd(i+53)*width+sin(i+t*.62)*13,y=height*(1-rise*(id===0?.68:1.1));
   c.globalAlpha=Math.max(0,Math.min(1,1.1*sin(rise*PI)))*(.58+.4*sin(i+2.9*t));
   const col=id===0?'#fff2a1':id===1?i%3?'#71f9ff':'#ffc457':i%3?'#ffab41':'#fff790';
   if(!(i%11))star(c,x,y,1,col);else box(c,x,y,1+i%2,1+(id===2?i%3:0),col)
  }
  c.globalAlpha=1;
 }
 return {resize,draw};
}
// The cutaways use interlocking stone blocks with ore, roots and a wooden ladder.
function carve(canvas,deep){
 const c=canvas.getContext('2d'),w=canvas.width=F(canvas.clientWidth/3),h=canvas.height=F(canvas.clientHeight/3);
 const tone=deep?['#0c0719','#1b112a','#2b1730','#432033','#8f3432','#ff792b']:['#0c091b','#1b142c','#2d2039','#422e43','#504461','#89cceb'];
 for(let i=0;i<w;i+=4){
  const y=F(5+3*sin(i*.14)+rnd(i+4)*3),bot=F(h-7+4*sin(i*.21)+rnd(i+6)*3);
  box(c,i,y,4,bot-y,tone[0]);
  box(c,i,y,4,4,tone[2]);box(c,i,y,4,1,tone[3]);
  box(c,i,bot-5,4,5,tone[1]);box(c,i,bot-5,4,1,tone[2]);
  if(rnd(i+97)>.86){box(c,i,bot,2,4,tone[1]);box(c,i,bot+3,1,3,tone[1])}
 }
 for(let y=10;y<h-11;y+=7)for(let x=-7;x<w;x+=9){
   const xx=x+F(4*rnd(y+x)),yy=y+F(4*rnd(x*y));const k=rnd(x*22+y);
   let r=F(k*3.65),l=F(4+rnd(y*16+x)*6);
   box(c,xx,yy,l,5,tone[r]);box(c,xx+1,yy-1,l-2,1,tone[r]);
   box(c,xx+1,yy-1,l-3,1,tone[Math.min(3,r+1)]);
   box(c,xx,yy+4,l,2,tone[Math.max(0,r-1)]);
   if(k>.96){box(c,xx+1,yy+1,2,2,tone[4]);box(c,xx+4,yy+2,1,1,tone[5]);box(c,xx+1,yy,1,1,tone[5])}
 }
 const x=F(w/2)-6;
 box(c,x-3,0,19,h,'#0f091bcf');
 for(const xx of [x,x+10]){
  box(c,xx-1,0,5,h,'#281527');box(c,xx,0,3,h,'#904633');box(c,xx,0,1,h,'#d27743')
 }
 for(let j=0;j<h;j+=6){box(c,x-1,j,15,3,'#34172a');box(c,x,j,13,2,'#af5f32');box(c,x,j,13,1,'#edb060');box(c,x+1,j,1,1,'#ffdc81');box(c,x+11,j,1,1,'#ffdc81')}
}
function stand(c,t,col){
 glow(c,38,26,26,col+'42');
 const stone=['#100e26','#1a1d40','#343665','#52558d','#638bb2'];
 for(let i=0;i<14;i++){
  let x=10+i*4,start=40+F(Math.abs(i-6)*.13),h=3+F(rnd(i+63)*6)+(i>2&&i<11?3:0);
  box(c,x,start,4,h,stone[0]);box(c,x,start,4,h-2,stone[1+i%2]);
  box(c,x,start,3,h-4,stone[2+i%2]);box(c,x,start+1,2,2,stone[4]);
  box(c,x,start-1,4,1,'#92eae2');box(c,x,start,4,1,'#3691a4')
 }
 for(let [x,h] of [[11,5],[14,9],[18,4],[57,5],[60,8],[63,4]]){
  box(c,x,40-h,3,h,'#4074be');box(c,x,41-h,1,h-1,'#385597');box(c,x+1,39-h,1,h,'#42ecfe');box(c,x+2,40-h,1,2,'#b7f8ff')
 }
 for(let i=0;i<9;i++){
  const u=(t*.38+i*.19)%1;
  c.globalAlpha=sin(u*PI);
  star(c,38+sin(i*11+t)*4+(i%2?1:-1)*(11+rnd(i)*14),38-u*27,i%3?0:1,col)
 }
 c.globalAlpha=1;
}


return {landscape,carve,stand};
})();

// Landing page
const q = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const motion=q('#motion'),audio=q('#audio'),guide=q('#manual'),nav=all('.roster button');
const names=['Pip','Fern','Kiko','Sol','Moss','Nova','Wizard Cat'];
const namesAr=['بيب','فيرن','كيكو','سول','موس','نوفا','القط الساحر'];
const desc=[
 ['Dash through a crowd of enemies and leave them burning in your wake.','اندفع عبر صفوف الأعداء وأشعل النار في كل من يعترض طريقك.'],
 ['A good friend to have on a long expedition. Fern heals nearby allies as well as herself.','فيرن رفيقة مثالية للرحلات الطويلة. تعالج نفسها وحلفاءها القريبين.'],
 ['Freeze nearby enemies in their tracks. Even bosses slow down in Kiko’s frost.','جمّد الأعداء القريبين في أماكنهم. حتى الزعماء يتباطؤون أمام جليد كيكو.'],
 ['Stand between your friends and danger. Absorb hits and reflect damage on contact.','احمِ أصدقاءك من الخطر. امتصّ الضربات واعكس الضرر على من يلمسك.'],
 ['Trap your enemies in a ring of thorns that keeps dealing damage while you move away.','حاصر الأعداء في حلقة من الأشواك تواصل إلحاق الضرر بهم أثناء ابتعادك.'],
 ['Pull a group of enemies into one spot, then hit them all with a shockwave.','اجذب مجموعة من الأعداء إلى مكان واحد، ثم أصبهم جميعاً بموجة صادمة.'],
 ['Send a volley of tiny stars after nearby enemies. They’ll do the aiming for you.','أطلق وابلاً من النجوم الصغيرة التي تلاحق الأعداء القريبين وتصيبهم تلقائياً.']
];
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('plouphy1:'+k))??d}catch{return d}};
function write(k,v){try{localStorage.setItem('plouphy1:'+k,JSON.stringify(v))}catch{}}
let ar=!!read('ar',false), paused=read('tourStill',matchMedia('(prefers-reduced-motion: reduce)').matches);
let current=0,clock=.58,greet=-2,sounding=false,scene=-1;
const tr=(a,b)=>ar?b:a;
const layers=all('.layer'), fx=layers.map((l,i)=>landscape(l,i));
const hero=q('#hero').getContext('2d'),boss=q('#boss').getContext('2d');
const figures=nav.map(n=>n.firstElementChild.getContext('2d'));
const sound=new Audio();
sound.loop=true;sound.volume=.39;
const tracks=['./game/music/village.mp3','./game/music/mine.mp3','./game/vesper.mp3'];
function updateTools(){
 document.documentElement.classList.toggle('paused',paused);
 motion.setAttribute('aria-pressed',String(paused));
 motion.title=paused?tr('Resume animations','تشغيل الحركة'):tr('Pause animations','إيقاف الحركة');
 motion.setAttribute('aria-label',motion.title);
 audio.setAttribute('aria-pressed',String(sounding));
 audio.title=sounding?tr('Mute sound','كتم الصوت'):tr('Enable sound','تشغيل الصوت');
 audio.setAttribute('aria-label',audio.title);
 audio.firstElementChild.src='./journey/'+(sounding?'sound':'mute')+'.png';
}
let trackId=-1;
function playTrack(){
 if(!sounding||document.hidden){sound.pause();return}
 const index=Math.max(scene,0);
 if(trackId!==index){sound.src=tracks[index];trackId=index}
 sound.play().catch(err=>{if(err.name==='AbortError')return;sounding=false;updateTools()});
}
function select(i,animate=true){
 current=i;
 const name=ar?namesAr[i]:names[i], talent=powers[i];
 for(const [j,button] of nav.entries())button.setAttribute('aria-pressed',String(i===j));
 q('#hero-name').textContent=name;
 q('#skill').textContent=talent[ar?1:0];
 q('#hero-text').textContent=desc[i][ar?1:0];
 q('#bio').style.setProperty('--power',talent[5]);
 q('#select-hero').href='./game/index.html?hero='+i;
 q('#select-hero span').textContent=tr('Play as ','العب بشخصية ')+name;
 if(animate&&!paused){
  greet=clock;
  for(const n of [q('#bio'),q('#hero')]){
   n.classList.remove('arrive');void n.offsetWidth;n.classList.add('arrive')
  }
 }
 drawParty();
}
function translate(){
 const root=document.documentElement;
 root.dir=ar?'rtl':'ltr';root.lang=ar?'ar':'en';
 q('#language').lang=ar?'en':'ar';
 q('#language span').textContent=tr('عربي','EN');
 q('#close').setAttribute('aria-label',tr('Close','إغلاق'));
 q('.roster').setAttribute('aria-label',tr('Choose a hero','اختر بطلك'));
 for(const n of all('[data-ar]')){
   if(!n.dataset.en)n.dataset.en=n.textContent;
   n.textContent=ar?n.dataset.ar:n.dataset.en;
 }
 nav.forEach((n,i)=>{n.title=ar?namesAr[i]:names[i];n.setAttribute('aria-label',n.title)});
 updateTools();select(current,false);updateDownload();
}
nav.forEach((n,i)=>{
 n.addEventListener('click',()=>select(i));
 n.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();
   let j=e.key==='Home'?0:e.key==='End'?6:(i+(e.key==='ArrowLeft'?6:1))%7;
   nav[j].focus({preventScroll:true});select(j);
 });
});
q('#guide').onclick=()=>{guide.showModal();guide.scrollTop=0};
q('#close').onclick=()=>guide.close();
guide.addEventListener('click',e=>{let r=guide.getBoundingClientRect();if(e.target===guide&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))guide.close()});
audio.onclick=()=>{sounding=!sounding;updateTools();playTrack()};
motion.onclick=()=>{paused=!paused;write('tourStill',paused);updateTools();requestFrame(true)};
q('#language').onclick=()=>{ar=!ar;write('ar',ar);translate()};
function drawParty(){
 hero.clearRect(0,0,76,59);
 stand(hero,clock,powers[current][5]);
 drawHero(hero,current,38,39,clock,clock-greet<.68);
 figures.forEach((ctx,i)=>{ctx.clearRect(0,0,32,38);drawHero(ctx,i,16,34,clock*.86+i*.71)});
}
const visible=[true,false,false];
let frame=0,last=0,force=false;
function requestFrame(redraw=false){
 force=force||redraw;
 if(!frame&&!document.hidden)frame=requestAnimationFrame(tick);
}
function tick(stamp){
 frame=0;
 if(!paused&&!document.hidden)requestFrame();
 if(!force&&(paused||stamp-last<40))return;
 force=false;if(!paused)clock+=Math.min((stamp-last)*.001,.1);last=stamp;
 fx.forEach((f,i)=>{if(visible[i])f.draw(clock)});
 if(visible[1])drawParty();
 if(visible[2]){boss.clearRect(0,0,116,78);drawBoss(boss,clock)}
}
function resize(){
 fx.forEach(f=>f.resize());
 all('.seam canvas').forEach((n,i)=>carve(n,i));
 requestFrame(true);
}
const observe=new IntersectionObserver(entries=>{
 for(const e of entries)visible[layers.indexOf(e.target)]=e.isIntersecting;
 requestFrame(true)
},{rootMargin:'80px'});
layers.forEach(n=>observe.observe(n));
function locate(){
 const y=innerHeight*.5;
 const next=layers[2].getBoundingClientRect().top<y?2:layers[1].getBoundingClientRect().top<y?1:0;
 if(next!==scene){scene=next;playTrack()}
}
let locating=false;
addEventListener('scroll',()=>{if(!locating){locating=true;requestAnimationFrame(()=>{locating=false;locate()})}},{passive:true});
let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{resize();locate()},90)});
document.addEventListener('visibilitychange',()=>{playTrack();requestFrame(true)});
window.addEventListener('pagehide',()=>sound.pause());
window.addEventListener('pageshow',()=>{playTrack();requestFrame(true)});

// On GitHub Pages the homepage already turned both buttons into release links.
// In a local preview, keep an explicit route to the existing public site.
function updateDownload(){
 for (const button of all('button.menu.apk')){
  const result=button.parentNode.querySelector('.result');
  result.replaceChildren();
  button.onclick=()=>{
   const link=document.createElement('a');
   link.href='https://plouphy.tuftedocean64.chatgpt.site/explore';
   link.textContent=tr('Get the APK on the live website','حمّل ملف APK من الموقع المباشر');
   result.replaceChildren(link);
  };
 }
}
translate();resize();locate();


})();
