require('dotenv').config();
const mongoose=require('mongoose');
const {Page}=require('../server/models');

const excluded=/^(privacy-policy|dmca|contact-us|about-us|all-pages|search|sitemap|thank-you)(\/|$)/i;
function topicFor(page){
 const s=(page.slug+' '+page.title+' '+(page.titleUr||'')).toLowerCase();
 if(/ramadan|fast|roza|zakat|ushr|prayer|salah|hajj|pillars|islamic-foundations/.test(s))return ['A calm, relevant still life of prayer, a mosque interior or a non-personal devotional setting. Do not use identifiable people.','عبادت یا مسجد کے پُرسکون ماحول کی مناسب تصویر؛ کسی قابلِ شناخت شخصیت کی تصویر استعمال نہ کریں۔'];
 if(/karbala|hussain|hasan|ahl|fatim|imam|prophet|mubahila|ashara|companion|sahaba/.test(s))return ['A respectful architectural or manuscript detail connected with the topic. Never depict Prophets or revered family members.','موضوع سے متعلق باادب فنِ تعمیر یا مخطوطے کی جزئیات؛ انبیاء یا اہلِ بیت کی تصویری نمائندگی نہ کریں۔'];
 if(/bahu|abyat|sufi|tasawwuf|faq|zikr|auliya|sarwari|qadri/.test(s))return ['A locally sourced manuscript, Punjabi calligraphy, or a relevant heritage site; avoid generic stock imagery.','مقامی مخطوطہ، پنجابی خطاطی یا متعلقہ تاریخی مقام؛ غیر متعلقہ stock تصویر سے گریز کریں۔'];
 if(/library|book|manuscript|poetry|source|edition|translation/.test(s))return ['The actual book cover, manuscript page, or source edition discussed on this page.','اسی صفحے پر زیرِ مطالعہ کتاب کا سرورق، مخطوطے کا ورق یا مطبوعہ نسخہ۔'];
 return ['A locally sourced place, object, manuscript or visual detail that directly supports this page’s subject.','اس صفحے کے موضوع سے براہِ راست متعلق مقامی مقام، شے، مخطوطہ یا بصری جز۔'];
}
async function main(){
 const uri=process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/faiz_e_fatmi';
 await mongoose.connect(uri);
 const pages=await Page.find({status:'published'});
 let added=0,skipped=0;
 for(const page of pages){
  if(excluded.test(page.slug)){skipped++;continue}
  const sections=Array.isArray(page.sections)?page.sections:[];
  if(sections.some(x=>x?.type==='image')){skipped++;continue}
  const [caption,captionUr]=topicFor(page);
  sections.splice(0,0,{type:'image',imageUrl:'',ratio:'16/9',alt:`Suggested related image: ${caption}`,altUr:`تجویز کردہ متعلقہ تصویر: ${captionUr}`,caption,captionUr});
  page.sections=sections;
  await page.save();added++;
 }
 console.log(JSON.stringify({published:pages.length,slotsAdded:added,skipped}));
 await mongoose.disconnect();
}
main().catch(async e=>{console.error(e.message);await mongoose.disconnect().catch(()=>{});process.exit(1)});
