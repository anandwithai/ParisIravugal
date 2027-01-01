// World coordinates use an 800-unit high stage. The camera pans on phones.
const $=q=>document.querySelector(q), canvas=$('canvas'), c=canvas.getContext('2d')
let scale,cam,view,seed
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function dot(x,y,r,f,h=r){c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()}
function line(x,y,X,Y,f,w=1){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function poly(f,...p){c.fillStyle=f;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()}
function grad(a,b,...colors){let g=c.createLinearGradient(0,a,0,b);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function glow(x,y,r,col='#ffae48aa'){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ff804000');dot(x,y,r,g)}
const ink='#211934',gold='#ffce79'
function tower(x,y,s){
 c.save();c.translate(x,y);c.scale(s,s)
 for(let side of [-1,1]){
 c.save();c.scale(side,1)
 const beam=t=>4+Math.pow(t/270,3)*91+t*.042
 for(let i=0;i<270;i+=9){
 let a=beam(i),b=beam(i+9),w=3+i*.09
 for(let d of [0,w])line(a-d,i,b-d,i+9,ink,4)
 line(a,i,b-w,i+9,'#683448',3);line(a-w,i,b,i+9,ink,2)
 dot(a,i,1.6,gold);dot(a-w,i,1.2,gold)
 }
 c.restore()}
 for(let i of [0,142,206]){let w=i===0?9:i===142?33:63;rect(-w,i,w*2,10,ink);rect(-w,i,w*2,2,gold);for(let j=-w;j<w;j+=6)dot(j,i+6,1.2,gold)}
 rect(-2,-26,4,30,ink);dot(0,-26,3,'white');glow(0,-26,26)
 c.beginPath();c.arc(0,283,69,Math.PI,2*Math.PI);c.strokeStyle=ink;c.lineWidth=9;c.stroke();c.restore()
}
function lamp(x,y,s){
 c.save();c.translate(x,y);c.scale(s,s)
 rect(-4,-189,8,189,ink);rect(-9,-51,18,51,ink);rect(-15,-8,30,8,ink)
 for(let i of [-178,-62,-47,-12])rect(-10,i,20,4,'#92555a')
 poly(ink,-14,-186,-23,-239,23,-239,14,-186)
 poly('#fff3af',-11,-192,-18,-234,18,-234,11,-192)
 rect(-2,-235,4,46,ink);poly(ink,-28,-239,0,-262,28,-239);dot(0,-262,4,ink)
 glow(0,-212,90);glow(0,-210,41,'#fff9b5cc');c.restore()
}
function bush(x,y,r){
 for(let i=0;i<66;i++){let a=rand()*6.28,d=rand()*r;dot(x+Math.sin(a)*d,y+Math.cos(a)*d,4+rand()*r*.34,['#1e203b','#302846','#433452','#573853'][i%4])}
 for(let i=0;i<35;i++)dot(x+(rand()-.5)*r*1.6,y-rand()*r,rand()*3,'#e98a6f99',1.7)
}
function building(x,sign,color){
 c.save();c.translate(x?x+290:0,0);if(x)c.scale(-1,1)
 rect(-650,-10,940,505,grad(0,480,'#423253','#ad6060'))
 for(let y=5;y<310;y+=19)rect(-650,y,940,2,'#30143244')
 for(let y of [12,154]) {
 for(let i=0;i<10;i++){
 let X=189-i*110
 rect(X-6,y-7,74,118,'#392442');rect(X,y,62,104,grad(y,y+100,rand()>.4?'#e07650':'#59385a',gold))
 for(let j=0;j<3;j++)rect(X+j*29,y,5,105,ink)
 rect(X,y+30,62,5,ink);rect(X-12,y+104,87,6,ink)
 for(let j=-10;j<80;j+=8)rect(X+j,y+69,3,36,ink)
 rect(X-13,y+68,89,4,ink)
 if(rand()>.42){bush(X+17,y+92,19);for(let j=0;j<14;j++)dot(X+rand()*44,y+rand()*13+75,3,'#fa6373')}
 }
 rect(-650,y+123,950,12,ink);rect(-650,y+123,950,3,'#cf8974')
 }
 rect(-650,284,949,211,ink);rect(-650,291,948,38,color)
 c.font='bold 22px Georgia';c.textAlign='center';c.fillStyle='#ffe9ad';c.save();if(x)c.scale(-1,1);c.fillText(sign,x?-148:148,318);c.restore()
 for(let i=-9;i<4;i++){
 let X=12+i*70;rect(X,364,61,120,grad(364,484,'#ffaf58','#ffe39a','#b75248'))
 rect(X+28,364,5,118,'#542643');rect(X,402,61,5,ink)
 for(let j=0;j<10;j++)rect(X+rand()*52,468,5,-rand()*25,'#73374a')
 line(X+13,364,X+13,388,ink,2);dot(X+13,388,6,'#fff5aa');glow(X+13,389,32)
 }
 for(let i=-36;i<15;i++){let X=i*21,f=i%2?color:'#ffcf97';poly(f,X,328,X+21,328,X+27,360,X+6,360);dot(X+16.5,360,10.6,f,11)}
 rect(-650,480,945,15,ink)
 for(let i=-2;i<=1;i++){let X=86+i*109;for(let j of [-39,38]){rect(X+j-10,461,21,31,'#812f46');rect(X+j-13,490,27,5,ink);for(let k of [-9,8])rect(X+j+k,494,3,23,ink)}
 rect(X-3,473,6,44,ink);rect(X-17,514,34,4,ink);dot(X,471,38,'#ffb77d',6);dot(X,464,5,'#fff5aa');glow(X,464,25)}
 c.restore()
}
function paint(){
 seed=432+g.loc;scale=innerHeight/800;view=innerWidth/scale;cam=Math.min(0,(1200-view)/2)
 let d=Math.min(2,devicePixelRatio)
 canvas.style.width=Math.max(innerWidth,1200*scale)+"px";canvas.width=Math.max(innerWidth,1200*scale)*d;canvas.height=innerHeight*d;c.setTransform(scale*d,0,0,scale*d,-cam*scale*d,0)
 view=Math.max(view,1200)
 let day=g.hour<17,night=g.hour>=21
 rect(cam,0,view,460,grad(0,448,...(day?['#477ab5','#93d9e8','#ffefc7']:night?['#101436','#34316d','#ae588a']:['#26234c','#694995','#ed8096','#ffce8b'])))
 for(let i=0;i<135;i++){let x=rand()*1200,y=rand()*350;dot(x,y,rand()*1.6,'#fff6d9aa');if(i%12===0){line(x-4,y,x+4,y,'#fff9da');line(x,y-4,x,y+4,'#fff9da')}}
 glow(742,151,93);dot(742,151,26,'#fff3be')
 for(let i=0;i<27;i++){let x=rand()*1200,y=195+rand()*175;dot(x,y,rand()*114,'#ffbdac30',rand()*8)}
 for(let j=0;j<2;j++)for(let x=0;x<1200;x+=44){let y=365+rand()*48+j*31,f=j?'#4b3359':'#895377';rect(x,y,45,100,f);poly(f,x-3,y,x+8,y-19,x+36,y-19,x+47,y);rect(x+7,y-30,6,20,f);for(let k=0;k<4;k++)for(let l=0;l<4;l++)rect(x+5+k*10,y+6+l*14,4,7,rand()>.5?gold:ink)}
 if(g.loc===0)tower(600,157,1.07)
 if(g.loc===1){for(let x of [530,670]){rect(x-22,281,44,166,ink);poly(ink,x-28,285,x,209,x+28,285);rect(x-2,189,4,30,ink)}dot(600,363,73,'#f6bda4');rect(526,364,148,80,'#dc9088');dot(600,378,27,ink);dot(600,378,18,gold)}
 if(g.loc===2){poly('#8acadb99',449,448,600,275,751,448);for(let i=0;i<=12;i++)for(let s of [-1,1])line(600+i*s*12.5,275+i*14.4,450+i*25,448,gold,2)}
 if(g.loc===3){tower(749,262,.56);rect(300,423,600,40,'#695483');for(let i=0;i<190;i++)rect(rand()*600+300,rand()*35+425,rand()*24,2,'#ffbd8b88')}
 scenery(g.loc)
 rect(cam,460,view,340,grad(460,800,'#b9777b','#694664','#271e42'))
 for(let y=460,h=7;y<800;y+=h,h+=2){rect(cam,y,view,2,'#32153955');for(let x=cam-rand()*90;x<cam+view;x+=h*2.9){rect(x,y,2,h,'#27193966');rect(x+3,y+2,h*2.7,h-3,rand()>.5?'#ffc9a612':'#190d2814')}}
 for(let i=300;i<900;i+=18)rect(i,428,3,36,ink)
 rect(292,427,620,4,ink);rect(292,459,620,6,ink)
 for(let x of [351,849]){rect(x-10,190,20,290,ink);for(let k=0;k<11;k++)bush(x+rand()*120-60,rand()*222,69);bush(x,461,46)}
 if(g.loc!==5&&g.loc!==6){
 building(0,places[g.loc][1],['#ba364a','#276067','#684281','#34527c'][g.loc%4])
 building(910,places[g.loc][2],['#236065','#9d384c','#275168','#af4459'][g.loc%4])
 }else for(let x of [130,1070]){
 for(let a=-180;a<=180;a+=43)bush(x+a,428,50)
 rect(x-58,453,116,34,ink);for(let h of [457,470,489])rect(x-64,h,128,8,"#ac674d");for(let k of [-52,52])rect(x+k,496,6,22,ink)
 }
 for(let x of [289,903]){bush(x,491,36);rect(x-30,501,60,42,ink);rect(x-34,501,68,8,'#c16a51');lamp(x+(x<600?49:-49),532,1.15);glow(x,570,130,'#ffb14f52')}
 for(let x of [459,741])lamp(x,468,.53)
 for(let i=0;i<2;i++)for(let j=0;j<12;j++){
 let x=i?1200-j*32:j*32,y=100+Math.sin(j*.255)*51
 line(x,y,x+(i?-32:32),100+Math.sin((j+1)*.255)*51,ink,2);dot(x,y+6,5,'#fff2a7');glow(x,y+6,22)}
 if(night)rect(cam,0,view,800,'#120e4740')
 if(day)rect(cam,0,view,800,'#ffe7ad26')
}

// Each stop has a recognisable silhouette behind the promenade.
function scenery(i){
 if(i===4){
  let stone=grad(200,440,'#ffda9d','#b16a64')
  for(let x of [452,674]){
   rect(x,223,74,227,stone)
   rect(x-7,426,88,20,'#784455')
   for(let j=0;j<6;j++)rect(x+6+j*11,311,5,109,'#81495790')
   dot(x+37,278,21,'#a96254')
  }
  c.beginPath();c.arc(600,321,86,Math.PI,2*Math.PI);c.lineWidth=31;c.strokeStyle='#d89372';c.stroke()
  rect(452,194,296,58,stone);rect(444,225,312,9,'#784455')
  for(let j=0;j<28;j++)rect(463+j*10,201,5,17,'#bb7762')
  for(let j=0;j<3;j++)rect(571+20*j,255,20,74,['#4461ac','#fff5de','#dd4454'][j])
 }
 if(i===5){
  for(let x=0;x<1200;x+=75){rect(x-6,275,12,183,ink);bush(x,288+rand()*44,68)}
  rect(0,402,1200,59,'#39645a')
  dot(600,438,170,'#d79078',27);dot(600,434,162,'#69aec5',21)
  for(let k=-4;k<=4;k++){
   c.strokeStyle='#baefff';c.lineWidth=2;c.beginPath();c.moveTo(600,424);c.quadraticCurveTo(600,227+Math.abs(k)*14,600+k*32,436);c.stroke()
  }
  for(let x=0;x<1200;x+=12)if(Math.abs(x-600)>165)dot(x,418+rand()*38,5,rand()<.5?'#ff7390':gold)
 }
 if(i===6){
  rect(0,364,1200,100,'#476593')
  for(let k=0;k<210;k++)rect(rand()*1200,365+rand()*95,rand()*50,2,'#ffd89e88')
  for(let x=0;x<1200;x+=20){
   let h=377-95*Math.sin(x*Math.PI/1200)
   rect(x,h-37,3,41,ink);line(x,h,x+20,377-95*Math.sin((x+20)*Math.PI/1200),ink,12)
   line(x,h-37,x+20,340-95*Math.sin((x+20)*Math.PI/1200),gold,3)
  }
  for(let x of [434,741]){poly(ink,x,398,x+127,398,x+100,414,x+18,414);rect(x+34,378,69,20,'#dd695a');rect(x+42,381,51,10,gold)}
 }
 if(i===7){
  for(let j=0;j<14;j++){
   let h=160+rand()*180,x=j*91
   rect(x,h,86,450-h,'#383761')
   for(let y=h+6;y<448;y+=11)rect(x+5,y,76,4,rand()<.2?gold:'#767bb0')
  }
  for(let x of [460,687])rect(x,181,53,264,grad(181,445,'#fff1dd','#ac82a3'))
  rect(460,181,280,56,'#fff0dc')
  poly('#716394',513,237,545,268,545,441,513,445)
  poly('#d89f99',513,237,687,237,687,268,545,268)
  for(let y=405;y<450;y+=6)rect(511,y,177,4,'#bd91ac')
 }
}
