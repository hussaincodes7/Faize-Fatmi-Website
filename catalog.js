const publisher = 'https://www.sultanbahoo.net/books/';
const poems = [
 {title:'Alif Allah · The Jasmine Plant',original:'اللہ چنبے دی بوٹی میرے من وچ مرشد لائی ھُو',note:'The poet pictures remembrance of Allah as a jasmine plant that his spiritual guide planted in his heart.',source:'https://www.sultanbahoo.net/Abyat/1',credit:'Abyat-e-Bahoo · Sultan Bahoo Desk'},
 {title:'The Study of Alif',original:'جس الف مطالعہ کیتا ب دا باب نہ پڑھدا ہو',note:'The verse uses the letters Alif and Be to describe a seeker whose attention is fixed on Allah.',source:'https://www.sultanbahoo.net/media/1074/heart-deeper-than-ocean.pdf#page=101',credit:'Heart Deeper Than Ocean · Verse 54'}
];
const works = [
 ['abyat-bahu','Abyat-e-Bahu','Punjabi poetry','https://www.sultanbahoo.net/abyat/','Punjabi verses arranged by their opening letters.',['Alif Allah','The Study of Alif']],
 ['ain-ul-faqr','Ain-ul-Faqr','Persian prose',publisher+'ain-ul-faqr/','A work on faqr in Sultan Bahu’s spiritual vocabulary.',['Reading context','Find an edition']],
 ['nur-ul-huda','Nur-ul-Huda (Kalan)','Persian prose','https://www.sultanbahoo.net/media/1072/nu-r-ul-huda-the-light-of-guidance.pdf','A reading entry for The Light of Guidance.',['Reading context','English PDF']],
 ['kaleed','Kaleed-ul-Tauheed (Kalan)','Persian prose',publisher+'kalid-ut-tawhid/','A work whose title refers to the key to divine unity.',['Reading context','Find an edition']],
 ['risala','Risala Roohi Sharif','Persian treatise','https://www.hazratsultanbahu.com/english/index.php?title=Ain_al-Faqr','A short spiritual treatise listed in Persian and in translation.',['Reading context','Find an edition']],
 ['heart','Heart Deeper Than Ocean','English translation','https://www.sultanbahoo.net/media/1074/heart-deeper-than-ocean.pdf','Dr. Z. A. Awan’s translation of Sultan Bahu’s Punjabi Abyat.',['Edition overview','Verse 54']]
];
const scholarly = [
 {id:'punjab-study',kind:'research',title:['Religious and Spiritual Dimensions in Abyat-e-Bahu','Religious and Spiritual Dimensions in Abyat-e-Bahu'],type:'Journal article',source:'https://ocm.pu.edu.pk/website/journal/article/6969c83bb34b1/page',chapters:[['Study overview','Study overview','','A scholarly study of the religious and spiritual themes in Abyat-e-Bahu. Follow the source link for the article and publication details.']]}
];
const curated = works.map(([id,title,type,source,description,headings])=>({
 id,kind:'book',title:[title,title],type,source,description,
 chapters:headings.map((heading,i)=>[heading,heading,'',
   id==='abyat-bahu'?poems[i].note:
   i===0?description+' Use the contents and source edition to continue your reading.':
   'Open the linked edition to continue with the published text.'])
}));
const external = (url,label) => `<span class="notice">${safe(label.includes('Source reference')?label.split(' · Source reference')[0]:sourceLabel(url))}</span>`;
