const pick = (_ur,en) => en;
const pathFor=route=>route==='home'||!route?'/':'/'+route;
const readingLanguages=new Map();
const bookName=item=>pick(urBookTitles[item.id]||item.title[0],item.title[1]);
let slide = 0;
let size = 21;
const app = document.querySelector('#app');
const sections = {
  home:['صفحۂ اول','Home'],
  bahu:['سلطان باہوؒ','Sultan Bahu'],
  abyat:['ابیات','Abyat'],
  library:['کتب خانہ','Library'],
  wazaif:['وظائف','Wazaif'],
  naqooq:['نقش','Naqsh'],
  teachings:['تعلیمات','Teachings'],
  quotes:['اقتباسات','Quotations'],
  islam:['اسلام','Islam'],
  aqeedah:['عقیدۂ اہل سنت والجماعت','Aqeedah'],
  study:['مرکزِ مطالعہ','Study Centre'],
  foundations:['اسلام','Islam Essentials'],
  updates:['','Updates'],
  events:['','Events'],
  community:['','Community'],
  topics:['مزید مطالعہ','Explore'],
  academy:['اکیڈمی','Academy']
};
const topics = {
  bahu:['حضرت سلطان باہوؒ','Hazrat Sultan Bahu','حیات، تعلیمات اور سلسلۂ سروری قادری','Life, teachings and the Sarwari Qadri tradition'],
  wazaif:['وظائف','Wazaif','وظائف کے لیے مخصوص فہرست۔','A dedicated index for Wazaif.'],
  naqooq:['نقوق','Naqooq','نقوق کے لیے مخصوص فہرست۔','A dedicated index for Naqooq.'],
  ahl:['اہلِ بیت','Ahl-e-Bait','اہلِ بیت سے متعلق مضامین اور مطالعہ۔','Articles and reading on Ahl-e-Bait.'],
  khatm:['ختمِ نبوت','Khatm-e-Nabuwwat','ختمِ نبوت سے متعلق علمی مطالعہ۔','Reference material on Khatm-e-Nabuwwat.'],
  auliya:['اولیائے کرام','Auliya-e-Kiram','اولیائے کرام کی حیات اور تعلیمات۔','Lives and teachings of the Auliya-e-Kiram.']
};
const localKey = 'fatmi-reader-drafts';
const resources = JSON.parse(localStorage.getItem(localKey) || '[]');
let hostedResources = [];
const entriesForReading = () => [...hostedResources, ...curated, ...catalogEntries, ...companion, ...scholarly, ...resources];
const safe = value => String(value).replace(/[&<>"']/g, character => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[character]));
const uploadSections=()=>[...Object.keys(deen),...Object.keys(collections),'auliya','abyat','study','bahu','updates','events','community'];
const sectionName=key=>deen[key]?.title||collections[key]?.title||({auliya:'Auliya biography',abyat:'Abyat',study:'Study Centre',bahu:'Sultan Bahu',updates:'Site update',events:'Community event',community:'Community notice'})[key];
function uploadStudio(){
  const section=new URLSearchParams(location.search||'').get('section');
  return `<section class="section"><h1>${pick('مواد اپ لوڈ کریں','Library Upload Studio')}</h1><p class="notice">${pick('کتاب، پی ڈی ایف یا مضمون شامل کریں۔ موضوع منتخب کریں اور طے کریں کہ اسے مسودہ رکھنا ہے یا ویب سائٹ پر شائع کرنا ہے۔','Choose a section and enter your content in English, Urdu, or both. Attach a PDF if available. You can keep a draft or publish it for readers who have access to this site.')}</p>
  <form id="hosted-editor" class="panel" enctype="multipart/form-data"><label>${pick('عنوان','Title')}<input name="title" required maxlength="180" dir="auto"></label><label>Primary content language<select name="contentLanguage"><option value="en">English</option><option value="ur">Urdu</option></select></label><label>Title in the other language (optional)<input name="alternateTitle" maxlength="180" dir="auto"></label>
  <label>Resource type<select name="kind"><option value="book">Book</option><option value="thesis">Thesis</option>${uploadSections().map(key=>`<option value="${key}" ${section===key?'selected':''}>${sectionName(key)}</option>`).join('')}</select></label>
  <label>${pick('کتاب کا موضوع','Book topic')}<select name="topic"><option value="">${pick('عمومی','General')}</option>${Object.entries(topicNames).filter(([key])=>key!=='unlocated').map(([key,name])=>`<option value="${key}">${pick(urTopics[key],name)}</option>`).join('')}</select></label>
  <label>${pick('رسائی','Visibility')}<select name="visibility"><option value="draft">${pick('میرا مسودہ','My draft')}</option><option value="published">${pick('اس ویب سائٹ پر شائع کریں','Publish on this site')}</option></select></label>
  <label>${pick('پی ڈی ایف','PDF')}<input name="pdf" type="file" accept=".pdf,application/pdf"></label><details><summary>Event details</summary><label>Event date<input type="date" name="eventDate"></label><label>Venue or online location<input name="venue" maxlength="180"></label></details><div id="chapter-fields"></div>
  <button type="button" data-add-chapter>${pick('باب شامل کریں','Add a chapter')}</button> <button type="submit">${pick('کتب خانے میں محفوظ کریں','Save to my library')}</button><p role="status" id="upload-status"></p></form>
  <p><a href="#legacy-editor">${pick('اس براؤزر کے مسودے کھولیں','Open browser-only drafts')}</a></p></section>`;
}
function editor(){
  return `<section class="section"><h1>${pick('کتاب اور مقالہ شامل کریں','Book and thesis editor')}</h1>
  <p class="notice">${pick('آزمائشی ایڈیٹر۔ یہاں شامل کردہ ابواب اسی براؤزر میں محفوظ ہوتے ہیں۔','Demo editor. Chapters you add are stored in this browser.')}</p>
  <form id="editor" class="panel">
  <label>${pick('کتاب یا مقالہ','Book or thesis')}<select name="resource"><option value="">${pick('نیا ریکارڈ','New resource')}</option>${resources.map(item=>`<option value="${item.id}">${safe(text(item.title))}</option>`).join('')}</select></label>
  <div id="new-resource"><label>${pick('عنوان','Title')}<input name="title" required maxlength="180"></label>
  <label>${pick('قسم','Type')}<select name="kind"><option value="book">${pick('کتاب','Book')}</option><option value="thesis">${pick('مقالہ','Thesis')}</option></select></label></div>
  <label>${pick('باب کا نام','Chapter title')}<input name="chapter" required maxlength="180"></label>
  <label>${pick('باب کا متن','Chapter text')}<textarea name="body" required maxlength="60000"></textarea></label>
  <label>Attach a PDF (optional)<input name="pdf" type="file" accept=".pdf,application/pdf"></label>
  <p class="hint">Attached PDFs stay on this device.</p><button type="submit">${pick('باب محفوظ کریں','Save chapter')}</button></form></section>`;
}
const label = key => pick(...sections[key]);
const text = list => pick(...list);
const draft = () => pick('مستند مواد شامل ہونے پر یہاں دستیاب ہوگا۔','This collection will open when its source material has been reviewed.');
const link = (route,title,description='') => `<a class="card" href="#${route}"><b>${title}</b>${description ? `<p>${description}</p>` : ''}</a>`;
function topicCard(key){const item=topics[key];return link(key,pick(item[0],item[1]),pick(item[2],item[3]));}
function verse(poem){
  const ur=urPoems[poems.indexOf(poem)]||[poem.title,poem.note];
  return `<div class="verse"><h3>${safe(pick(ur[0],poem.title))}</h3><blockquote lang="pa-Arab" dir="rtl">${safe(poem.original)}</blockquote><p><strong>${pick('تشریح','Reading note')}.</strong> ${safe(pick(ur[1],poem.note))}</p>${external(poem.source,poem.credit+' · Source reference')}</div>`;
}
function feature(){
  return `<section class="feature" id="feature" aria-label="Featured Abyat"><h2>Featured verses</h2><div aria-live="polite">${verse(poems[slide])}</div><button data-slide="-1" aria-label="Previous verse">‹</button> <button data-slide="1" aria-label="Next verse">›</button></section>`;
}
function darbarPhoto(){
  return `<figure class="darbar-photo"><img src="/sultan-bahu-darbar.webp" width="820" height="615" loading="lazy" alt="Darbar of Hazrat Sultan Bahu in Jhang, Pakistan"><figcaption>Darbar of Hazrat Sultan Bahu, Jhang, Pakistan. Photograph by ZMAlam, Wikimedia Commons, CC BY-SA 3.0.</figcaption></figure>`;
}
function frontVerse(){
  return `<section class="feature finality"><h2>${pick(urDeen.khatm[0],deen.khatm.title)}</h2><blockquote lang="ar" dir="rtl">${finalityVerse}</blockquote><p>${pick(urDeen.khatm[2][0][1],finalityMeaning)}</p><a href="#khatm">${pick('آیت ۳۳:۴۰ اور اس کا سیاق پڑھیں','Read Quran 33:40 and its context')} →</a></section>`;
}
const lineageNames=[
 'Sheikh Abdul Qadir Jilani','Sheikh Abdul Razzaq Jilani','Sayyid Abdul Jabbar ibn Abu Saleh Nasr',
 'Sayyid Mohammad Sadiq Yahya Jilani','Sayyid Najamuddin of Burhanpur','Sayyid Abdul Fattah',
 'Sayyid Abdul Sattar','Sayyid Abdul Baqqa','Sayyid Abdul Jaleel',
 'Sayyid Abdul Rehman Jilani Dehlvi','Hazrat Sultan Bahu'
];
function sarwariIntroduction(){
  return `<section class="sarwari-band" aria-labelledby="sarwari-intro-heading"><div class="section sarwari-intro">
    <figure class="sarwari-art"><img src="/allahu-gold.webp" alt="Allahu calligraphy in gold and crimson" width="481" height="680" decoding="async"></figure>
    <div class="sarwari-copy"><h2 id="sarwari-intro-heading">The Legacy of Hazrat Sultan Bahu</h2><div class="sarwari-stories">
    <article class="panel"><h3>Sultan-ul-Faqr and Fuqara</h3><p>Hazrat Sultan Bahu was a Sufi teacher whose Persian writings and Punjabi Abyat explore faqr, remembrance of Allah and the reform of the heart. Biographical sources also refer to him as Sultan-ul-Arifeen and associate him with Sultan-ul-Faqr.</p></article>
    <article class="panel"><h3>Sarwari Qadri Lineage</h3><p>Explore the chain of spiritual teachers associated with Hazrat Sultan Bahu.</p><a href="#sarwari-lineage">View the teachers in order</a></article></div></div></div></section>`;
}
function sarwariLineage(){
  return `<section class="section"><h1>Sarwari Qadri Lineage</h1><p>This spiritual teaching lineage, or shajrah, follows one published Sarwari Qadri account from Sheikh Abdul Qadir Jilani to Hazrat Sultan Bahu.</p><article class="panel"><ol class="lineage-list">${lineageNames.map(name=>`<li>${name}</li>`).join('')}</ol><p class="notice">Source: Tehreek Dawat-e-Faqr, “Sayyid Abdul Rehman Jilani Dehlvi,” section on the chain of Faqr.</p><a href="#teachings">Read Sarwari Qadri teachings →</a></article></section>`;
}
function duroodIbrahimi(){
  return `<section class="section durood-panel" aria-labelledby="durood-heading">
    <h2 id="durood-heading">Durood-e-Ibrahimi</h2>
    <p>A prayer asking Allah to bestow blessings upon Prophet Muhammad ﷺ and his family. The wording below follows Sahih al-Bukhari 3370.</p>
    <blockquote lang="ar" dir="rtl"><p>اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.</p><p>اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ.</p></blockquote>
    <details><summary>English meaning</summary><p>O Allah, send grace upon Muhammad and the family of Muhammad as You sent grace upon Ibrahim and the family of Ibrahim. You are Praiseworthy, Glorious. O Allah, bless Muhammad and the family of Muhammad as You blessed Ibrahim and the family of Ibrahim. You are Praiseworthy, Glorious.</p></details>
  </section>`;
}
function home(){
  return `<section class="hero"><div><span class="eyebrow">Ahl al-Bayt</span><h1>Hazrat Fatimah al-Zahra (RA)</h1><p>In honour of Sayyidah Fatimah al-Zahra (RA), beloved daughter of the Messenger of Allah ﷺ and honoured mother of Imam Hasan (RA) and Imam Husayn (RA).</p><a class="action" href="#heritage/person/fatimah">Read her life profile</a><details><summary>Read in Urdu</summary><p lang="ur" dir="rtl">سیدہ فاطمہ الزہراء رضی اللہ عنہا رسولِ اکرم ﷺ کی پیاری صاحبزادی، حضرت علیؓ کی زوجۂ محترمہ اور امام حسن و امام حسین رضی اللہ عنہما کی والدہ ماجدہ ہیں۔</p></details></div></section>${sarwariIntroduction()}<div class="opening-readings">${frontVerse()}${duroodIbrahimi()}</div>${heritageFront(true)}${homePurpose()}${pillarsAndReading()}${sufismFront()}${sacredCities(true)}${ordersFront(true)}`;
}
function library(){
  return `<section class="section"><h1>${label('library')}</h1><p class="notice">${pick('مطالعے کا پیش منظر دیکھیں۔ اصل کتب اور مقالے منظوری کے بعد شامل ہوں گے۔','Read uploaded books and theses here. The separate bibliographic index records titles and edition references.')}</p><div class="controls"><input id="search" type="search" placeholder="${pick('عنوان تلاش کریں','Search by title')}" aria-label="${pick('عنوان','Title')}"><select id="kind" aria-label="${pick('مواد کی قسم','Resource type')}"><option value="">${pick('تمام مواد','All resources')}</option><option value="book">${pick('کتب','Books')}</option><option value="thesis">${pick('تحقیقی مقالات','Theses')}</option></select><select id="book-topic" aria-label="Book topic"><option value="">${pick('تمام موضوعات','All topics')}</option>${Object.entries(topicNames).map(([key,name])=>`<option value="${key}">${pick(urTopics[key],name)}</option>`).join('')}</select></div><div id="results" class="grid"></div><details class="panel bibliography"><summary>${pick('کتابیاتی فہرست','Bibliographic index')}</summary><ul>${[...catalogEntries,...companion,...scholarly].map(item=>`<li>${safe(text(item.title))} · ${safe(item.type)}</li>`).join('')}</ul></details></section>`;
}
function results(){
  const search=document.querySelector('#search').value.trim().toLowerCase();
  const kind=document.querySelector('#kind').value;
  const topic=document.querySelector('#book-topic').value;
  const mainTopics={'abyat-bahu':'verse','heart':'verse','ain-ul-faqr':'faqr','nur-ul-huda':'guidance',kaleed:'remembrance',risala:'path'};
  const entries=[...hostedResources,...resources,...curated].filter(item=>['book','thesis'].includes(item.kind)&&(!topic||topic===(item.topic||mainTopics[item.id]))&&(!kind||item.kind===kind)&&[...item.title,bookName(item),item.alternateTitle||'',item.type||'',item.description||''].some(value=>value.toLowerCase().includes(search)));
  document.querySelector('#results').innerHTML=entries.map(item=>link('read/'+item.id+'/1',safe(bookName(item)),item.type==='Uploaded book'||item.type==='Uploaded thesis'?item.type:curated.includes(item)?pick('مطالعے کی رہنمائی','On-site reading guide'):item.type||'Local draft')).join('')||pick('کوئی نتیجہ نہیں ملا۔','No matching results.');
}
function reader(id,number){
  const book=entriesForReading().find(item=>item.id===id);
  const index=Number(number)-1;
  if(!book?.chapters[index])return library();
  const chapter=book.chapters[index];
  const primary=book.contentLanguage||'en';
  const alternate=book.translations?.[index];
  const preferred=readingLanguages.get(book.id)||primary;
  const showingAlternate=Boolean(alternate&&preferred!==primary);
  const contentLanguage=showingAlternate?(primary==='en'?'ur':'en'):primary;
  const chapterName=(item,i)=>showingAlternate&&book.translations[i]?book.translations[i][0]:item[1];
  const content=showingAlternate?alternate[1]:chapter[3];
  const title=showingAlternate?book.alternateTitle:bookName(book);
  const switcher=alternate?`<button type="button" data-content-language="${contentLanguage==='en'?'ur':'en'}" data-book-id="${book.id}">${contentLanguage==='en'?'Read in Urdu':'Read in English'}</button>`:'';
  const contentAttrs=`lang="${contentLanguage}" dir="${contentLanguage==='ur'?'rtl':'ltr'}"`;
  const route='read/'+id+'/';
  const current=route+number;
  const poem=id==='abyat-bahu'?poems[index]:null;
  const source=id==='heart'&&index===1?book.source+'#page=101':book.source;
  const attached=book.id.startsWith('local-')?`<button type="button" data-pdf="${book.id}">Open attached PDF</button><span role="status" data-pdf-status></span>`: '';
  const uploadedPDF=book.hasPDF?`<p><a href="/api/library/pdf/${book.id}" target="_blank" rel="noopener">${pick('اپ لوڈ شدہ پی ڈی ایف پڑھیں','Read uploaded PDF')} ↗</a></p>`:'';
  const editionLinks=source?`<p class="edition-links notice">${pick('نسخے کا حوالہ','Edition reference')}: ${sourceLabel(source)}. ${book.hasPDF?'':pick('یہ تعارفی مطالعہ ہے۔','This entry contains an editorial reading guide.')}</p>`:'';
  const saved=localStorage.getItem('fatmi-bookmark')===current;
  return `<section class="section"><a href="#library">‹ ${label('library')}</a><h1 ${contentAttrs}>${safe(title)}</h1><div class="reader"><aside class="panel"><details open><summary>${pick('فہرستِ ابواب','Contents')}</summary>${book.chapters.map((item,i)=>`<a href="#${route}${i+1}" dir="auto">${i+1}. ${safe(chapterName(item,i))}</a>`).join('')}</details></aside><article class="panel" style="--reader-size:${size}px"><div class="controls"><button data-size="-2" aria-label="Smaller text">A−</button><button data-size="2" aria-label="Larger text">A+</button><button data-bookmark="${current}">${saved?pick('محفوظ ہے','Bookmarked'):pick('باب محفوظ کریں','Bookmark chapter')}</button>${switcher}</div><h2 ${contentAttrs}>${safe(chapterName(chapter,index))}</h2>${poem?verse(poem):`<p ${contentAttrs}>${safe(content)}</p>`}${editionLinks}${uploadedPDF}${attached}${index>0?`<a class="action secondary" href="#${route}${index}">${pick('پچھلا باب','Previous chapter')}</a>`:''}${index+1<book.chapters.length?`<a class="action" href="#${route}${index+2}">${pick('اگلا باب','Next chapter')}</a>`:''}</article></div></section>`;
}
function sourceLabel(url){
  if(url.includes('quran.com/'))return 'Quran '+url.split('quran.com/')[1].replace('/',':');
  if(url.includes('heart-deeper-than-ocean'))return 'Z. A. Awan, Heart Deeper Than Ocean';
  if(url.includes('sultanbahoo.net'))return 'Sultan Bahoo Desk, MUSLIM Institute';
  if(url.includes('sultan-bahoo.com'))return 'Tehreek Dawat-e-Faqr, Sultan Bahoo research and publications';
  if(url.includes('sultanbahu.net'))return 'Sultan Bahu teachings archive, Tasawwur-e-Isme-Dhat';
  if(url.includes('hazratsultanbahu.com'))return 'Hazrat Sultan Bahu publications, English catalogue';
  return 'Published catalogue or edition';
}
function contributed(kind){
  return hostedResources.filter(item=>item.kind===kind).map(item=>link('read/'+item.id+'/1',safe(text(item.title)),item.visibility==='draft'?'My draft':'Read on Faiz-e-Fatmi')).join('');
}
function deenPage(key){
  const page=deen[key];
  const ur=urDeen[key];
  return `<section class="section"><h1>${pick(ur?.[0],page.title)}</h1><p>${pick(ur?.[1],page.intro)}</p>${key==='islam'?`<div class="grid">${Object.entries(deen).filter(([id])=>id!=='islam').map(([id,item])=>link(id,pick(urDeen[id]?.[0],item.title),pick(urDeen[id]?.[1],item.intro))).join('')}${link('auliya',pick('اولیائے کرام','Auliya-e-Kiram'),pick('سوانح پڑھیں','Read biographies'))}</div>`:''}
  <div class="reading-list">${page.entries.map(([title,body,source,arabic],i)=>`<article class="panel"><h2>${pick(ur?.[2]?.[i]?.[0],title)}</h2>${arabic?`<blockquote lang="ar" dir="rtl">${arabic}</blockquote>`:''}<p>${pick(ur?.[2]?.[i]?.[1],body)}</p><p class="notice">${source}</p></article>`).join('')}${contributed(key)}</div></section>`;
}
function biographiesPage(){
  return `<section class="section"><h1>${pick('اولیائے کرام','Auliya-e-Kiram')}</h1><p>${pick('اولیا کے مختصر حالاتِ زندگی اور علمی نسبت۔','Read short biographies arranged by name and tradition.')}</p><div class="grid biographies">${biographies.map(([title,tag],i)=>link('auliya/'+(i+1),pick(urProfiles[i][0],title),pick(urProfiles[i][1],tag))).join('')}${heritageGroups.find(group=>group.id==='auliya').members.map(id=>link('heritage/person/'+id,safe(heritagePeople[id][0]),safe(heritagePeople[id][1]))).join('')}${contributed('auliya')}</div></section>`;
}
function biographyPage(id){
  if(id==='3')return heritagePage('person','ali-hujwiri');
  const profile=biographies[Number(id)-1];
  if(!profile)return biographiesPage();
  const [title,tag,body,source]=profile;
  const [urTitle,urTag,urBody]=urProfiles[Number(id)-1];
  return `<section class="section"><a href="#auliya">‹ ${pick('تمام سوانح','All biographies')}</a><h1>${pick(urTitle,title)}</h1><article class="panel"><p class="notice">${pick(urTag,tag)}</p><p>${pick(urBody,body)}</p><p class="notice">${source}</p></article>${Number(id)===1?darbarPhoto():''}</section>`;
}
function collectionPage(key){
  const c=collections[key];
  const ur=urCollections[key];
  return `<section class="section"><h1>${pick(ur[0],c.title)}</h1><p>${pick(ur[1],c.intro)}</p>${key==='naqooq'?'<div class="grid gallery"><figure><img src="/allahu-gold.webp" alt="Red and gold Allahu calligraphy"></figure><figure><img src="/allahu-green.webp" alt="Red and green Allahu and Muhammad calligraphy"></figure></div>':''}
    ${key==='quotes'?poems.map(poem=>`<article class="panel verse-entry">${verse(poem)}</article>`).join(''):''}
    <div class="grid">${c.items.map(([title,body,url,route],i)=>`<article class="panel"><h2>${pick(ur?.[2]?.[i]?.[0],title)}</h2><p>${pick(ur?.[2]?.[i]?.[1],body)}</p>${route?`<p><a href="${route}">${pick('مطالعہ کریں','Open reading guide')} →</a></p>`:''}${external(url,'Read the source')}</article>`).join('')}${contributed(key)}</div></section>`;
}
function poetryIndex(){
  return `<section class="section"><h1>${pick('ابیاتِ باہو','Abyat-e-Bahu')}</h1><p>${pick('حضرت سلطان باہوؒ کے منتخب پنجابی ابیات اور اردو تشریح۔','Selected Punjabi verses by Sultan Bahu with English reading notes.')}</p>
    ${feature()}
    <div class="grid">${contributed('abyat')}</div></section>`;
}
function academy(){
  const courses=[['قرآن و تجوید','Quran & Tajweed','قاعدہ، ناظرہ، تجوید اور حفظ کی دہرائی۔','Qaida, Nazra, Tajweed and Hifz revision.'],['درسِ نظامی','Dars-e-Nizami','مضامین، درجات اور سبق وار مطالعہ۔','Subjects, levels and lesson-by-lesson study.']];
  return `<section class="section"><h1>${label('academy')}</h1><div class="grid">${courses.map(c=>`<article class="panel"><h2>${pick(c[0],c[1])}</h2><p>${pick(c[2],c[3])}</p><details><summary>${pick('داخلے کی معلومات','Enrollment information')}</summary><p>${pick('استاد اور اوقات مقرر ہونے پر داخلہ شروع ہوگا۔','Enrollment opens when teachers and class schedules are available.')}</p></details></article>`).join('')}</div></section>`;
}
function heritageImage(key){
  const [title,description,credit,license,file]=heritageSites[key];
  const licenseUrl=license==='CC0 1.0'?'creativecommons.org/publicdomain/zero/1.0/':'creativecommons.org/licenses/'+license.slice(3).toLowerCase().replace(' ','/')+'/';
  return `<figure class="heritage-photo"><img src="/heritage/${key}.webp" loading="lazy" decoding="async" alt="${safe(title)}"><figcaption><strong>${safe(title)}</strong><p>${safe(description)}</p><small>Photograph by ${safe(credit)} · Wikimedia Commons, “${safe(file)}” · ${safe(license)} (${licenseUrl}) · sized for web.</small></figcaption></figure>`;
}
function heritageNames(group){
  const tag=['companions','auliya','mothers'].includes(group.id)?'ul':'ol';
  return `<${tag} class="heritage-names">${group.members.map(id=>`<li><a href="#heritage/person/${id}">${safe(heritagePeople[id][0])}</a></li>`).join('')}</${tag}>`;
}
function heritageFront(home=false){
  const tag=home?'h2':'h1';
  const covers={caliphs:'medina',companions:'baqi',imams:'najaf',ashara:'medina',mothers:'baqi',auliya:'ajmer'};
  return `<section class="section homepage-heritage" aria-labelledby="heritage-heading"><${tag} id="heritage-heading">Lives of the Sahaba, Ahl al-Bayt and Auliya</${tag}><div class="grid heritage-grid">${heritageGroups.map(group=>`<article class="panel heritage-group"><a href="#heritage/${group.id}"><img src="/heritage/${covers[group.id]}.webp" alt="${safe(heritageSites[covers[group.id]][0])}" loading="lazy" decoding="async"><h3>${group.title}</h3></a><p>${group.intro}</p>${heritageNames(group)}</article>`).join('')}</div><p><a href="#heritage/sites">View shrine and burial-site photographs →</a></p></section>`;
}
function heritagePage(groupId,personId){
  const group=heritageGroups.find(item=>item.id===groupId);
  const person=groupId==='person'&&Object.hasOwn(heritagePeople,personId)?heritagePeople[personId]:null;
  if(person){
    const [name,role,life,place,photo,source]=person;
    return `<section class="section"><a href="#heritage">‹ Islamic Heritage</a><h1>${safe(name)}</h1><p class="notice">${safe(role)}</p><div class="heritage-profile"><article class="panel"><h2>Life and legacy</h2>${(Array.isArray(life)?life:[life]).map(paragraph=>`<p>${safe(paragraph)}</p>`).join('')}${place?`<h2>Burial site or associated place</h2><p>${safe(place)}</p>`:''}<p class="notice">Sources: ${safe(source)}</p></article>${photo?heritageImage(photo):''}</div><div class="controls">${heritageGroups.filter(item=>item.members.includes(personId)).map(item=>`<a href="#heritage/${item.id}">${item.title} →</a>`).join('')}</div></section>`;
  }
  if(group)return `<section class="section"><a href="#heritage">‹ Islamic Heritage</a><h1>${group.title}</h1><p>${group.intro}</p>${heritageNames(group)}<div class="grid">${[...new Set(group.members.map(id=>heritagePeople[id][4]).filter(Boolean))].map(heritageImage).join('')}</div></section>`;
  if(groupId==='sites')return `<section class="section"><a href="#heritage">‹ Islamic Heritage</a><h1>Shrines and burial sites</h1><div class="grid">${Object.keys(heritageSites).map(heritageImage).join('')}</div></section>`;
  return heritageFront();
}
function homePurpose(){
  return `<section class="section home-purpose" aria-labelledby="purpose-title"><h2 id="purpose-title">Our Purpose</h2><p>Faiz-e-Fatmi shares the beliefs of Ahl al-Sunnah and the practice of Sufism grounded in the Quran and Sunnah. It welcomes sincere study and respectful dialogue across Muslim communities and rejects sectarian hostility.</p><details><summary>Read in Urdu</summary><p lang="ur" dir="rtl">فیضِ فاطمی پر عقائدِ اہلِ سنت والجماعت، اہلِ بیت و صحابۂ کرامؓ کی سیرت، اور حضرت سلطان باہوؒ کی تصانیف و پنجابی ابیات کا مطالعہ کیجیے۔ اس علمی مجلس کی بنیاد ادب، خیرخواہی اور ایک دوسرے کے احترام پر ہے۔</p></details></section>`;
}
const pillarIds=['shahada','salah','zakat','fasting','hajj'];
function pillarsAndReading(){
  return `<section class="section foundations-layout"><article class="panel pillars-panel"><h2>The Five Pillars of Islam</h2><ol>${pillarIds.map(id=>{
    const [,title,description]=foundations.find(item=>item[0]===id);
    return `<li><a href="#foundations/${id}">${title}</a><p>${description}</p></li>`;
  }).join('')}</ol><p class="notice">Sahih al-Bukhari 8</p></article>
  <aside class="reading-sidebar" aria-label="Quran and Hadith">
    <article class="panel"><h2>From the Quran</h2><blockquote lang="ar" dir="rtl">أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ</blockquote><p>Hearts find reassurance in the remembrance of Allah.</p><p class="notice">Quran 13:28</p><a href="#quran">Read Quran selections →</a></article>
    <article class="panel"><h2>From the Hadith</h2><p>Deeds are judged by intentions, and each person receives according to what they intended.</p><p class="notice">Paraphrase · Sahih al-Bukhari 1</p><a href="#hadith">Read Hadith selections →</a></article>
  </aside></section>`;
}
function sufismFront(){
  return `<section class="section"><h2>Shariat, Tariqat, Marifat and Haqiqat</h2><div class="grid">${studyLessons.filter(lesson=>['shariat','tariqat','marifat','haqiqat'].includes(lesson.id)).map(lesson=>link('study/'+lesson.id,lesson.title[1])).join('')}</div></section>`;
}
const noticeSections={
  updates:['Latest Updates','Read announcements about new material on Faiz-e-Fatmi.','No further updates have been published.'],
  events:['Latest Events','Find scheduled gatherings, classes and study sessions.','No events have been announced yet.'],
  community:['Community','Find study-group and volunteer announcements for the Faiz-e-Fatmi community.','No community notices have been published yet.']
};
function noticeEntries(kind,limit){
  const records=hostedResources.filter(item=>item.kind===kind&&item.visibility==='published').sort((a,b)=>
    kind==='events'?(a.eventDate||'9999').localeCompare(b.eventDate||'9999'):(b.createdAt||'').localeCompare(a.createdAt||''));
  const displayDate=date=>new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date));
  const items=records.slice(0,limit).map(item=>`<article class="notice-entry"><h3><a href="#read/${item.id}/1" dir="auto">${safe(text(item.title))}</a></h3>${item.eventDate?`<p><time datetime="${safe(item.eventDate)}">${displayDate(item.eventDate)}</time>${item.venue?' · '+safe(item.venue):''}</p>`:''}</article>`);
  if(kind==='updates'&&items.length<limit)items.push('<article class="notice-entry"><h3>A wider Auliya collection and a new foundations layout</h3><p>The homepage now gives the Five Pillars, Quran and Hadith, and the four aspects of Sufi study their own places.</p></article>');
  return items.join('')||`<p class="notice">${noticeSections[kind][2]}</p>`;
}
function noticeboard(kind){
  const [title,intro]=noticeSections[kind];
  return `<section class="section"><h1>${title}</h1><p>${intro}</p><div class="panel">${noticeEntries(kind,Infinity)}</div></section>`;
}
function foundationsFront(){
  return `<section class="section foundations-section"><h1>Foundations of Islam</h1><div class="grid">${foundations.map(([id,title,,source,arabic])=>`<a class="card foundation-card" href="#foundations/${id}"><b>${title}</b>${arabic&&id!=='risalah'? `<p class="foundation-ayah" lang="ar" dir="rtl">${arabic}</p>`:''}<p class="notice">${source}</p></a>`).join('')}</div></section>`;
}
function foundationsPage(id){
  const entry=foundations.find(item=>item[0]===id);
  if(!entry)return foundationsFront();
  const [,title,description,source,arabic]=entry;
  const destination=['hajj','umrah'].includes(id)?['sacred-cities','Makkah and Madinah']:id==='risalah'?['khatm','Finality of Prophethood']:['hanafi','Hanafi Masail'];
  return `<section class="section"><a href="#foundations">‹ Foundations of Islam</a><h1>${title}</h1><article class="panel reading-list">${arabic?`<blockquote lang="ar" dir="rtl">${arabic}</blockquote>`:''}<p>${description}</p><p class="notice">${source}</p><a href="#${destination[0]}">${destination[1]} →</a></article></section>`;
}
function sacredCities(home=false){
  const tag=home?'h2':'h1';
  return `<section class="section sacred-cities"><${tag}>Makkah and Madinah</${tag}><div class="grid sacred-city-grid">${heritageImage('makkah')}${heritageImage('medina')}</div><div class="controls">${home?'<a href="#sacred-cities">Explore the sacred cities →</a>':'<a href="#foundations/hajj">Hajj →</a><a href="#foundations/umrah">Umrah →</a>'}</div>${home?'':'<p>The Quran identifies the Sacred House at Bakkah as a place of worship and the destination of pilgrimage for those able to undertake it (Quran 3:96–97). Madinah became the home of the Muslim community after the Hijra and is the location of the Prophet’s Mosque.</p>'}</section>`;
}
function ordersFront(home=false,id){
  const order=orders.find(item=>item[0]===id);
  if(order){
    const [,title,description,source,reading]=order;
    return `<section class="section"><a href="#orders">‹ Four Sufi Orders</a><h1>${title} Order</h1><article class="panel"><p>${description}</p><p class="notice">${source}</p></article><h2>Related lives and teachings</h2><div class="grid">${reading.map(([route,name])=>link(route,name)).join('')}</div></section>`;
  }
  const tag=home?'h2':'h1';
  return `<section class="section"><${tag}>Four Sufi Orders</${tag}><div class="grid">${orders.map(([id,title])=>link('orders/'+id,title,'Read the teachings and related lives')).join('')}</div>${home?'':'<p><a href="#heritage/auliya">Discover the Auliya-e-Kiram →</a></p>'}</section>`;
}
function studyPage(id){
  const lesson=studyLessons.find(item=>item.id===id);
  if(!lesson)return `<section class="section"><h1>${label('study')}</h1><p>${pick('ختمِ نبوت، تعلیماتِ سلطان باہوؒ، اولیائے کرام اور تصوف کی بنیادی اصطلاحات کا مطالعہ۔','Study the finality of prophethood, the teachings of Sultan Bahu and other Auliya, and four terms used in Sufi literature.')}</p><div class="grid">${studyLessons.map(item=>link('study/'+item.id,pick(...item.title))).join('')}${contributed('study')}</div></section>`;
  return `<section class="section"><a href="#study">‹ ${label('study')}</a><h1>${pick(...lesson.title)}</h1><article class="panel">${lesson.id==='finality'?`<blockquote lang="ar" dir="rtl">${finalityVerse}</blockquote>`:''}<p>${pick(...lesson.body)}</p><p class="notice">${lesson.source}</p><a href="#${lesson.route}">${pick('متعلقہ مطالعہ','Related reading')} →</a></article></section>`;
}
function mainNavigation(page){
  const item=(key,title)=>`<a href="#${key}" ${key===page?'aria-current="page"':''}>${title}</a>`;
  const menu=(title,items)=>`<details class="nav-group" name="main-nav"><summary>${title}</summary><div>${items.map(([key,name])=>item(key,name)).join('')}</div></details>`;
  return [
    menu('Islamic Studies',[['islam','Quran, Hadith and belief'],['foundations','Belief, worship and the Five Pillars'],['study','Prophethood and Sufi study guides']]),
    menu('Devotional Practice',[['wazaif','Wazaif'],['naqooq','Naqsh and calligraphy']]),
    menu('Sultan Bahu',[['bahu','Life and works'],['abyat','Punjabi Abyat'],['teachings','Sarwari Qadri teachings']]),
    item('library','Library'),
    item('academy','Academy'),
    menu('Community',[['updates','Site updates'],['events','Upcoming events'],['community','Community notices']])
  ].join('');
}
function render(resetScroll=true){
  const nativePath=location.pathname||'/';
  const route=(location.hash.slice(1)||nativePath.slice(1)).replace(/\/+$/,'')||'home';
  const [page='home',id,number]=route.split('/');
  document.querySelector('#nav').innerHTML=mainNavigation(page);
  if(Object.hasOwn(researchPages,route)){
    const [title,parent,content]=researchPages[route];
    app.innerHTML=`<section class="section research-reader"><a href="#${parent}">‹ ${parent==='heritage/auliya'?'Islamic Heritage':label(parent)}</a><h1>${title}</h1><label>Reading language <select id="research-language"><option value="both">English and Urdu</option><option value="en">English</option><option value="ur">Urdu</option></select></label>${content}</section>`;
  } else if(page==='library')app.innerHTML=library();
  else if(page==='read')app.innerHTML=reader(id,number);
  else if(page==='editor')app.innerHTML=uploadStudio();
  else if(page==='legacy-editor')app.innerHTML=editor();
  else if(page==='auliya')app.innerHTML=id?biographyPage(id):biographiesPage();
  else if(Object.hasOwn(deen,page))app.innerHTML=deenPage(page);
  else if(Object.hasOwn(noticeSections,page))app.innerHTML=noticeboard(page);
  else if(page==='foundations')app.innerHTML=foundationsPage(id);
  else if(page==='orders')app.innerHTML=ordersFront(false,id);
  else if(page==='sacred-cities')app.innerHTML=sacredCities();
  else if(page==='sarwari-lineage')app.innerHTML=sarwariLineage();
  else if(page==='heritage')app.innerHTML=heritagePage(id,number);
  else if(page==='study')app.innerHTML=studyPage(id);
  else if(page==='bahu')app.innerHTML=biographyPage('1')+`<div class="section grid">${contributed('bahu')}</div>`;
  else if(page==='academy')app.innerHTML=academy();
  else if(page==='abyat')app.innerHTML=poetryIndex()+'<p class="section"><a href="#quotes">Browse quotations from the Abyat</a></p>';
  else if(Object.hasOwn(collections,page))app.innerHTML=collectionPage(page);
  else if(page==='topics')app.innerHTML=`<section class="section"><h1>${label('topics')}</h1><div class="grid">${Object.keys(topics).map(topicCard).join('')}</div></section>`;
  else if(Object.hasOwn(topics,page)){
    const item=topics[page];
    app.innerHTML=`<section class="section"><h1>${pick(item[0],item[1])}</h1><div class="panel"><p>${pick(item[2],item[3])}</p><p class="notice">${draft()}</p></div></section>`;
  } else app.innerHTML=home();
  const directories={
    library:['library/books','library/ain-ul-faqr','library/theses'],
    abyat:['abyat/readings'],
    auliya:['auliya/profiles'],
    'heritage/auliya':['auliya/profiles']
  };
  if(Object.hasOwn(directories,route)){
    const cards=directories[route].map(key=>link(key,researchPages[key][0])).join('');
    app.innerHTML=app.innerHTML.replace('</h1>','</h1><div class="grid reading-directories">'+cards+'</div>');
  }
  if(Object.hasOwn(bilingualNotes,route)){
    const [heading,en,ur,source]=bilingualNotes[route];
    app.innerHTML+=`<section class="section panel"><h2>${heading}</h2><p>${en}</p><details><summary>Read in Urdu</summary><p lang="ur" dir="rtl">${ur}</p></details><small>${source}</small></section>`;
  }
  if(document.querySelector('#results'))results();
  const heading=app.querySelector('h1');
  document.title=page==='home'?pick('فیضِ فاطمی | کتب خانۂ سلطان باہو','Faiz-e-Fatmi | Hazrat Fatimah al-Zahra (RA)'):(heading?.textContent||'Faiz-e-Fatmi')+' | Faiz-e-Fatmi';
  if(resetScroll)window.scrollTo(0,0);
}
app.addEventListener('input',event=>{
  if(event.target.id==='profile-search'){
    const query=event.target.value.trim().toLowerCase();
    app.querySelectorAll('#profiles article').forEach(card=>{card.hidden=!card.textContent.toLowerCase().includes(query);});
  }
  if(['search','kind','book-topic'].includes(event.target.id))results();});
