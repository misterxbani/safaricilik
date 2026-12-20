'use strict';
const set1Animals=[
 {id:'cow',idName:'Sapi',en:'Cow',article:'a',pos:0,emoji:'🐄'},
 {id:'cat',idName:'Kucing',en:'Cat',article:'a',pos:1,emoji:'🐈'},
 {id:'dog',idName:'Anjing',en:'Dog',article:'a',pos:2,emoji:'🐕'},
 {id:'elephant',idName:'Gajah',en:'Elephant',article:'an',pos:3,emoji:'🐘'},
 {id:'lion',idName:'Singa',en:'Lion',article:'a',pos:4,emoji:'🦁'},
 {id:'chicken',idName:'Ayam',en:'Chicken',article:'a',pos:5,emoji:'🐔'},
 {id:'pig',idName:'Babi',en:'Pig',article:'a',pos:6,emoji:'🐖'},
 {id:'duck',idName:'Bebek',en:'Duck',article:'a',pos:7,emoji:'🦆'},
 {id:'horse',idName:'Kuda',en:'Horse',article:'a',pos:8,emoji:'🐎'},
 {id:'sheep',idName:'Domba',en:'Sheep',article:'a',pos:9,emoji:'🐑'},
 {id:'frog',idName:'Katak',en:'Frog',article:'a',pos:11,emoji:'🐸'}
];
const set2Animals=[
 {id:'panda',idName:'Panda',en:'Panda',article:'a',pos:0,sprite:2},
 {id:'monkey',idName:'Monyet',en:'Monkey',article:'a',pos:1,sprite:2},
 {id:'tiger',idName:'Harimau',en:'Tiger',article:'a',pos:2,sprite:2},
 {id:'rhinoceros',idName:'Badak',en:'Rhinoceros',article:'a',pos:3,sprite:2},
 {id:'buffalo',idName:'Kerbau',en:'Buffalo',article:'a',pos:4,sprite:2},
 {id:'wolf',idName:'Serigala',en:'Wolf',article:'a',pos:5,sprite:2},
 {id:'rabbit',idName:'Kelinci',en:'Rabbit',article:'a',pos:6,sprite:2},
 {id:'owl',idName:'Burung Hantu',en:'Owl',article:'an',pos:7,sprite:2},
 {id:'zebra',idName:'Zebra',en:'Zebra',article:'a',pos:8,sprite:2},
 {id:'giraffe',idName:'Jerapah',en:'Giraffe',article:'a',pos:9,sprite:2},
 {id:'hippopotamus',idName:'Kuda Nil',en:'Hippopotamus',article:'a',pos:10,sprite:2}
];
const set3Animals=[
 {id:'camel',idName:'Unta',en:'Camel',article:'a',pos:0,sprite:3},
 {id:'hyena',idName:'Hiena',en:'Hyena',article:'a',pos:1,sprite:3},
 {id:'ant',idName:'Semut',en:'Ant',article:'an',pos:2,sprite:3},
 {id:'gecko',idName:'Cicak',en:'Gecko',article:'a',pos:3,sprite:3},
 {id:'snake',idName:'Ular',en:'Snake',article:'a',pos:4,sprite:3},
 {id:'turtle',idName:'Kura-kura',en:'Turtle',article:'a',pos:5,sprite:3},
 {id:'crocodile',idName:'Buaya',en:'Crocodile',article:'a',pos:6,sprite:3},
 {id:'monitor',idName:'Biawak',en:'Monitor Lizard',article:'a',pos:7,sprite:3},
 {id:'donkey',idName:'Keledai',en:'Donkey',article:'a',pos:8,sprite:3},
 {id:'leopard',idName:'Macan Tutul',en:'Leopard',article:'a',pos:9,sprite:3},
 {id:'raccoon',idName:'Rakun',en:'Raccoon',article:'a',pos:10,sprite:3}
];
const set4Animals=[
 {id:'bear',idName:'Beruang',en:'Bear',article:'a',pos:0,sprite:4},
 {id:'civet',idName:'Musang',en:'Civet',article:'a',pos:1,sprite:4},
 {id:'fox',idName:'Rubah',en:'Fox',article:'a',pos:2,sprite:4},
 {id:'kangaroo',idName:'Kanguru',en:'Kangaroo',article:'a',pos:3,sprite:4},
 {id:'koala',idName:'Koala',en:'Koala',article:'a',pos:4,sprite:4},
 {id:'gorilla',idName:'Gorila',en:'Gorilla',article:'a',pos:5,sprite:4},
 {id:'deer',idName:'Rusa',en:'Deer',article:'a',pos:6,sprite:4},
 {id:'squirrel',idName:'Tupai',en:'Squirrel',article:'a',pos:7,sprite:4},
 {id:'hedgehog',idName:'Landak Mini',en:'Hedgehog',article:'a',pos:11,sprite:4},
 {id:'cheetah',idName:'Citah',en:'Cheetah',article:'a',pos:9,sprite:4},
 {id:'mouse',idName:'Tikus',en:'Mouse',article:'a',pos:10,sprite:4}
];
const landSets=[set1Animals,set2Animals,set3Animals,set4Animals];
const worlds={land:{sets:landSets,title:'Hewan Darat',icons:['🐄','🐼','🐪','🐻']},water:{sets:waterSets,title:'Hewan Air',icons:waterSetMeta.map(m=>m.icon),meta:waterSetMeta},flight:{sets:flightSets,title:'Hewan Terbang',icons:flightSetMeta.map(m=>m.icon),meta:flightSetMeta}};
let activeCategory=null,activeSet=0;
let sets=landSets;
const activeAnimalList=()=>sets.flat();
const isExtraWorld=()=>activeCategory==='water'||activeCategory==='flight';
const worldMeta=()=>worlds[activeCategory]?.meta;
const $=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a};
function createRun(category,setIndex,first=true){const a=worlds[category].sets[setIndex];return {ordered:first?[a[0],...shuffle(a.slice(1))]:shuffle(a),index:0,score:0,solved:false,completed:false,choices:null,wrongIds:new Set()}}
const worldRuns=Object.fromEntries(Object.entries(worlds).map(([key,world])=>[key,world.sets.map((_,i)=>createRun(key,i))]));
const lastSet=Object.fromEntries(Object.keys(worlds).map(key=>[key,0]));
let muted=false,collected=new Set(),audioToken=0;
const run=()=>worldRuns[activeCategory||'land'][activeSet];
const currentAnimal=()=>run().ordered[run().index];
try{collected=new Set(JSON.parse(localStorage.getItem('safari-cilik-collection')||'[]'));muted=localStorage.getItem('safari-cilik-muted')==='true'}catch(e){}
let animalAudio=$('animalAudio'),voiceAudio=$('voiceAudio');
function setAnimal(el,a){
 el.style.setProperty('--x',(a.pos%4)*100/3+'%');el.style.setProperty('--y',Math.floor(a.pos/4)*50+'%');
 el.style.setProperty('--sprite',a.flight?"url('assets/animals-flight-"+a.sprite+".png')":a.water?"url('assets/animals-water-"+a.sprite+".png')":a.sprite>1?"url('assets/animals-set"+a.sprite+".png')":"url('assets/animals.png')");
 el.dataset.animal=a.id;
}
function makeAnimal(a,cls=''){
 const el=document.createElement('div');el.className='animal '+cls;el.setAttribute('aria-hidden','true');setAnimal(el,a);return el
}
function save(){try{localStorage.setItem('safari-cilik-collection',JSON.stringify([...collected]));localStorage.setItem('safari-cilik-muted',muted)}catch(e){}}
let speechTimer;
const idleListen=()=>'Putar suara';
const hasSound=a=>!(a.water||a.flight)||Object.hasOwn(animalSoundSources,a.id);
const names=a=>[['Kamu benar! Ini '+a.idName.toLowerCase()+'.','id-ID'],['This is '+a.article+' '+a.en.toLowerCase()+'.','en-US']];
let afterVoice=null;
function setSoundPanel(a,solved=false){
 const available=hasSound(a);$('listenBtn').hidden=!available;document.querySelector('.sound-doodle').hidden=!available;
 $('soundHeading').textContent=available?(solved?'Dengar lagi!':'Dengar suaranya!'):(solved?'Kenali hewannya!':'Tebak gambarnya!');
 $('soundSub').textContent=available?(solved?(animalSoundSources[a.id]?.note|| (a.id==='ant'?'Rekaman getaran semut':'Ini suara '+a.idName.toLowerCase())):'Petunjuk untukmu'):'Rekaman suara belum tersedia';
}
function stopAudio(){audioToken++;afterVoice=null;clearTimeout(speechTimer);$('nextBtn').disabled=false;[animalAudio,voiceAudio].forEach(a=>{a.pause();a.currentTime=0});if('speechSynthesis'in window)speechSynthesis.cancel();document.querySelector('.sound-doodle').classList.remove('playing');$('listenText').textContent=idleListen();$('listenBtn').setAttribute('aria-pressed','false')}
function speakFallback(lines,{wait=false,done=()=>{}}={}){
 if(!('speechSynthesis'in window)||muted){$('nextBtn').disabled=false;done();return false;}
 const token=audioToken;
 let finished=false;
 const finishSpeech=()=>{if(finished||token!==audioToken)return;finished=true;clearTimeout(speechTimer);$('nextBtn').disabled=false;done()};
 $('nextBtn').disabled=wait;
 // Never trap the child on a question when the operating system cannot supply a voice.
 speechTimer=setTimeout(finishSpeech,18000);
 const speakAt=i=>{
  if(finished||token!==audioToken||muted)return;
  if(i>=lines.length){finishSpeech();return;}
  try{
   const u=new SpeechSynthesisUtterance(lines[i][0]);u.lang=lines[i][1];u.rate=.82;u.pitch=1.08;
   const available=speechSynthesis.getVoices(),v=available.find(v=>v.lang.toLowerCase()===u.lang.toLowerCase())||available.find(v=>v.lang.toLowerCase().startsWith(u.lang.slice(0,2)));
   if(v)u.voice=v;
   u.onend=()=>speakAt(i+1);u.onerror=finishSpeech;speechSynthesis.speak(u);
  }catch(e){finishSpeech()}
 };
 speakAt(0);return true;
}
function voice(file,lines,{wait=false,initial=false,done=null}={}){
 stopAudio();if(muted)return;const token=audioToken;
 $('nextBtn').disabled=wait;afterVoice=done?()=>{if(token===audioToken)done()}:null;
 voiceAudio.src='assets/'+file+'.mp3';
 voiceAudio.play().catch(error=>{
   if(token!==audioToken)return;
   $('nextBtn').disabled=false;
   if(initial&&error.name==='NotAllowedError'){$('startDialog').showModal();return}
   afterVoice=null;speakFallback(lines,{wait,done:done||(()=>{})})
 });
}
voiceAudio.addEventListener('ended',()=>{const callback=afterVoice;afterVoice=null;$('nextBtn').disabled=false;if(callback)callback()});
voiceAudio.addEventListener('error',()=>{$('nextBtn').disabled=false});
function askQuestion(initial=false){voice('question-short',[['Hewan apakah ini?','id-ID']],{initial})}
$('startVoiceBtn').onclick=()=>{$('startDialog').close();askQuestion()};
$('startSilentBtn').onclick=()=>{$('startDialog').close();muted=true;updateMute();save()};

