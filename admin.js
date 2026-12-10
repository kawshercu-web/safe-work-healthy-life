let data=window.SWHL_DEFAULT_CONTENT||{courses:[],videos:[]};
let activeTab='courses';
let hasSaved=false;
try{const saved=localStorage.getItem('swhl-content');if(saved){data=JSON.parse(saved);hasSaved=true;}}catch{}
const list=document.getElementById('item-list');
function persist(message='পরিবর্তন এই ব্রাউজারে সেভ হয়েছে।'){localStorage.setItem('swhl-content',JSON.stringify(data));document.getElementById('save-status').textContent=message;updateCounts();}
function updateCounts(){document.getElementById('course-count').textContent=(data.courses||[]).length;document.getElementById('video-count').textContent=(data.videos||[]).length;}
function esc(v){return String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function field(label,key,value,full=false,multiline=false){return `<label class="field ${full?'full':''}">${label}${multiline?`<textarea data-key="${key}">${esc(value)}</textarea>`:`<input data-key="${key}" value="${esc(value)}">`}</label>`;}
function render(){
  updateCounts();
  const isCourse=activeTab==='courses';
  document.getElementById('list-title').textContent=isCourse?'কোর্স মডিউল':'YouTube ভিডিও';
  document.getElementById('list-subtitle').textContent=isCourse?'নাম, বর্ণনা এবং কোর্সের লিংক আপডেট করুন।':'শিরোনাম, YouTube ভিডিও ID ও বিভাগ সম্পাদনা করুন।';
  document.getElementById('add-item').textContent=isCourse?'＋ নতুন কোর্স':'＋ নতুন ভিডিও';
  const rows=data[activeTab]||[];
  list.innerHTML=rows.map((item,index)=>{
    const title=isCourse?(item.titleBn||item.titleEn):`${item.titleBn||item.titleEn} · ${item.videoId||''}`;
    const fields=isCourse
      ?field('কোর্সের নাম · বাংলা','titleBn',item.titleBn)+field('Course title · English','titleEn',item.titleEn)+field('বর্ণনা · বাংলা','descBn',item.descBn,true,true)+field('Description · English','descEn',item.descEn,true,true)+field('ভর্তির / তথ্যের লিংক','url',item.url,true)+field('পাঠ সংখ্যা','lessons',item.lessons)+field('লেভেল · বাংলা','levelBn',item.levelBn)+field('Level · English','levelEn',item.levelEn)+field('কার্ডের ট্যাগ · বাংলা','captionBn',item.captionBn)+field('Card caption · English','captionEn',item.captionEn)+field('কার্ড থিম (visual-1/2/3)','theme',item.theme)+field('চিহ্ন','symbol',item.symbol)
      :field('ভিডিওর শিরোনাম · বাংলা','titleBn',item.titleBn)+field('Video title · English','titleEn',item.titleEn)+field('YouTube video ID','videoId',item.videoId)+field('বিভাগ · বাংলা','categoryBn',item.categoryBn)+field('Category · English','categoryEn',item.categoryEn)+field('সময় (যেমন 4:05)','duration',item.duration);
    return `<article class="item-card" data-index="${index}"><div class="item-top"><div><small>${isCourse?'COURSE MODULE':'YOUTUBE VIDEO'} ${String(index+1).padStart(2,'0')}</small><h3>${esc(title)}</h3></div></div><div class="fields">${fields}</div><div class="actions"><button class="delete" data-action="delete">মুছুন</button><button data-action="save">পরিবর্তন সেভ করুন</button></div></article>`;
  }).join('');
  if(!rows.length)list.innerHTML='<p class="notice">এখনো কোনো আইটেম নেই। “নতুন” বোতাম দিয়ে যোগ করুন।</p>';
}
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{activeTab=btn.dataset.tab;document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t===btn));render();}));
document.getElementById('add-item').addEventListener('click',()=>{
 if(activeTab==='courses')data.courses.push({titleBn:'নতুন কোর্স',titleEn:'New course',descBn:'',descEn:'',levelBn:'প্রাথমিক স্তর',levelEn:'Beginner',lessons:1,url:'https://www.youtube.com/@SafeWorkHealthyLife/videos',theme:'visual-1',symbol:'✳',captionBn:'',captionEn:''});
 else data.videos.push({titleBn:'নতুন ভিডিও',titleEn:'New video',videoId:'',categoryBn:'',categoryEn:'',duration:''});
 persist('নতুন আইটেম যোগ হয়েছে। তথ্য পূরণ করে সেভ করুন।');render();window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
});
list.addEventListener('click',event=>{
 const button=event.target.closest('button[data-action]');if(!button)return;
 const card=button.closest('.item-card'),index=Number(card.dataset.index),action=button.dataset.action;
 if(action==='delete'){data[activeTab].splice(index,1);persist('আইটেম মুছে এই ব্রাউজারে সেভ হয়েছে।');render();return;}
 const item={};card.querySelectorAll('[data-key]').forEach(input=>item[input.dataset.key]=input.value.trim());
 if(activeTab==='courses')item.lessons=Number(item.lessons)||0;
 data[activeTab][index]=item;persist('পরিবর্তন এই ব্রাউজারে সেভ হয়েছে।');render();
});
document.getElementById('export').addEventListener('click',()=>{
 const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='content.json';link.click();URL.revokeObjectURL(url);document.getElementById('save-status').textContent='content.json ডাউনলোড হয়েছে। প্রকাশ করতে GitHub-এ ফাইলটি আপলোড করুন।';
});
async function loadPublishedContent(){
 if(!hasSaved&&location.protocol!=='file:')try{const response=await fetch('content.json');if(response.ok)data=await response.json();}catch{}
 render();
}
loadPublishedContent();

