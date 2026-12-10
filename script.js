const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuButton) menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('is-open', !open);
});
if (nav && menuButton) nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false');
}));

const phrasePairs = [
 ['নিরাপত্তা জ্ঞান সবার জন্য · বাংলায় শিখুন, কাজে লাগান','Safety knowledge for everyone · Learn it, use it'],
 ['কোর্স','Courses'],['শেখার পথ','Learning path'],['আমাদের কথা','About'],['প্রশ্নোত্তর','FAQ'],['চ্যানেল দেখুন','Visit channel'],
 ['নিরাপদ কাজ','Safe work'],['হোক ','becomes '],['প্রতিদিনের','everyday'],['অভ্যাস।','practice.'],
 ['কর্মক্ষেত্রের স্বাস্থ্য ও নিরাপত্তা নিয়ে বাস্তব জীবনে কাজে লাগে এমন শিক্ষা—সহজ বাংলায়, ছোট ছোট মডিউলে।','Practical workplace health and safety learning in clear language, organized into short modules.'],
 ['কোর্স ঘুরে দেখুন','Explore courses'],['YouTube-এ ফ্রি ভিডিও','Free videos on YouTube'],['শেখা শুরু করুন আজই','Start learning today'],['শেখা শুরু করুন','Start learning'],['নিজের সময়ে · নিজের গতিতে','On your schedule · At your own pace'],
 ['ঝুঁকি চিনুন','Spot the risk'],['কাজ শুরুর আগে','Before work begins'],['সুস্থ থাকুন','Stay healthy'],['কাজ ও জীবনে','At work and in life'],['একটি নিরাপদ সিদ্ধান্ত','One safe decision'],['বদলে দিতে পারে সবকিছু।','can change everything.'],
 ['নিরাপত্তা দিয়ে শুরু','Start with safety'],['SCROLL TO EXPLORE','SCROLL TO EXPLORE'],
 ['ঝুঁকি মূল্যায়ন','Risk assessment'],['অগ্নি নিরাপত্তা','Fire safety'],['স্বাস্থ্য ও সুস্থতা','Health & wellbeing'],['জরুরি প্রস্তুতি','Emergency readiness'],['নিরাপদ কাজের সংস্কৃতি','Safety culture'],
 ['01 / শেখার অভিজ্ঞতা','01 / THE LEARNING EXPERIENCE'],['জটিল নিয়ম নয়।','No complicated rules.'],['কাজের সময় মনে থাকে','Learning that stays with you'],['এমন শিক্ষা।','when it matters.'],
 ['নিরাপত্তা প্রশিক্ষণ তখনই কাজে লাগে, যখন শেখা বিষয়টি কর্মক্ষেত্রে প্রয়োগ করা যায়। তাই প্রতিটি মডিউল সাজানো হয়েছে বাস্তব উদাহরণ, সহজ ব্যাখ্যা এবং করণীয় দিয়ে।','Safety training works when people can use it on the job. Each module combines real examples, clear explanations and practical actions.'],['আমাদের শেখার পদ্ধতি','How we teach'],
 ['সহজ বাংলায়','In clear language'],['কঠিন বিষয়ও পরিষ্কার, পরিচিত ভাষায়।','Complex topics explained in familiar words.'],['বাস্তব উদাহরণ','Real examples'],['চেনা কাজের পরিস্থিতি থেকে শেখা।','Learn from situations you recognize.'],['নিজের গতিতে','At your own pace'],['ছোট পাঠ, সুবিধামতো সময়ে শেষ করুন।','Short lessons you can finish when it suits you.'],
 ['02 / কোর্স লাইব্রেরি','02 / COURSE LIBRARY'],['কাজের জন্য','Knowledge for'],['যে জ্ঞান দরকার।','safer work.'],['প্রতিটি কোর্সের বিবরণ ও মূল্য','Course details and pricing'],['শিগগিরই এখানে যোগ হবে।','will be added here soon.'],
 ['03 / আপনার শেখার পথ','03 / YOUR LEARNING PATH'],['জানুন।','Understand.'],['প্রয়োগ করুন।','Apply it.'],['নিরাপদে ফিরুন।','Return home safe.'],['একটি মডিউল থেকে শুরু করে আপনার কাজের জন্য প্রয়োজনীয় বিষয়গুলো ধাপে ধাপে শিখুন।','Start with one module and build the knowledge your work calls for, step by step.'],
 ['আপনার কাজ বুঝুন','Understand your work'],['কাজের ধরন ও সম্ভাব্য ঝুঁকি সম্পর্কে ধারণা নিন।','Learn about the task and the risks it may involve.'],['প্রয়োজনীয় মডিউল বাছুন','Choose relevant modules'],['আপনার ভূমিকা অনুযায়ী শেখার বিষয় নির্বাচন করুন।','Choose topics that match your role.'],['শিখুন, কাজে লাগান','Learn and put it to work'],['পাঠ শেষে চেকলিস্ট দিয়ে শেখা বিষয়টি প্রয়োগ করুন।','Use the checklist to apply what you learned.'],
 ['ফ্রি ভিডিও · YOUTUBE','FREE VIDEOS · YOUTUBE'],['দেখে শিখুন।','Watch and learn.'],['নিরাপদে কাজ করুন।','Work safely.'],['Safe Work Healthy Life চ্যানেলে ভিডিও ও নতুন শেখার আপডেট দেখুন।','Watch videos and follow new learning updates on the Safe Work Healthy Life channel.'],['চ্যানেলে যান','Go to channel'],
 ['04 / সাধারণ প্রশ্ন','04 / COMMON QUESTIONS'],['জানতে চান','Have more'],['আরও কিছু?','questions?'],['কোর্সগুলো কি বাংলায় হবে?','Are the courses in Bengali?'],['হ্যাঁ, এই ওয়েবসাইটের পরিকল্পিত কোর্স অভিজ্ঞতা বাংলা ভাষাভিত্তিক। প্রকাশের আগে প্রতিটি কোর্সের ভাষা ও উপকরণের বিবরণ নিশ্চিত করুন।','Yes, this course experience is planned around Bengali. Confirm each course language and materials before publishing.'],['আমি কীভাবে কোর্সে ভর্তি হব?','How can I enroll?'],['কোর্সের প্রকৃত মূল্য, পেমেন্ট পদ্ধতি ও ভর্তি লিংক যোগ করার পর এই পাতার বোতামগুলো ভর্তি পাতায় যুক্ত করা যাবে।','Once you add the real price, payment method and enrollment link, connect the buttons on this page to enrollment.'],['কোর্স শেষে সার্টিফিকেট পাব?','Will I receive a certificate?'],['সার্টিফিকেটের ব্যবস্থা এখনো নিশ্চিত নয়। চালু করলে কোর্সের বিবরণে শর্ত ও প্রদান পদ্ধতি লিখুন।','Certificates are not confirmed yet. If offered, add the conditions and delivery details to the course description.'],
 ['আপনার পরের পদক্ষেপ','YOUR NEXT STEP'],['একটি পছন্দ','one choice'],['দিয়ে শুরু।','is where it starts.'],['কোর্স দেখুন','View courses'],['নিরাপদ কাজ · সুস্থ জীবন · সবার জন্য শেখা','Safe work · Healthy life · Learning for everyone'],['যোগাযোগ ও সহায়তা','Contact & support'],['© 2026 Safe Work Healthy Life · পরিচিতিমূলক ওয়েবসাইট','© 2026 Safe Work Healthy Life · Course website']
];
let language = localStorage.getItem('swhl-language') || 'bn';
function translatePage(next) {
  const toEnglish = next === 'en';
  const replacements = (toEnglish ? phrasePairs : phrasePairs.map(([bn,en])=>[en,bn])).sort((a,b)=>b[0].length-a[0].length);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node=>{let value=node.nodeValue; for(const [from,to] of replacements) if(value.includes(from)) value=value.split(from).join(to); node.nodeValue=value;});
  document.documentElement.lang=next;
  const toggle=document.getElementById('language-toggle'); if(toggle) toggle.textContent=toEnglish?'বাংলা':'EN';
  document.querySelectorAll('[data-i18n-pair]').forEach(el=>{const [en,bn]=el.dataset.i18nPair.split('|');el.textContent=toEnglish?en:bn;});
  const closingHeadline=document.getElementById('closing-headline');
  if(closingHeadline)closingHeadline.innerHTML=toEnglish?'A safer workplace<br><em>starts with one choice.</em>':'নিরাপদ কাজ<br><em>একটি পছন্দ</em><br>দিয়ে শুরু।';
  document.title=toEnglish?'Safe Work Healthy Life — Safe work, healthy life':'Safe Work Healthy Life — নিরাপদ কাজ, সুস্থ জীবন';
  const description=document.querySelector('meta[name="description"]');
  if(description)description.content=toEnglish?'Practical workplace health and safety learning in Bengali and English.':'কর্মক্ষেত্রের নিরাপত্তা ও সুস্থতা নিয়ে বাংলায় ব্যবহারিক শেখা।';
  const brand=document.querySelector('.site-header .brand');
  if(brand)brand.setAttribute('aria-label',toEnglish?'Safe Work Healthy Life home':'Safe Work Healthy Life হোম');
  if(nav)nav.setAttribute('aria-label',toEnglish?'Main navigation':'মূল নেভিগেশন');
  if(menuButton)menuButton.setAttribute('aria-label',toEnglish?'Open menu':'মেনু খুলুন');
  const languageToggle=document.getElementById('language-toggle');
  if(languageToggle)languageToggle.setAttribute('aria-label',toEnglish?'Switch to Bengali':'Switch to English');
  language=next; localStorage.setItem('swhl-language',next); renderContent();
}

