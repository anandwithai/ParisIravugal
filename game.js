const places=[
 ['Montmartre','CAFÉ ROSÉ','ATELIER','Shoot street portraits','Develop a print'],
 ['Le Marais','LE BISTROT','STUDIO','Cover a café shift','Record a demo'],
 ['Musée du Louvre','LA TERRASSE','GALERIE','Guide a tour','Sketch the courtyard'],
 ['Quai de Seine','LA PÉNICHE','LE TOIT','Serve on the boat','Rehearse on the roof']
]
// One collaborator per neighbourhood
const people=[
 ['Camille','Photographer','#cb4559','#ffc493','#54273b','My landlord gave us the rooftop for one night. Seven days to put on a show about Paris. Want in?','I want the city in pictures.','I know people who can help.','I need a print for the invitation. Develop one at the Atelier in Montmartre.','You caught the very second the lights came on. I’ll hang a whole wall of these.','Take a photo walk','We both reach for the shutter. Neither of us moves away.'],
 ['Malik','Producer','#318680','#a36146','#291d32','I’ve been collecting little sounds. A train door, a spoon against a cup. What does Paris sound like to you?','A bicycle on wet stones.','A crowd just before the encore.','Bring a demo from the Studio in Le Marais. I’ll get us a sound system.','You kept the bit where I laughed! All right, let’s use that as the intro.','Go dancing','We miss the last slow dance talking about our first concerts.'],
 ['Inès','Illustrator','#ad5995','#cd865e','#342139','Every tourist draws the pyramid. I draw the people looking at it. Who would you draw?','The woman feeding pigeons.','That couple on their first date.','Sketch the courtyard at Galerie near the Louvre. I’ll turn it into posters.','Look at those crooked lines. You can almost see them walking. I’m in.','Share a sketchbook','Halfway through the sketch I catch you drawing me, too.'],
 ['Jules','Stage manager','#5266ad','#ffcea1','#a44e35','There’s room for thirty up here, forty if nobody dances. What’s the plan?','Leave space for a gallery.','Make everybody dance.','Rehearse at Le Toit on Quai de Seine. Show me you can fill this roof.','The neighbours came out onto their balconies. That’s a good sign. I’ll take care of the lights.','Watch the boats','We let three boats go by before either of us says a word.']
]
const key='iravugal-1',fresh=()=>({day:1,hour:18,money:45,energy:90,loc:0,bond:[0,0,0,0],items:[0,0,0,0],art:0,social:0,dates:[],partner:-1,outfit:0,visits:[0],job:0,ended:false})
let g=fresh(),player,walking=0,timer,x=600,y=645
try{g=JSON.parse(localStorage.getItem(key))||g}catch{}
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
 if(!dlg.open)dlg.showModal()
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
 el.style.setProperty('--s',scale*(Y/640))
 el.style.zIndex=Math.floor(Y)
}
function layout(){
 paint()
 for(let el of $('#cast').children)position(el,+el.dataset.x,+el.dataset.y)
 position(player,x,y)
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
 createActor(null,155,270,work,'✦  Work')
 createActor(null,1045,270,studio,'✦  '+['Atelier','Studio','Galerie','Le Toit'][i])
 createActor(i,490,565,()=>talk(i),people[i][0]+' <i>'+(['!','…','♥','♥'][g.bond[i]])+'</i>')
 createActor(null,728,467,map,'Ⓜ  Métro')
 player=createActor(-1,x,y,profile,'You')
 layout()
}
function move(X,Y,done){
 cancelAnimationFrame(walking)
 X=Math.max(55,Math.min(1145,X));Y=Math.max(537,Math.min(670,Y))
 let start=performance.now(),a=x,b=y,len=Math.hypot(X-a,Y-b)*3
 player.classList.add('walk')
 function frame(t){
 let f=Math.max(0,Math.min(1,(t-start)/(len||1)))
 x=a+(X-a)*f;y=b+(Y-b)*f
 position(player,x,y-Math.abs(Math.sin(f*len/130))*4)
 if(f<1)walking=requestAnimationFrame(frame)
 else{player.classList.remove('walk');if(done&&!dlg.open)done()}
 }
 walking=requestAnimationFrame(frame)
}
let drag
$('#cast').onpointerdown=e=>{drag=[e.clientX,cam]}
$('#cast').onpointermove=e=>{if(drag&&view<1200&&Math.abs(e.clientX-drag[0])>5){cam=drag[1]-(e.clientX-drag[0])/scale;layout()}}
onpointerup=e=>{if(drag&&e.target===$('#cast')&&Math.abs(e.clientX-drag[0])<6)move(cam+e.clientX/scale,e.clientY/scale);drag=null}
onpointercancel=()=>drag=null
onresize=()=>{cam=x-innerWidth*400/innerHeight;layout()}
function friends(){return people.filter((_,i)=>g.bond[i]>=2)}
function objective(){
 if(g.ended)return 'Read your ending'
 if(g.day===7)return 'Launch the show at Home'
 let i=g.loc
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
function map(){
 show('Métro · 1 hour per trip','Paris','Choose a neighbourhood. Tap the street to walk or swipe across the scene.',places.map(([name],i)=>[name+'  ·  '+people[i][0]+(g.loc===i?'  ◆':'')+(g.bond[i]>=2?'  ✓':''),()=>{
 if(i!==g.loc){if(!spend(1,0,0))return;g.loc=i;if(!g.visits.includes(i))g.visits.push(i)}
 cancelAnimationFrame(walking);x=600;y=645;cam=600-view/2;render()
 if(i===g.loc)toast(name+' · tap '+people[i][0]+' to talk')
 }]).concat([['Work or eat here',work],[places[g.loc][4],studio]]))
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
function reset(){show('Start over','A new week?','This will replace your current save.',[['Start a new game',()=>{cancelAnimationFrame(walking);g=fresh();x=600;y=645;cam=x-view/2;render()}],['Keep playing',closeMenu]])}
function home(note=''){
 if(g.ended)return ending()
 let last=g.day===7
 show('Day '+g.day,'Your apartment',(note?note+'\n\n':'')+(last?'The rooftop is yours. Choose your ending when you’re ready.':'Sleep until 09:00 to refill your energy. Your show is on day seven.'),[
 last?['Choose the finale',finale]:['Sleep until day '+(g.day+1),()=>{g.day++;g.hour=9;g.energy=100;cancelAnimationFrame(walking);x=600;y=645;cam=x-view/2;render();toast(g.day===7?'Show day! Open Home for your finale.':'Day '+g.day+' · Energy restored')}],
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
cam=600-innerWidth*400/innerHeight;render()