app.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button.dataset.contentLanguage){
    readingLanguages.set(button.dataset.bookId,button.dataset.contentLanguage);
    render(false);
    app.querySelector('[data-content-language]')?.focus();
    return;
  }
  if(button.hasAttribute('data-add-chapter')){
    const fields=document.querySelector('#chapter-fields');
    if(fields.children.length>=20)return;
    const group=document.createElement('fieldset');
    group.innerHTML='<legend>Chapter '+(fields.children.length+1)+'</legend><label>Chapter title<input name="chapter" maxlength="180" dir="auto" required></label><label>Chapter text<textarea name="body" maxlength="60000" dir="auto" required></textarea><label>Chapter title in the other language (optional)<input name="alternateChapter" maxlength="180" dir="auto"></label><label>Chapter text in the other language (optional)<textarea name="alternateBody" maxlength="60000" dir="auto"></textarea></label></label><button type="button" data-remove-chapter>Remove chapter</button>';
    fields.append(group);
    if(fields.children.length===20)button.disabled=true;
    group.querySelector('input').focus();
  }
  if(button.hasAttribute('data-remove-chapter')){
    button.closest('fieldset').remove();
    const fields=document.querySelector('#chapter-fields');
    Array.from(fields.children).forEach((group,i)=>{group.querySelector('legend').textContent='Chapter '+(i+1);});
    document.querySelector('[data-add-chapter]').disabled=false;
    document.querySelector('[data-add-chapter]').focus();
  }
  if(button.dataset.pdf){
    pdfStore('readonly',store=>store.get(button.dataset.pdf)).then(file=>{
      const status=app.querySelector('[data-pdf-status]');
      if(!status)return;
      if(!file){status.textContent=' No PDF has been attached.';return;}
      if(status.firstChild?.href?.startsWith('blob:'))URL.revokeObjectURL(status.firstChild.href);
      const link=document.createElement('a');
      link.href=URL.createObjectURL(file);
      link.target='_blank';
      link.rel='noopener';
      link.textContent=' View PDF ↗';
      status.replaceChildren(link);
      link.focus();
    }).catch(()=>{const status=app.querySelector('[data-pdf-status]');if(status)status.textContent=' PDF could not be opened.';});
  }
  if(button.dataset.slide){
    slide=(slide+Number(button.dataset.slide)+poems.length)%poems.length;
    const direction=button.dataset.slide;
    document.querySelector('#feature').outerHTML=feature();
    document.querySelector(`[data-slide="${direction}"]`).focus();
  }
  if(button.dataset.size){
    size=Math.min(34,Math.max(15,size+Number(button.dataset.size)));
    button.closest('article').style.setProperty('--reader-size',size+'px');
  }
  if(button.dataset.bookmark){
    localStorage.setItem('fatmi-bookmark',button.dataset.bookmark);
    button.textContent=pick('محفوظ ہے','Bookmarked');
  }
});
app.addEventListener('change',event=>{
  if(event.target.id==='research-language'){event.target.closest('.research-reader').dataset.language=event.target.value;return;}
  if(event.target.name!=='resource')return;
  document.querySelector('#new-resource').hidden=Boolean(event.target.value);
  event.target.form.elements.title.required=!event.target.value;
});
function pdfStore(mode,operation){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('fatmi-library',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('pdfs');
    request.onerror=()=>reject(request.error);
    request.onsuccess=()=>{
      const db=request.result;
      const transaction=db.transaction('pdfs',mode);
      const result=operation(transaction.objectStore('pdfs'));
      transaction.oncomplete=()=>{db.close();resolve(result.result);};
      transaction.onabort=()=>{db.close();reject(transaction.error);};
    };
  });
}
app.addEventListener('submit',async event=>{
  if(event.target.id==='hosted-editor'){
    event.preventDefault();
    const form=event.target;
    const submit=form.querySelector('[type=submit]');
    const status=form.querySelector('#upload-status');
    if(submit.disabled)return;
    submit.disabled=true;
    status.textContent='Saving…';
    try{
      const result=await fetch('/api/library',{method:'POST',body:new FormData(form)});
      const item=await result.json();
      if(!result.ok)throw Error(item.error);
      hostedResources.push(item);
      location.hash='read/'+item.id+'/1';
    }catch(error){status.textContent=error.message||'Upload could not be saved.';}
    finally{submit.disabled=false;}
    return;
  }
  if(event.target.id!=='editor')return;
  event.preventDefault();
  const form=new FormData(event.target);
  const chapter=String(form.get('chapter')).trim();
  const body=String(form.get('body')).trim();
  const title=String(form.get('title')).trim();
  let resource=resources.find(item=>item.id===form.get('resource'));
  if(!chapter||!body||(!resource&&!title))return;
  if(!resource){
    resource={id:'local-'+crypto.randomUUID(),kind:form.get('kind'),title:[title,title],chapters:[]};
    resources.push(resource);
  }
  resource.chapters.push([chapter,chapter,body,body]);
  const file=form.get('pdf');
  try{
    if(file?.size){
      if(await file.slice(0,5).text()!=='%PDF-')throw Error('Invalid PDF');
      await pdfStore('readwrite',store=>store.put(file,resource.id));
    }
    localStorage.setItem(localKey,JSON.stringify(resources));
  }
  catch{
    resource.chapters.pop();
    if(!resource.chapters.length)resources.pop();
    alert(pick('باب محفوظ نہیں ہو سکا۔','The chapter could not be saved.'));
    return;
  }
  location.hash='read/'+resource.id+'/'+resource.chapters.length;
});
document.addEventListener('click',event=>{
  const anchor=event.target.closest('a[href^="#"]');
  if(!anchor||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const route=anchor.getAttribute('href').slice(1);
  if(!route)return;
  event.preventDefault();
  history.pushState(null,'',pathFor(route));
  render();
});
addEventListener('popstate',()=>render());
addEventListener('hashchange',()=>render());
render();