const fallbackContent = {
  courses: [
    {titleBn:'কর্মক্ষেত্রে ঝুঁকি শনাক্তকরণ',titleEn:'Workplace Hazard Identification',descBn:'ঝুঁকি দেখুন, মূল্যায়ন করুন, সঠিক নিয়ন্ত্রণ বেছে নিন।',descEn:'Spot hazards, assess risk and choose the right controls.',levelBn:'প্রাথমিক স্তর',levelEn:'Beginner',lessons:6,url:'https://www.youtube.com/@SafeWorkHealthyLife/videos',theme:'visual-1',symbol:'⌖',captionBn:'দেখুন · বুঝুন · নিয়ন্ত্রণ করুন',captionEn:'Spot · Understand · Control'},
    {titleBn:'Personal Protective Equipment',titleEn:'Personal Protective Equipment',descBn:'কাজ অনুযায়ী PPE নির্বাচন, পরীক্ষা ও ব্যবহার।',descEn:'Choose, inspect and use PPE for the task.',levelBn:'প্রাথমিক স্তর',levelEn:'Beginner',lessons:5,url:'https://www.youtube.com/@SafeWorkHealthyLife/videos',theme:'visual-2',symbol:'⬡',captionBn:'সঠিক সুরক্ষা, সঠিক ব্যবহার',captionEn:'The right protection, used right'},
    {titleBn:'অগ্নি ও জরুরি প্রস্তুতি',titleEn:'Fire & Emergency Preparedness',descBn:'সতর্কতা, নিরাপদ নির্গমন ও জরুরি প্রতিক্রিয়া।',descEn:'Prepare for alarms, safe evacuation and emergency response.',levelBn:'প্রাথমিক স্তর',levelEn:'Beginner',lessons:4,url:'https://www.youtube.com/@SafeWorkHealthyLife/videos',theme:'visual-3',symbol:'＋',captionBn:'জরুরি মুহূর্তে প্রস্তুত থাকুন',captionEn:'Be ready for emergencies'}
  ],
  videos: [
    {titleBn:'কেন Health & Safety ম্যানেজ করবেন? ৩টি বড় কারণ',titleEn:'Why Manage Health & Safety? 3 Key Reasons',videoId:'8BHpwPtX3mI',categoryBn:'স্বাস্থ্য ও নিরাপত্তা',categoryEn:'Health & Safety',duration:'4:05'},
    {titleBn:'Why Safety Matters | Work Safe, Go Home Safe',titleEn:'Why Safety Matters | Work Safe, Go Home Safe',videoId:'p-1imFgLQ9I',categoryBn:'নিরাপত্তা সংস্কৃতি',categoryEn:'Safety Culture',duration:'0:31'},
    {titleBn:'আপনার পরিবার আপনার অপেক্ষায় | Your Family Needs You',titleEn:'Your Family Needs You | The Human Cost of Work Accidents',videoId:'H91OhlUTnEI',categoryBn:'নিরাপদে বাড়ি ফেরা',categoryEn:'Getting Home Safely',duration:'1:31'},
    {titleBn:'ক্রেন ও লিফটিং সেফটি সম্পূর্ণ গাইড',titleEn:'Crane & Lifting Operation Safety: Hazards, Controls, Rigging',videoId:'k1yeEjkZEXI',categoryBn:'ক্রেন ও লিফটিং',categoryEn:'Crane & Lifting',duration:'12:08'},
    {titleBn:'Crane Safety Operation',titleEn:'Crane Safety Operation',videoId:'G1N85DyjmpQ',categoryBn:'ক্রেন নিরাপত্তা',categoryEn:'Crane Safety',duration:'7:17'},
    {titleBn:'স্ক্যাফোল্ডিং সেফটি সম্পূর্ণ গাইড',titleEn:'Scaffolding Safety: Components, Inspection & Fall Protection',videoId:'Fr4-d-UaLUU',categoryBn:'উচ্চতায় কাজ',categoryEn:'Working at Height',duration:'15:00'}
  ]
};
let siteContent=fallbackContent;
window.SWHL_DEFAULT_CONTENT=fallbackContent;
function renderContent(){
  const courses=document.getElementById('course-grid');
  if(courses) courses.innerHTML=(siteContent.courses||[]).map((c,i)=>`<article class="course-card"><div class="course-visual ${escapeHtml(c.theme||`visual-${i%3+1}`)}"><span class="visual-index">MODULE ${String(i+1).padStart(2,'0')}</span><div class="visual-symbol">${escapeHtml(c.symbol||'✳')}</div><span class="visual-caption">${escapeHtml(language==='en'?c.captionEn:c.captionBn)}</span></div><div class="course-info"><div class="course-meta"><span>${escapeHtml(language==='en'?c.levelEn:c.levelBn)}</span><span>${Number(c.lessons)||0} ${language==='en'?'lessons':'টি পাঠ'}</span></div><h3>${escapeHtml(language==='en'?c.titleEn:c.titleBn)}</h3><p>${escapeHtml(language==='en'?c.descEn:c.descBn)}</p><a href="${safeUrl(c.url)}" target="_blank" rel="noreferrer" class="course-link">${language==='en'?'Learn more':'বিস্তারিত জানতে'} <span>↗</span></a></div></article>`).join('');
  const videos=document.getElementById('videos-grid');
  if(videos) videos.innerHTML=(siteContent.videos||[]).map(v=>`<a class="video-card" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.videoId)}" target="_blank" rel="noreferrer"><div class="video-thumb"><img loading="lazy" src="https://i.ytimg.com/vi/${encodeURIComponent(v.videoId)}/hqdefault.jpg" alt=""><span class="video-play">▶</span><small>${escapeHtml(v.duration||'')}</small></div><div class="video-card-info"><span>${escapeHtml(language==='en'?v.categoryEn:v.categoryBn)}</span><h3>${escapeHtml(language==='en'?v.titleEn:v.titleBn)}</h3><b>${language==='en'?'Watch on YouTube':'YouTube-এ দেখুন'} ↗</b></div></a>`).join('');
}
function escapeHtml(text){return String(text??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function safeUrl(url){try{const parsed=new URL(url,location.href);return ['https:','http:'].includes(parsed.protocol)?escapeHtml(parsed.href):'#';}catch{return '#';}}
async function initialize(){
  try{const local=localStorage.getItem('swhl-content');if(local)siteContent=JSON.parse(local);else if(location.protocol!=='file:'){const response=await fetch('content.json');if(response.ok)siteContent=await response.json();}}catch(e){console.warn('Using built-in sample content.',e);}
  renderContent();
  if(language==='en') translatePage('en');
}
document.getElementById('language-toggle')?.addEventListener('click',()=>translatePage(language==='bn'?'en':'bn'));
initialize();