function playRecording(a,{wait=false}={}){
 if(!hasSound(a)||muted)return;
 animalAudio.src='assets/'+a.id+'.mp3';animalAudio.dataset.animal=a.id;const token=audioToken;
 $('nextBtn').disabled=wait;
 animalAudio.play().then(()=>{if(token!==audioToken)return;document.querySelector('.sound-doodle').classList.add('playing');$('listenText').textContent='Sedang diputar';$('listenBtn').setAttribute('aria-pressed','true')}).catch(()=>{if(token===audioToken){$('nextBtn').disabled=false;$('status').textContent='Rekaman suara belum dapat diputar.'}});
}
function playSound(a){
 const wasPlaying=!animalAudio.paused&&animalAudio.dataset.animal===a.id;
 stopAudio();if(muted){muted=false;updateMute();save()}if(wasPlaying)return;
 if(hasSound(a))playRecording(a);
 else if($('collectionDialog').open)voice('correct-'+a.id,names(a));
}
animalAudio.addEventListener('ended',()=>{$('nextBtn').disabled=false;document.querySelector('.sound-doodle').classList.remove('playing');$('listenText').textContent=idleListen();$('listenBtn').setAttribute('aria-pressed','false')});
function updateMute(){$('muteIcon').textContent=muted?'🔇':'🔊';$('muteBtn').setAttribute('aria-label',muted?'Aktifkan suara':'Matikan suara');$('muteBtn').setAttribute('aria-pressed',String(muted))}
function updateCategoryCounts(){
 for(const key of Object.keys(worlds)){
  const list=worlds[key].sets.flat();
  $(key+'HomeCount').textContent=list.filter(a=>collected.has(a.id)).length+' dari '+list.length+' ditemukan';
 }
}
function updateSetSelector(){
 updateCategoryCounts();
 sets.forEach((list,i)=>{
 const btn=$('set'+(i+1)+'Btn');
 btn.classList.toggle('active',i===activeSet);
 btn.querySelector('.set-icon').textContent=worlds[activeCategory].icons[i];
 btn.querySelector('small').textContent=isExtraWorld()?worldMeta()[i].short:'11 hewan';
 btn.setAttribute('aria-label','Set '+(i+1)+(isExtraWorld()?': '+worldMeta()[i].label:'')+', '+list.length+' hewan');
 btn.setAttribute('aria-pressed',String(i===activeSet));
 $('set'+(i+1)+'Count').textContent=list.filter(a=>collected.has(a.id)).length+'/'+list.length;
 });
}
function progress(){
 const r=run();$('number').textContent=Math.min(r.index+1,r.ordered.length);$('total').textContent=r.ordered.length;$('score').textContent=r.score;
 $('progressBar').style.width=(r.score/r.ordered.length*100)+'%';document.querySelector('.progress-track').setAttribute('aria-valuenow',r.score);document.querySelector('.progress-track').setAttribute('aria-valuemax',r.ordered.length);updateSetSelector()
}
function showSolved(a){
 $('mysteryAnimal').classList.remove('silhouette');$('mysteryAnimal').setAttribute('aria-label',a.idName);$('mysteryMark').hidden=true;$('sparkles').classList.add('show');
 $('answerTitle').textContent='Kamu benar!';$('status').textContent='+1 bintang ⭐';$('status').className='success';setSoundPanel(a,true);
 $('options').querySelectorAll('button').forEach(el=>{el.disabled=true;el.classList.remove('wrong');if(el.dataset.id===a.id){el.classList.add('correct');const c=document.createElement('span');c.className='checkmark';c.textContent='✓';el.append(c)}else el.classList.add('inactive')});
 $('resultName').textContent=a.idName;$('englishName').textContent=a.en;$('result').hidden=false;$('nextBtn').innerHTML=(run().index===run().ordered.length-1?'Selesai':'Lanjut')+' <span aria-hidden="true">🐾</span>';
}
function render(announce=false){
 stopAudio();const r=run();progress();if(r.completed){showEnd();return}
 const a=currentAnimal();$('game').hidden=false;$('endCard').hidden=true;$('result').hidden=true;$('answerTitle').textContent='Pilih gambar yang cocok';$('status').textContent='';$('status').className='';$('mysteryMark').hidden=false;$('sparkles').classList.remove('show');
 const m=$('mysteryAnimal');setAnimal(m,a);m.classList.add('silhouette');m.setAttribute('aria-label','Siluet hewan misterius');
 setSoundPanel(a);
 if(!r.choices) r.choices=shuffle([a,...shuffle(sets[activeSet].filter(x=>x!==a)).slice(0,2)]);
 $('options').replaceChildren();
 r.choices.forEach((choice,i)=>{let b=document.createElement('button');b.className='option';b.type='button';b.setAttribute('aria-label','Gambar '+(i+1)+': '+choice.idName);b.dataset.id=choice.id;b.append(makeAnimal(choice));if(r.wrongIds.has(choice.id)){b.classList.add('wrong');b.disabled=true}b.addEventListener('click',()=>choose(choice,b));$('options').append(b)});
 if(r.solved)showSolved(a);
 else{if(r.wrongIds.size)$('status').textContent='Kamu salah! Ayo, coba lagi!';if(announce)askQuestion()}
}
function narration(a){
 const extra=a.water||a.flight;
 const after=extra&&hasSound(a)?()=>playRecording(a,{wait:true}):null;
 voice('correct-'+a.id,names(a),{wait:true,done:after});
}
function choose(a,b){
 const r=run();if(r.solved||b.disabled)return;
 if(a!==currentAnimal()){
 r.wrongIds.add(a.id);b.classList.add('wrong');b.disabled=true;$('status').textContent='Kamu salah! Ayo, coba lagi!';$('status').className='';voice('try-again',[['Kamu salah! Ayo, coba lagi!','id-ID']]);return;
 }
 r.solved=true;r.score++;collected.add(a.id);save();progress();showSolved(a);narration(a);confetti();
}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const colors=['#f3d35d','#76bd78','#a0d9df','#f7ac8c','#b5a8e8'];$('confetti').replaceChildren();for(let i=0;i<35;i++){let s=document.createElement('i');s.className='confetti-piece';s.style.left=Math.random()*100+'%';s.style.background=colors[i%colors.length];s.style.animationDelay=Math.random()*.35+'s';s.style.setProperty('--drift',(Math.random()*200-100)+'px');$('confetti').append(s)}setTimeout(()=>$('confetti').replaceChildren(),1900)}
function showEnd(){
 const r=run();$('game').hidden=true;$('endCard').hidden=false;$('endScore').textContent=r.score;$('endMessage').textContent='Kamu berhasil mengenali semua hewan di '+worlds[activeCategory].title+', Set '+(activeSet+1)+'.';$('endAnimals').replaceChildren(...r.ordered.map(a=>makeAnimal(a)));$('otherSetBtn').textContent='Main Set '+(((activeSet+1)%sets.length)+1)
}
function finish(){stopAudio();run().completed=true;showEnd();voice('finished',[['Hebat! Kamu sudah menyelesaikan petualangan hari ini!','id-ID']]);confetti()}
function newGame(){worldRuns[activeCategory][activeSet]=createRun(activeCategory,activeSet,false);render(true);window.scrollTo({top:0,behavior:'smooth'})}
function switchSet(i){if(activeSet===i)return;activeSet=i;lastSet[activeCategory]=i;render(true);preloadNextSet()}
function selectCategory(category){
 if(!worlds[category]||category===activeCategory)return;
 stopAudio();
 activeCategory=category;sets=worlds[category].sets;activeSet=lastSet[category];
 document.body.classList.toggle('water-mode',category==='water');
 document.body.classList.toggle('flight-mode',category==='flight');
 $('categoryHome').hidden=true;$('playArea').hidden=false;$('collectionsBtn').hidden=false;
 $('categoryTitle').textContent=worlds[category].title.toUpperCase();
 $('introDesc').textContent=isExtraWorld()?'Lihat bentuknya, dengarkan suaranya jika tersedia, lalu tebak!':'Lihat bentuknya, dengarkan suaranya, lalu tebak!';
 $('listenBtn').setAttribute('aria-label','Dengarkan suara hewan');
 $('replayBtn').setAttribute('aria-label','Putar ulang jawaban dan suara hewan jika tersedia');
 document.querySelectorAll('.category-btn').forEach(el=>{el.classList.toggle('active',el.dataset.category===category);el.setAttribute('aria-pressed',String(el.dataset.category===category))});
 render(true);preloadNextSet();
}
function goHome(){
 stopAudio();activeCategory=null;document.body.classList.remove('water-mode','flight-mode');
 $('categoryHome').hidden=false;$('playArea').hidden=true;$('collectionsBtn').hidden=true;updateCategoryCounts();window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-category]').forEach(el=>el.addEventListener('click',()=>selectCategory(el.dataset.category)));
