const places=[
 ['Montmartre','CAFÉ ROSÉ','ATELIER','Shoot street portraits','Develop a print'],
 ['Le Marais','LE BISTROT','STUDIO','Cover a café shift','Record a demo'],
 ['Musée du Louvre','LA TERRASSE','GALERIE','Guide a tour','Sketch the courtyard'],
 ['Quai de Seine','LA PÉNICHE','LE TOIT','Serve on the boat','Rehearse on the roof']
]
places.push(
 ['Arc de Triomphe','ÉTOILE','TERRASSE','Sell tickets','Climb to the terrace'],
 ['Jardin du Luxembourg','KIOSQUE','BASSIN','Tend the garden','Sail a model boat'],
 ['Canal Saint-Martin','ÉCLUSE','PASSERELLE','Rent bicycles','Watch the lock'],
 ['La Défense','LE PARVIS','GRANDE ARCHE','Photograph commuters','Sit on the steps']
)
// One collaborator per neighbourhood
const people=[
 ['Camille','Photographer','#cb4559','#ffc493','#54273b','My landlord gave us the rooftop for one night. Seven days to put on a show about Paris. Want in?','I want the city in pictures.','I know people who can help.','I need a print for the invitation. Develop one at the Atelier in Montmartre.','You caught the very second the lights came on. I’ll hang a whole wall of these.','Take a photo walk','We both reach for the shutter. Neither of us moves away.'],
 ['Malik','Producer','#318680','#a36146','#291d32','I’ve been collecting little sounds. A train door, a spoon against a cup. What does Paris sound like to you?','A bicycle on wet stones.','A crowd just before the encore.','Bring a demo from the Studio in Le Marais. I’ll get us a sound system.','You kept the bit where I laughed! All right, let’s use that as the intro.','Go dancing','We miss the last slow dance talking about our first concerts.'],
 ['Inès','Illustrator','#ad5995','#cd865e','#342139','Every tourist draws the pyramid. I draw the people looking at it. Who would you draw?','The woman feeding pigeons.','That couple on their first date.','Sketch the courtyard at Galerie near the Louvre. I’ll turn it into posters.','Look at those crooked lines. You can almost see them walking. I’m in.','Share a sketchbook','Halfway through the sketch I catch you drawing me, too.'],
 ['Jules','Stage manager','#5266ad','#ffcea1','#a44e35','There’s room for thirty up here, forty if nobody dances. What’s the plan?','Leave space for a gallery.','Make everybody dance.','Rehearse at Le Toit on Quai de Seine. Show me you can fill this roof.','The neighbours came out onto their balconies. That’s a good sign. I’ll take care of the lights.','Watch the boats','We let three boats go by before either of us says a word.']
]
const key='iravugal-1',fresh=()=>({day:1,hour:18,money:45,energy:90,loc:0,bond:[0,0,0,0],items:[0,0,0,0],art:0,social:0,cards:[],dates:[],partner:-1,outfit:0,visits:[0],job:0,ended:false})
let g=fresh(),player,timer,x=600,y=645
try{g=JSON.parse(localStorage.getItem(key))||g}catch{}
g.cards??=[]
const paths={
 Map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15M15 6v15',
 People:'M15 21v-3a6 6 0 00-12 0v3M9 3a4 4 0 100 8 4 4 0 100-8M16 4q6 4 0 7M17 14q5 1 4 7',
 Journal:'M5 3h15v18H5q-2 0-2-2V5q0-2 2-2M7 3v18M11 8h5M11 12h4',
 Home:'M2 11L12 3l10 8M5 9v12h5v-7h4v7h5V9',
 star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',
 moon:'M20 15A9 9 0 019 3a9 9 0 1011 12Z',
 bolt:'M14 2L4 14h7l-1 8 10-13h-7z',
 coin:'M22 12a10 10 0 11-20 0 10 10 0 1120 0M15 7a5 5 0 100 10M7 11h7M7 14h7'
}
function icon(n){return '<svg viewBox="0 0 24 24" fill="'+(['star','bolt','moon'].includes(n)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[n]+'"/></svg>'}
const dlg=$('dialog')
function closeMenu(){dlg.close()}
function show(tag,title,body,actions=[]){
 $('#tag').textContent=tag;$('h2').textContent=title;$('p').textContent=body
 let section=$('section');section.replaceChildren()
 for(let [label,action] of actions){let b=document.createElement('button');b.textContent=label;b.disabled=!action;b.onclick=()=>{closeMenu();action()};section.append(b)}
 stop()
 dlg.classList.toggle('guide',['Paris','Postcards','People','Your apartment','You','Rooftop show','Finale options','Tonight on the Seine'].includes(title)||!!g.ended)
 if(!dlg.open)dlg.show()
 $('article').scrollTop=0;bubble()
}
$('#close').onclick=closeMenu
function toast(message){let t=$('#toast');t.hidden=false;t.textContent=message;clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,3000)}
function sprite(i){
 const [, ,coat,skin,hair]=people[i]||['','',['#ed9b39','#d95765','#418aa8','#8754a0'][g.outfit],'#d78b60','#261b32']
 let long=i===0||i===2
 return `<svg viewBox="0 0 88 144" stroke="#281932" stroke-width="2" stroke-linejoin="round">
 <ellipse cx="44" cy="139" rx="36" ry="6" fill="#24152f77" stroke="none"/>
 ${long?'<rect x="10" y="16" width="68" height="79" rx="30" fill="'+hair+'"/>':''}
 <path class="leg" d="M27 101h16l-3 37H19q-1-7 9-9Z" fill="#34304d"/>
 <path class="leg" d="M45 101h16l-1 28q11 2 9 9H48Z" fill="#34304d"/>
 <path d="M19 136h21m8 0h21" stroke="#fff2c9" stroke-width="4"/>
 <g fill="${skin}"><circle cx="17" cy="104" r="6"/><circle cx="71" cy="104" r="6"/></g>
 <path fill="${coat}" d="M33 66Q12 67 11 99l12 3 6-18-7 28h44l-7-28 6 18 12-3Q76 67 55 66Z"/>
 <path fill="#fff2ce" d="M33 67l11 22 11-22M44 89v22"/>
 <path d="M25 73l36 32" stroke="#49243b" stroke-width="5"/>
 <rect x="49" y="96" width="22" height="16" rx="4" fill="#834339"/><circle cx="60" cy="102" r="2" fill="#ffdc79"/>
 <g fill="${skin}"><circle cx="14" cy="46" r="7"/><circle cx="74" cy="46" r="7"/><rect x="14" y="10" width="60" height="60" rx="26"/></g>
 <path fill="${hair}" d="M12 48Q0 7 32 5Q70-5 77 24L74 49Q68 28 60 25Q47 34 24 29Z"/>
 ${i===0?'<path d="M9 27Q1 7 37 3L39-2H45V3Q79 1 77 20Z" fill="#e94354"/>':''}
 ${i===1||i===2?Array.from({length:10},(_,k)=>'<circle stroke="none" cx="'+(44+32*Math.cos(k*.35))+'" cy="'+(29-22*Math.sin(k*.35))+'" r="12" fill="'+hair+'"/>').join(''):''}
 ${i===-1?'<path d="M10 31Q1 8 25 9L22 2Q37 4 40 8Q55-4 71 5L65 10Q86 12 74 37L58 21L37 31L41 23Z" fill="'+hair+'"/>':''}
 <path d="M24 38q5-4 11-1m18 0q5-3 11 1M38 57q6 6 12 0" fill="none" stroke-linecap="round"/>
 ${[30,58].map(a=>`<ellipse cx="${a}" cy="46" rx="3" ry="4.5" fill="#23172c"/><circle cx="${a-1}" cy="44" r="1.5" fill="white" stroke="none"/><ellipse cx="${a}" cy="54" rx="6" ry="2.5" fill="#d3485866" stroke="none"/>`).join('')}
 ${i===3?'<g fill="none"><circle cx="30" cy="46" r="10"/><circle cx="58" cy="46" r="10"/><path d="M40 45h8"/></g>':''}</svg>`
}
function position(el,X,Y){
 el.style.left=(X-cam)*scale+'px';el.style.top=Y*scale+'px'
 el.style.setProperty('--s',Math.max(.52,scale*(Y/790)))
 el.style.zIndex=Math.floor(Y)
}
function layout(){
 paint();follow()
}
function createActor(id,X,Y,action,label){
 let el=document.createElement('button');el.className=id===null?'shop':'actor'+(id===-1?' you':'')
 el.innerHTML=id===null?label:sprite(id)+'<span>'+label+'</span>'
 el.dataset.x=X;el.dataset.y=Y
 el.onclick=()=>id===-1?action():move(X+(X<600?86:-86),id===null?570:Y+24,action)
 $('#cast').append(el);return el
}
function render(){
 try{localStorage.setItem(key,JSON.stringify(g))}catch{toast('Storage unavailable · session only')}
 let i=g.loc,p=places[i]
 $('#place').textContent='✦  '+p[0]+'  ✦'
 $('#time').innerHTML=icon(g.hour>=17?'moon':'star')+'<div><small>Day '+g.day+' / 7</small><div id="clock">'+String(g.hour).padStart(2,'0')+':00</div></div>'
 $('#stats').innerHTML='<span>'+icon('coin')+' €'+g.money+'</span><span>'+icon('bolt')+g.energy+'</span>'
 $('#goal').innerHTML=icon('star')+'<div><small>Rooftop show · '+friends().length+'/4</small>'+objective()+'</div>'
 $('#cast').replaceChildren()
 $('#west').textContent='‹ '+places[adjacent(-1)][0]
 $('#east').textContent=places[adjacent(1)][0]+' ›'
 createActor(null,[954,290,820,202,870,330,985,375][i],555,postcard,g.cards.includes(i)?'✉ ✓':'✉ Postcard')
 createActor(null,155,270,work,'✦  Work')
 createActor(null,1045,270,i<4?studio:explore,'✦  '+p[2])
 if(i<4)createActor(i,490,565,()=>talk(i),people[i][0]+' <i>'+(['!','…','♥','♥'][g.bond[i]])+'</i>')
 createActor(null,728,467,map,'Ⓜ  Métro')
 player=createActor(-1,x,y,profile,'You')
 layout()
}
// The backdrop is painted once for each scene. Only translate it while walking.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
function follow(){
 view=innerWidth/scale
 cam=view>=1200?(1200-view)/2:clamp(x-view/2,0,1200-view)
 canvas.style.transform='translateX('+(-Math.max(cam,0)*scale)+'px)'
 for(let el of $('#cast').children)if(el!==player)position(el,+el.dataset.x,+el.dataset.y)
 position(player,x,y)
}
function bubble(){
 if(!dlg.open||dlg.classList.contains('guide'))return
 const target=people.some(p=>p[0]===$('h2').textContent)?$('#cast .actor:not(.you)'):player
 let r=(target||player).getBoundingClientRect(),center=r.left+r.width/2
 if(center<0||center>innerWidth)r=player.getBoundingClientRect()
 center=r.left+r.width/2
 let left=clamp(center-dlg.offsetWidth/2,6,innerWidth-dlg.offsetWidth-6)
 let bottom=r.top-35*scale
 dlg.style.setProperty('--room',Math.max(90,Math.min(innerHeight*.44,bottom-40))+'px')
 dlg.style.left=left+'px';dlg.style.top=Math.max(5,bottom-dlg.offsetHeight)+'px'
 dlg.style.setProperty('--tip',clamp(center-left-10,10,dlg.offsetWidth-30)+'px')
}
let held=new Set(),drag=null,goal=null,last=0,frameId=0
function stop(){
 cancelAnimationFrame(frameId);frameId=0;held.clear();drag=null;goal=null
 $('#stick').hidden=true;player?.classList.remove('walk')
}
function adjacent(dir){return (g.loc+dir+places.length)%places.length}
function enter(i,start=600){
 g.loc=i;x=start;y=610
 if(!g.visits.includes(i))g.visits.push(i)
 render();toast(places[i][0]+' · '+g.visits.length+'/8 visited')
}
function begin(){
 closeMenu()
 if(!frameId){last=performance.now();frameId=requestAnimationFrame(step)}
}
function move(X,Y,done){
 stop();goal={X,Y:clamp(Y,510,712),done};begin()
}
function step(t){
 frameId=0
 let dt=clamp(t-last,0,500)/1000;last=t
 let dx=0,dy=0,speed=340
 if(goal){dx=goal.X-x;dy=goal.Y-y}
 else if(drag){dx=drag.dx;dy=drag.dy;speed*=Math.min(1,Math.hypot(dx,dy)/33)}
 else{
  dx=+held.has('d')-held.has('a');dy=+held.has('s')-held.has('w')
 }
 let distance=Math.hypot(dx,dy)
 if(goal&&distance<=speed*dt+0.1){
  let action=goal.done;x=goal.X;y=goal.Y;stop()
  if(x<30||x>1170){enter(adjacent(x<30?-1:1),x<30?1140:60);return}
  follow();action?.();return
 }
 if(!distance){player.classList.remove('walk');return}
 x+=dx/distance*speed*dt;y=clamp(y+dy/distance*speed*dt,510,712)
 if(x<30||x>1170){
  let dir=x<30?-1:1
  goal=null;enter(adjacent(dir),dir===1?60:1140)
 }
 player.classList.add('walk');follow()
 if(held.size||drag||goal)frameId=requestAnimationFrame(step)
 else player.classList.remove('walk')
}
const keys={ArrowLeft:'a',ArrowRight:'d',ArrowUp:'w',ArrowDown:'s',a:'a',d:'d',w:'w',s:'s'}
onkeydown=e=>{
 if(e.key==='Escape')closeMenu()
 let k=keys[e.key]||keys[e.key.toLowerCase()]
 if(!k||e.ctrlKey||e.altKey||e.metaKey)return
 e.preventDefault();goal=null;held.add(k);begin()
}
onkeyup=e=>held.delete(keys[e.key]||keys[e.key.toLowerCase()])
onblur=stop
let cast=$('#cast'),stick=$('#stick'),ignoreClick=false
cast.onpointerdown=e=>{
 if(!e.isPrimary)return
 ignoreClick=false;stop();closeMenu()
 drag={x:e.clientX,y:e.clientY,dx:0,dy:0,id:e.pointerId,button:e.target.closest('button')}
}
cast.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y,len=Math.hypot(dx,dy)
 if(len<8&&!ignoreClick)return
 ignoreClick=true;cast.setPointerCapture(e.pointerId)
 stick.hidden=false;stick.style.left=drag.x+'px';stick.style.top=drag.y+'px'
 let f=32/Math.max(32,len)
 stick.firstChild.style.transform='translate('+dx*f+'px,'+dy*f+'px)'
 drag.dx=len<6?0:dx;drag.dy=len<6?0:dy;begin()
}
cast.addEventListener('click',e=>{if(ignoreClick&&e.detail){e.preventDefault();e.stopPropagation()}},true)
onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return
 let tap=!ignoreClick&&!drag.button
 drag=null;stick.hidden=true
 if(tap)move(cam+e.clientX/scale,e.clientY/scale)
}
onpointercancel=stop
onresize=()=>{layout();bubble()}
for(let [id,dir] of [['#west',-1],['#east',1]]){
 $(id).onclick=()=>move(dir===1?1200:0,610)
}
function friends(){return people.filter((_,i)=>g.bond[i]>=2)}
function objective(){
 if(g.ended)return 'Read your ending'
 if(g.day===7)return 'Launch the show at Home'
 let i=g.loc
 if(i>=4)return 'Explore Paris · '+g.cards.length+'/8 postcards'
 if(!g.bond[i])return 'Meet '+people[i][0]
 if(g.bond[i]===1)return g.items[i]?'Return to '+people[i][0]:places[i][4]
 return friends().length===4?'Pick a date or rest at Home':'Meet '+people[g.bond.findIndex(v=>v<2)][0]+' · Map'
}
function spend(hours,cost,effort){
 if(g.ended){ending();return false}
 if(g.hour+hours>24){home('It’s late. Rest to continue.');return false}
 if(g.energy<effort){home('You need a break.');return false}
 if(g.money<cost){toast('Short on cash · try a shift at work');return false}
 g.hour+=hours;g.money-=cost;g.energy=Math.min(100,g.energy-effort)
 return true
}
function talk(i){
 if(g.ended)return ending()
 let [name,role,,,,intro,opt1,opt2,request,thanks,date,scene]=people[i]
 function meet(skill){
 if(!spend(1,0,5))return
 g[skill]++;g.bond[i]=1;render()
 show(role,name,request,[['Visit '+places[i][2],studio],['Explore nearby',map]])
 }
 if(!g.bond[i])return show(role+' · 1h · 5 energy',name,intro,[[opt1,()=>meet('art')],[opt2,()=>meet('social')]])
 if(g.bond[i]===1)return show(role,name,request,g.items[i]?[['Hand it over',()=>{
 g.items[i]--;g.bond[i]=2;render();show('Joined your crew',name,thanks,[['Spend time together',()=>talk(i)],['Explore Paris',map]])
 }]]:[['Visit '+places[i][2],studio]])
 let together=g.partner===i
 show(role+' · '+(together?'Dating':g.bond[i]>2?'Close friends':'Crew'),name,together?'I saved the best part of my evening for you.':'Got a little time before the show?',[
 [date+' · 2h · €10',()=>{if(!spend(2,10,10))return;g.bond[i]=3;g.social++;render();show('Close friends',name,scene,[['Stay a little longer',()=>talk(i)]])}],
 ...(g.bond[i]===3&&g.partner===-1?[['Ask for a date · €15 · 2h',()=>{
 if(!spend(2,15,10))return;g.partner=i;render();show('First date ♥',name,'“I thought you’d never ask.”\n\n'+scene+' We walk home holding hands.')
 }]]:[]),
 ...(together?[['Dinner for two · €20 · 2h',()=>{if(!spend(2,20,-25))return;g.dates.push(g.day);render();show('Dinner ♥',name,'We split a tarte Tatin and plan a Sunday outside Paris. +25 energy.')}]]:[])
 ])
}
function studio(){
 let i=g.loc
 show(places[i][0],places[i][2],people[i][8]+'\n\n2 hours · 15 energy · +1 creativity',[[places[i][4]+' · €12',()=>{
 if(!spend(2,12,15))return;g.art++;g.items[i]++;render()
 show('Project complete',places[i][2],['The darkroom smells of vinegar. A face emerges in the tray.','You loop the clink of coffee cups over a métro rumble.','Your pencil catches the angle of the glass against the clouds.','One light, one mic. Your voice carries across the water.'][i], [['Find '+people[i][0],()=>talk(i)]])
 }]])
}
function work(){
 let pay=26+Math.min(20,5*Math.floor(g.job/2))
 show(places[g.loc][0],places[g.loc][1],'Shift '+(g.job+1)+' · 3 hours · 25 energy\nPay rises every two shifts until €46.',[[places[g.loc][3]+' · +€'+pay,()=>{
 if(!spend(3,-pay,25))return;g.job++;render();toast('Shift finished · +€'+pay)
 }],['Lunch · €8 · 1h · +35 energy',()=>{if(spend(1,8,-35))render()}]])
}
const scenes=[
 ['The red awning','A waiter draws a heart in the fog on the café window.'],
 ['Courtyard echoes','A saxophone phrase drifts out of an upstairs window.'],
 ['Reflections','A cloud passes through the glass pyramid, one pane at a time.'],
 ['The last boat','A deckhand waves from the stern of a passing boat.'],
 ['Champs-Élysées','A cyclist slips through the lights just as the avenue turns gold.'],
 ['Luxembourg','A tiny wooden sailboat leans into the breeze near the fountain.'],
 ['Saint-Martin','Two cyclists meet at the crest of the footbridge and stop for a kiss.'],
 ['La Défense','The clouds race from one mirrored tower to the next.']
]
function postcard(){
 let i=g.loc,seen=g.cards.includes(i)
 if(!seen){g.cards.push(i);render()}
 show('Postcard '+g.cards.length+' / 8',scenes[i][0],scenes[i][1]+(seen?'':'\nSaved to your album.'),[['View album',album],['Keep walking',closeMenu]])
}
function album(){
 show('Explore Paris','Postcards',g.cards.length+' of 8 collected. Look for the ✉ along each street.',places.map((p,i)=>[g.cards.includes(i)?'✓ '+scenes[i][0]:'○ '+p[0],()=>show(p[0],scenes[i][0],g.cards.includes(i)?scenes[i][1]:'Walk along the promenade to find this postcard.',[['Back to album',album],['Map',map]])]))
}
function map(){
 show('Walk free · Métro 1h','Paris','Hold and drag to walk. Cross either edge to explore on foot.',places.map(([name],i)=>[name+(i<4?' · '+people[i][0]:'')+(i===g.loc?' ◆':g.visits.includes(i)?' ✓':''),()=>{
 if(i!==g.loc&&!g.ended&&!spend(1,0,0))return
 enter(i)
 }]).concat([['Postcards · '+g.cards.length+'/8',album],['Work or eat here',work],...(g.loc<4?[[places[g.loc][4],studio]]:[])]))
}
function explore(){
 let i=g.loc
 show(places[i][0],places[i][2],places[i][4]+' · 1 hour',[[places[i][4]+' · +20 energy',()=>{
 if(!spend(1,0,-20))return
 render();show('A moment in Paris',places[i][0],['You count the avenues from the terrace until the sun drops behind the roofs.','You set a little blue boat afloat. It returns with a leaf for a passenger.','The lock fills, lifting a houseboat and its sleepy orange cat.','You sit on the steps and watch the last office lights blink on.'][i-4])
 }]])
}
function contacts(){
 show('Contacts','People','Meet people around the city. Help with their projects to recruit them for the show.',people.map(([name],i)=>[name+' · '+['Stranger','Met','Crew','Close friend'][g.bond[i]]+(g.partner===i?' ♥':''),()=>i===g.loc?talk(i):show(places[i][0],name,g.bond[i]===1?people[i][8]:people[i][1],[['Open map',map]])]))
}
function journal(){
 if(g.ended)return ending()
 let i=g.loc
 show('Day '+g.day+' of 7','Rooftop show','You’ve got a week to stage a show on the Seine. Recruit a crew, earn money and choose your finale on day seven.\n\n'+people.map(([name],j)=>(g.bond[j]>=2?'✓ ':'○ ')+name+' · '+places[j][0]).join('\n')+'\n\n'+(g.bond[i]===1?people[i][8]:objective()),[[objective(),g.day===7?()=>home():g.bond[i]===1&&!g.items[i]?studio:g.bond[i]<2?()=>talk(i):map],['Show requirements',requirements]])
}
function requirements(){show('Day 7','Finale options','Gallery · 2 crew and 4 creativity\nDance party · 2 crew and 4 charm\nFestival · all 4 crew and €60\nQuiet evening · always available\n\nConversation choices shape your skills. Creating projects builds creativity. Spending time with friends builds charm.',[['My progress',profile]])}
function profile(){
 show('Your life in Paris','You','Creativity  '+g.art+'     •     Charm  '+g.social+'\nShifts worked  '+g.job+'     •     Crew  '+friends().length+'/4\n'+(g.partner<0?'Single':'Dating '+people[g.partner][0])+'\n\nSaved on this device when browser storage is available.',[['Change outfit',()=>{g.outfit=(g.outfit+1)%4;render()}],['Show requirements',requirements],['New game',reset]])
}
function reset(){show('Start over','A new week?','This will replace your current save.',[['Start a new game',()=>{stop();g=fresh();x=600;y=645;cam=x-view/2;render()}],['Keep playing',closeMenu]])}
function home(note=''){
 if(g.ended)return ending()
 let last=g.day===7
 show('Day '+g.day,'Your apartment',(note?note+'\n\n':'')+(last?'The rooftop is yours. Choose your ending when you’re ready.':'Sleep until 09:00 to refill your energy. Your show is on day seven.'),[
 last?['Choose the finale',finale]:['Sleep until day '+(g.day+1),()=>{g.day++;g.hour=9;g.energy=100;stop();x=600;y=645;cam=x-view/2;render();toast(g.day===7?'Show day! Open Home for your finale.':'Day '+g.day+' · Energy restored')}],
 ['Take a nap · 1h · +30 energy',()=>{if(spend(1,0,-30))render()}],['Wardrobe & progress',profile],['Journal',journal]])
}
const endings=[
 ['Under the stars','A handful of neighbours bring chairs. Someone makes tea. The city goes on rushing below while we trade stories until dawn.'],
 ['Paris in frames','Portraits flutter on washing lines. Strangers recognise one another in the pictures. By midnight a gallery owner has left a card in your pocket.'],
 ['One more song','The roof shakes with dancing. Across the river, a passing boat flashes its lights in time. You’ve just landed a monthly residency.'],
 ['The whole city','Light spills over the parapet. The prints, the drawings, the sounds of Paris all come together. Four friends pull you onstage for a bow. Next summer, you’ll need a bigger roof.']
]
function finale(){
 let n=friends().length
 show('Final choice','Tonight on the Seine','Choosing a show ends this week.',[3,2,1,0].map(i=>[endings[i][0]+[' · Quiet evening',' · Gallery',' · Party',' · Festival €60'][i],[true,n>=2&&g.art>=4,n>=2&&g.social>=4,n===4&&g.money>=60][i]?()=>{g.ended=i+1;if(i===3)g.money-=60;render();ending()}:null]).concat([['Show requirements',requirements]]))
}
function ending(){
 let [title,story]=endings[g.ended-1]
 show('Ending '+g.ended+' / 4',title,story+(g.partner>=0?'\n\n'+people[g.partner][0]+' kisses you as the first train crosses the bridge.':'')+'\n\nCrew · '+(friends().map(p=>p[0]).join(', ')||'Solo'),[['Play again',reset]])
}
for(let [name,action] of Object.entries({Map:map,People:contacts,Journal:journal,Home:()=>home()})){
 let b=document.createElement('button');b.innerHTML=icon(name)+name;b.onclick=action;$('nav').append(b)
}
$('#stats').onclick=profile;$('#time').onclick=()=>home();$('#goal').onclick=journal
render();toast('Tap to walk · Drag to steer · Arrows or WASD')
