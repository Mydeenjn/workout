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
const url=f=>`https://thumb.wikimedia.org/wikipedia/commons/thumb/${f}/500px-${f.split('/').pop()}`,by=[0,1,2,3].map(l=>T.filter(t=>t[0]===l)),pic=new Map();
let busy=0;
const load=async()=>{if(busy||!('caches' in window))return;busy=1;try{const c=await caches.open('wk-photos');for(const t of T){if(pic.has(t[1]))continue;let r=await c.match(url(t[1]));if(!r&&navigator.onLine)try{const x=await fetch(url(t[1]),{referrerPolicy:'no-referrer'});if(x.ok&&/^image/.test(x.headers.get('content-type'))){await c.put(url(t[1]),x.clone());r=x}}catch{}if(r)pic.set(t[1],URL.createObjectURL(await r.blob()))}}catch{}busy=0};
load();addEventListener('online',load);
window.TOONS=by.map(a=>a.length);window.photosReady=()=>pic.size;
// the photo for this day; if it is not saved yet, the next saved one; none saved: '' and the app shows the text line
window.toon=(L,n)=>{const a=by[L];for(let i=0;i<a.length;i++){const[,f,pos,li,who,x,y]=a[(n+i)%a.length],u=pic.get(f);if(u)return`<figure class="toon"><figcaption>${x}</figcaption><img src="${u}" alt="" style="object-position:${pos}"><figcaption>${y}</figcaption></figure><p class="cred"><a href="https://commons.wikimedia.org/wiki/File:${f.split('/').pop()}" target="_blank" rel="noopener">Photo: ${who}, ${li}, cropped</a></p>`}return''};
})();