$('homeBtn').addEventListener('click',e=>{e.preventDefault();goHome()});
function showCollection(){
 if(!activeCategory)return;
 const animals=activeAnimalList();
 $('collectionTitle').textContent='Koleksi '+worlds[activeCategory].title;
 $('landCredits').hidden=isExtraWorld();$('clueCredits').hidden=!isExtraWorld();
 const credits=$('extraSoundCredits');credits.replaceChildren();
 if(isExtraWorld()){for(const a of animals){const source=animalSoundSources[a.id];if(!source)continue;const row=document.createElement('li');const link=document.createElement('a');link.href=source.page;link.target='_blank';link.rel='noopener noreferrer';link.textContent=a.idName;row.append(link,': '+source.artist+' (');if(source.license_url){const lic=document.createElement('a');lic.href=source.license_url;lic.target='_blank';lic.rel='noopener noreferrer';lic.textContent=source.license;row.append(lic)}else row.append(source.license);row.append('). '+(source.note||''));credits.append(row)}}
 $('collectionCount').textContent=animals.filter(a=>collected.has(a.id)).length+' dari '+animals.length+' hewan ditemukan';
 const container=$('collectionGrid');container.replaceChildren();
 sets.forEach((list,i)=>{
 const group=document.createElement('section');group.className='collection-group';
 const h=document.createElement('h3');h.textContent='Set '+(i+1)+(isExtraWorld()?' · '+worldMeta()[i].label:'');
 const count=document.createElement('small');count.textContent=list.filter(a=>collected.has(a.id)).length+' / '+list.length+' hewan';h.append(count);group.append(h);
 const grid=document.createElement('div');grid.className='collection-grid';
 list.forEach(a=>{const found=collected.has(a.id),el=document.createElement('button');el.className='collection-item'+(found?'':' locked');el.append(makeAnimal(a,found?'':'silhouette'));
 const label=document.createElement('div');label.textContent=found?a.idName:'?';el.append(label);const sub=document.createElement('small');sub.textContent=found?a.en:'Belum ditemukan';el.append(sub);el.disabled=!found;el.setAttribute('aria-label',found?(hasSound(a)?'Dengar suara ':'Dengar nama ')+a.idName:'Hewan belum ditemukan');if(found)el.onclick=()=>playSound(a);grid.append(el)});
 group.append(grid);container.append(group);
 });
 $('collectionDialog').showModal()
}
$('listenBtn').onclick=()=>playSound(currentAnimal());$('helpBtn').onclick=()=>{if(muted){muted=false;save();updateMute()}isExtraWorld()?voice('question-short',[['Hewan apakah ini?','id-ID']]):voice('question',[['Hewan apakah ini? Dengarkan suaranya, lalu pilih gambar yang cocok.','id-ID']])};
$('replayBtn').onclick=()=>{if(muted){muted=false;save();updateMute()}narration(currentAnimal())};
$('muteBtn').onclick=()=>{muted=!muted;if(muted)stopAudio();updateMute();save()};
$('nextBtn').onclick=()=>{const r=run();if(!r.solved||$('nextBtn').disabled)return;if(r.index+1>=r.ordered.length)finish();else{r.index++;r.solved=false;r.choices=null;r.wrongIds=new Set();render(true)}};
$('againBtn').onclick=newGame;
sets.forEach((_,i)=>$('set'+(i+1)+'Btn').onclick=()=>switchSet(i));$('otherSetBtn').onclick=()=>switchSet((activeSet+1)%sets.length);
$('collectionsBtn').onclick=showCollection;$('endCollectionBtn').onclick=showCollection;$('scoreBtn').onclick=showCollection;
const closeCollection=()=>{stopAudio();$('collectionDialog').close()};$('closeCollection').onclick=closeCollection;$('closeBottom').onclick=closeCollection;$('collectionDialog').addEventListener('cancel',stopAudio);
updateMute();updateCategoryCounts();
setAnimal($('landPreview'),set1Animals[4]);setAnimal($('landPreview2'),set2Animals[0]);
setAnimal($('waterPreview'),waterSets[3][1]);setAnimal($('waterPreview2'),waterSets[1][2]);
setAnimal($('flightPreview'),flightSets[1][4]);setAnimal($('flightPreview2'),flightSets[0][3]);
// Only load the next set in the current world; avoid downloading twelve large
// sprite sheets at startup, especially on a phone.
const prefetched=new Set();
function preloadNextSet(){
 const i=((activeSet+1)%sets.length)+1;
 const path=activeCategory==='flight'?'assets/animals-flight-'+i+'.png':activeCategory==='water'?'assets/animals-water-'+i+'.png':i===1?'assets/animals.png':'assets/animals-set'+i+'.png';
 if(prefetched.has(path))return;
 prefetched.add(path);const sprite=new Image();sprite.src=path;
}
