// Photo memes for offline use. Free-licence photos from Wikimedia Commons, saved once on each device; our own Tamil lines.
(()=>{
// [group, photo, focus, licence, photographer, top line, bottom line]
const T=[
[0,'d/de/Sleeping_dog_98a.jpg','50% 50%','CC BY-SA 3.0','Waugsberg','ஜிம்முக்கு போறேன்னு சொன்னியே…','கனவுல போயிட்டு வந்துட்டியா?'],
[0,'d/de/Macaca_fascicularis_in_Tarutao_National_Marine_Park.jpg','50% 50%','CC BY-SA 2.0','Rushen, Thai National Parks','நீ ஒர்க்அவுட் பண்ணுவேன்னு சொன்னப்ப…','நான் சிரிச்ச சிரிப்பு இது!'],
[0,'5/56/Fat_Brown_Tabby_Cat.jpg','50% 40%','CC0','Panini!','இன்னைக்கு என்ன சாக்கு?','சொல்லு, கேக்குறேன்!'],
[0,'f/f6/Orangutan_in_S%C3%A3o_Paulo_Zoo.jpg','40% 50%','CC0','Wilfredo Rodríguez','மறுபடியும் லீவா?','ஐயோ, என்னால பாக்க முடியல!'],
[0,'e/ed/Water_buffalo_head%2C_close_view%2C_Collombey-Muraz%2C_Valais.jpg','50% 50%','CC BY-SA 4.0','Christian David','எருமை சொல்லுது…','“வா மச்சி, நீ நம்ம கூட்டம்தான்!”'],
[0,'3/34/Mr._Goatee%27s_Tongue_-_3067341182.jpg','50% 50%','CC BY 2.0','OakleyOriginals','டயட் நாளையில இருந்து…','அந்த “நாளை” எப்ப வரும்?'],
[0,'b/b2/Djungarian_hamster_%C5%9Awir_eating_pumpkin_seed.JPG','50% 50%','CC BY 3.0','Mar lena','ஒர்க்அவுட் பண்ண நேரம் இல்ல…','சாப்பிட மட்டும் நேரம் இருக்கு!'],
[0,'f/fa/Camel_face_close-up_%2839117085331%29.jpg','50% 50%','CC0','Slon Pics','ஒட்டகம் கூட பாலைவனத்துல நடக்குது…','நீ இன்னும் படுத்திருக்க!'],
[1,'c/cb/Baby_Desert_Tortoise_Walking_%2815490143732%29.jpg','50% 50%','Public domain','Joshua Tree National Park','ஆமை வேகம்தான்…','ஆனா ரேஸ்ல ஆமைதான் ஜெயிச்சுது!'],
[1,'e/e9/Llama_face_closeup.jpg','50% 50%','CC BY-SA 3.0','Gavin Schaefer','ஒரு ஸ்டாரா?','சரி, ஆரம்பம் நல்லாதான் இருக்கு!'],
[1,'8/8d/Pug_dog_nose_face_detail.JPG','50% 50%','CC BY-SA 3.0','Jina Lee','பாதியில விட்டுட்டியே…','நாளைக்கு முழுசா முடிச்சிடு!'],
[1,'c/cf/Two-toed_sloth_hanging_from_tree_-_DPLA_-_aec5478803d5e4b09b621d72f55b4755.jpg','50% 80%','CC BY-SA 4.0','Warren Garst','சும்மா தொங்கிட்டு இருந்தா போதாது…','இன்னும் கொஞ்சம் வேகம் வேணும்!'],
[1,'0/00/Snails_and_slugs_at_night_in_Dnipro_by_baby-bear.org_Natalka-Ukraine.jpg_02.jpg','50% 45%','CC BY 4.0','Natalka Ukraine','மெதுவா வந்தாலும்…','வந்துட்டல்ல, அது போதும்!'],
[2,'b/bf/Picography-dog-jumping-wall-sm-1.jpg','50% 60%','CC0','Picography','இன்னும் கொஞ்சம் தள்ளு…','மூணாவது ஸ்டார் வந்துடும்!'],
[2,'5/55/Dog_Jump.jpg','50% 50%','CC BY-SA 2.0','Jerry Reynolds','ஸ்பீடு ஏறிடுச்சு!','இன்னும் ஒரே ஒரு ஸ்டார்தான்!'],
[2,'e/e5/Eastern_gray_squirrel_standing.jpg','50% 35%','CC BY-SA 4.0','Msz2001','பரவாயில்லையே…','உன்கிட்ட திறமை இருக்கு!'],
[2,'d/d7/Bonnet_macaque_with_bamboo_flower_on_its_face_from_anaimalai_hills_JEG7410.jpg','50% 45%','CC BY-SA 4.0','P Jeganathan','நல்லாதான் பண்ணியிருக்க…','ஆனா முழுசா பண்ணலையே!'],
[2,'c/c0/Close_up_to_the_camel_face.jpg','50% 50%','CC BY-SA 4.0','Mahmoud1910','அட அட அட!','ரெண்டு ஸ்டாரா? கலக்குற போ!'],
[3,'0/0b/The_Roar_%28179056061%29.jpeg','50% 50%','CC BY-SA 3.0','Georg Botz','மூணு ஸ்டார்!','சிங்கம் களத்துல இறங்கிடுச்சு!'],
[3,'6/63/Coco_the_beagle_wearing_sunglasses.jpg','50% 50%','CC BY-SA 4.0','Slyronit','ஒர்க்அவுட் முடிஞ்சுது…','இனி நம்ம ஸ்டைலே வேற!'],
[3,'6/63/Young_gorilla_drumming_chest_%283956000911%29.jpg','50% 22%','CC BY-SA 2.0','Sander van der Wel','இது உடம்பா…','இல்ல இரும்பா?'],
[3,'f/f6/Cheetah_chase.jpg','50% 50%','CC BY-SA 3.0','Hein waschefort','வேற லெவல்!','உன்னை நிறுத்தவே முடியாது!'],
[3,'6/6f/Pug_-_1_year_Old.jpg','60% 50%','CC BY-SA 3.0','Augustus Binu','தொப்பை கிளம்பிடுச்சு…','இனிமே திரும்பி வராது!'],
[3,'3/38/The_Laughing_Horse_%283737984651%29.jpg','30% 50%','CC BY-SA 2.0','Helgi Halldórsson','சந்தோஷம் தாங்கல!','இன்னைக்கு கலக்கிட்ட போ!']
];
// more templates for the meme maker, with a suggested line
const X=[
[0,'a/af/Cat_Yawning_2.jpg','50% 45%','CC BY-SA 4.0','Akira 001','“நாளைக்கு கண்டிப்பா வருவேன்!”','இதை கேட்டு எனக்கு வந்த சிரிப்பு!'],
[0,'4/4f/Jeepers_creepers%2C_where%27d_you_get_those_peepers%3F_Jeepers_creepers%2C_where%27d_you_get_those_eyes%3F_%288109036116%29.jpg','50% 50%','CC BY 2.0','Trish Hamme','எனக்கு எல்லாம் தெரியும்…','நீ இன்னைக்கு லீவு போட்டுட்ட!'],
[0,'e/eb/Male_Orangutan.jpg','50% 30%','CC BY-SA 2.0','Jim Bowen','உடம்பு வலிக்குதுன்னு சொன்னான்…','ஆனா ஒர்க்அவுட்டே பண்ணல!'],
[0,'8/83/Bonnet_Macaque_Eating_Banana.jpg','50% 35%','CC BY-SA 3.0','Augustus Binu','எல்லாரும் ஒர்க்அவுட் பண்றாங்க…','நான் வாழைப்பழம் சாப்பிடுறேன்!'],
[0,'6/6b/Thinking_monkey.jpg','50% 45%','CC BY-SA 4.0','Charles R. Benedict','ஏன் வரல?','உண்மையை சொல்லு!'],
[0,'8/86/Basset_Hound_face_close-up.jpg','50% 40%','CC BY 2.0','Pedro Simões','உன்னை நம்பி வந்தேன்…','இப்படி ஏமாத்திட்டியே!'],
[0,'a/ae/%22Pretty_Face_bulldog_continental_2021.jpg%22.jpg','50% 25%','CC BY-SA 4.0','Loghan Despres','நான் கோவமா இல்ல…','ஆனா நாளைக்கு வரணும்!'],
[0,'5/53/Sleeping_cate.jpg','50% 50%','CC BY-SA 4.0','Ambika fast food','அஞ்சு நிமிஷம் படுத்துட்டு வரேன்…','அஞ்சு மணி நேரம் ஆச்சு!'],
[0,'3/34/Sa-sleeping-koala.JPG','50% 30%','CC BY-SA 3.0','Sanjay ach','தூக்கம் முக்கியம்தான்…','அதுக்காக நாள் முழுக்கவா?'],
[0,'7/75/Sleeping_Red_Panda_%2823214000449%29.jpg','50% 50%','CC0','Mathias Appel','இன்னைக்கு ரெஸ்ட்…','நேத்தும் ரெஸ்ட், நாளைக்கும் ரெஸ்ட்!'],
[0,'7/79/Face_of_goat_upclose.jpg','50% 50%','CC BY 2.0','jsnsndr','என்ன பாக்குற?','போய் ஒர்க்அவுட் பண்ணு!'],
[0,'1/1a/View_of_a_seal_lying_on_the_beach_-_geograph.org.uk_-_7679988.jpg','50% 50%','CC BY-SA 2.0','Robert Lamb','சோபாவே சொர்க்கம்…','எழுந்திரு மச்சி!'],
[0,'9/97/Meerkat_%28Suricata_suricatta%29_sentinel_%2854759285773%29.jpg','50% 20%','CC BY-SA 4.0','Bernard Dupont','எப்ப வருவான்னு பாத்துட்டு இருக்கேன்…','இன்னும் ஆளைக் காணோம்!'],
[0,'9/9b/Cat_crying.jpg','50% 50%','CC BY-SA 3.0','Diego Grez','ஐயோ அம்மா!','மறுபடியும் லீவு போட்டுட்டாங்க!'],
[1,'5/5f/Thinking_Orangutan.jpg','50% 50%','CC BY 4.0','Ashley98lee','யோசிச்சு பாரு…','இன்னும் கொஞ்சம் பண்ணியிருக்கலாம்!'],
[1,'e/e7/Boss%2C_prawie_owczarek_belgijski_Malinois_%282007-11-04%29_1.jpg','50% 40%','CC BY-SA 4.0','Olgierd Rudak','என்ன சொல்ற?','ஒரு ஸ்டார் மட்டும்தானா?'],
[1,'a/a9/Hippopotamus_in_the_Zambezi.jpg','60% 50%','CC BY-SA 4.0','Bernard Gagnon','வாயில மட்டும் பெருசா பேசுற…','ஒர்க்அவுட் கொஞ்சம்தான் பண்ணியிருக்க!'],
[1,'5/58/Ostrich_2025.jpg','50% 50%','CC BY-SA 4.0','Adhish dulal','தலையை மண்ணுல புதைக்காத…','நாளைக்கு முழுசா பண்ணு!'],
[2,'c/c2/Alerted_Cat_%28117884479%29.jpeg','60% 50%','CC BY 3.0','Ashkan Baharlooe','என்னது?','ரெண்டு ஸ்டாரா!'],
[2,'5/54/Pomsky_Dog_Breed_-_Pomeranian_Husky_Mix.jpg','50% 50%','CC BY-SA 4.0','Paulconwall','நல்லா பண்ணியிருக்க…','எனக்கு பெருமையா இருக்கு!'],
[2,'4/41/Unstriped_Ground_Squirrel_%28Xerus_rutilus%29_%287667302488%29.jpg','30% 40%','CC BY-SA 2.0','Bernard Dupont','கொஞ்சம் கொஞ்சமா…','பெரிய மாற்றம் வரும்!'],
[2,'5/56/Orange_rooster_crowing.jpg','50% 25%','CC BY-SA 4.0','GrinningIodize','எழுந்திரு, எழுந்திரு!','இன்னும் ஒரு ஸ்டார் பாக்கி!'],
[3,'8/84/Aviators_performs_medevac_training%2C_military_working_dogs_climb_to_new_heights_150724-A-AB123-004.jpg','50% 50%','Public domain','Ardian Nrecaj','மிஷன் முடிஞ்சுது!','அடுத்த நாளுக்கு ரெடி!'],
[3,'2/2c/African_Elephant_%28Loxodonta_africana%29_calf_running_to_the_waterhole_..._%2832350691695%29.jpg','50% 50%','CC BY-SA 2.0','Bernard Dupont','யானை பலம் வந்துடுச்சு!','இனி யாராலும் தடுக்க முடியாது!'],
[3,'7/73/2019-03-03_Chinstrap_penguin_on_Barrientos_Island%2C_Antarctica.jpg','50% 40%','CC BY-SA 4.0','Gordon Leggett','நடந்து வர்றது யாரு?','மூணு ஸ்டார் வாங்கின ஆளு!']
];
const A=[...T,...X];
const url=f=>`https://thumb.wikimedia.org/wikipedia/commons/thumb/${f}/500px-${f.split('/').pop()}`,by=[0,1,2,3].map(l=>A.filter(t=>t[0]===l)),pic=new Map();
let busy=0;
const load=async L=>{L=Array.isArray(L)?L:A;if(busy||!('caches' in window))return;busy=1;try{const c=await caches.open('wk-photos');for(const t of L){if(pic.has(t[1]))continue;let r=await c.match(url(t[1]));if(!r&&navigator.onLine)try{const x=await fetch(url(t[1]),{referrerPolicy:'no-referrer'});if(x.ok&&/^image/.test(x.headers.get('content-type'))){await c.put(url(t[1]),x.clone());r=x}}catch{}if(r)pic.set(t[1],URL.createObjectURL(await r.blob()))}}catch{}busy=0};
load();addEventListener('online',load);
window.TOONS=by.map(a=>a.length);window.photosReady=()=>pic.size;
// the meme for this day; a photo that is not saved yet is passed over. None saved: '' and the app shows the text line
const esc=q=>String(q).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const card=(t,x,y)=>`<figure class="toon"><figcaption>${esc(x)}</figcaption><img src="${pic.get(t[1])}" alt="" style="object-position:${t[2]}"><figcaption>${esc(y)}</figcaption></figure><p class="cred"><a href="https://commons.wikimedia.org/wiki/File:${t[1].split('/').pop()}" target="_blank" rel="noopener">Photo: ${t[4]}, ${t[3]}, cropped</a></p>`;
window.MADE=[];
window.toon=(L,n)=>{const a=[...MADE.filter(m=>m.g===L).map(m=>[A.find(t=>t[1]===m.f),m.x,m.y]),...by[L].map(t=>[t,t[5],t[6]])].filter(m=>m[0]&&pic.has(m[0][1]));return a.length?card(...a[n%a.length]):''};
window.TPL={all:()=>A.map(t=>({f:t[1],g:t[0],x:t[5],y:t[6],u:pic.get(t[1])||'',pos:t[2]})),load:async()=>{while(busy)await new Promise(r=>setTimeout(r,200));await load(A)},card:(f,x,y)=>{const t=A.find(t=>t[1]===f);return t&&pic.has(f)?card(t,x,y):''}};
})();
