const versePages = {"1": 46, "2": 48, "3": 49, "4": 50, "5": 51, "6": 52, "7": 53, "8": 54, "9": 55, "10": 56, "11": 57, "12": 58, "13": 59, "14": 60, "15": 61, "16": 62, "17": 63, "18": 64, "19": 65, "20": 66, "21": 67, "22": 68, "23": 70, "24": 71, "25": 72, "26": 73, "27": 74, "28": 75, "29": 76, "30": 77, "31": 78, "32": 79, "33": 80, "34": 81, "35": 82, "36": 83, "37": 84, "38": 85, "39": 86, "40": 87, "41": 88, "42": 89, "43": 90, "44": 91, "45": 92, "46": 93, "47": 94, "48": 95, "49": 96, "50": 97, "51": 98, "52": 99, "53": 100, "54": 101, "55": 102, "56": 103, "57": 104, "58": 105, "59": 106, "60": 107, "61": 108, "62": 109, "63": 110, "64": 111, "65": 112, "66": 113, "67": 114, "68": 115, "69": 116, "70": 117, "71": 118, "72": 119, "73": 120, "74": 121, "75": 122, "76": 123, "77": 124, "78": 125, "79": 126, "80": 127, "81": 128, "82": 129, "83": 130, "84": 131, "85": 132, "86": 133, "87": 134, "88": 135, "89": 136, "90": 137, "91": 138, "92": 139, "93": 140, "94": 141, "95": 142, "96": 143, "97": 144, "98": 145, "99": 146, "100": 147, "101": 148, "102": 149, "103": 150, "104": 151, "105": 152, "106": 153, "107": 154, "108": 155, "109": 156, "110": 157, "111": 158, "112": 159, "113": 160, "114": 161, "115": 162, "116": 163, "117": 164, "118": 165, "119": 167, "120": 168, "121": 169, "122": 170, "123": 172, "124": 173, "125": 174, "126": 175, "127": 176, "128": 177, "129": 178, "130": 179, "131": 180, "132": 181, "133": 182, "134": 183, "135": 184, "136": 185, "137": 186, "138": 187, "139": 188, "140": 189, "141": 190, "142": 191, "143": 192, "144": 193, "145": 194, "146": 195, "147": 196, "148": 197, "149": 198, "150": 199, "151": 200, "152": 201, "153": 202, "154": 203, "155": 204, "156": 205, "157": 206, "158": 207, "159": 209, "160": 210, "161": 211, "162": 212, "163": 213, "164": 214, "165": 215, "166": 216, "167": 217, "168": 218, "169": 219, "170": 221, "171": 222, "172": 223, "173": 224, "174": 225, "175": 226, "176": 227, "177": 228, "178": 229, "179": 230, "180": 231, "181": 232, "182": 233, "183": 234, "184": 235, "185": 236, "186": 237, "187": 238, "188": 239, "189": 240, "190": 241, "191": 242, "192": 243, "193": 244, "194": 245, "195": 246, "196": 247, "197": 248, "198": 249, "199": 250, "200": 251, "201": 252, "202": 253};
const bibliography='https://www.sultanbahoo.net/life/writings-publications/';
const widerBibliography='https://www.sultan-bahoo.com/books-written-by-sultan-ul-faqr-sultan-bahoo-books-written/';
const poetryPDF='https://www.sultanbahoo.net/media/1074/heart-deeper-than-ocean.pdf';
const primaryLibrary='https://www.sultanbahoo.net/books/';
const bibliographic = {
  'Divan-e-Bahoo':'verse',
  'Asrar-ul-Qadri':'path','Ameer-ul-Kawnain':'path','Aurang Shahi':'path',
  'Taufeeq-ul-Hidayat':'guidance','Taigh-e-Barhana':'path','Jamay-ul-Asrar':'path',
  'Hujjat-ul-Asrar':'path','Deedar Bakhsh':'guidance','Sultan-ul-Waham':'remembrance',
  'Shams-ul-Arifeen':'guidance','Aqal-e-Baydar':'guidance','Ain-ul-Arifeen':'guidance',
  'Fazal-ul-Liqa (Khurd)':'path','Fazal-ul-Liqa (Kalan)':'path',
  'Qurb-e-Deedar':'guidance','Kashf-ul-Asrar':'path','Kaleed-ul-Tauheed (Khurd)':'remembrance',
  'Kaleed-e-Jannat':'guidance','Ganj-ul-Asrar':'path','Majalis-un-Nabi':'guidance',
  'Mohabbat-ul-Asrar':'love','Mohkim-ul-Fuqara':'faqr','Mahak-ul-Faqr (Khurd)':'faqr',
  'Mahak-ul-Faqr (Kalan)':'faqr','Miftah-ul-Arifeen':'guidance','Nur-ul-Huda (Khurd)':'guidance',
  'Ain Numa':'unlocated','Qutb-ul-Aqtab':'unlocated','Talmeez-ur-Rehman':'unlocated',
  'Majmua-tul-Fazal':'unlocated','Shams-ul-Ashiqeen':'unlocated'
};
const topicNames={verse:'Poetry',path:'Sufi writings',guidance:'Guidance and study',remembrance:'Remembrance and divine unity',love:'Divine love',faqr:'Faqr',unlocated:'Reported, edition unlocated'};
const directBooks={'Asrar-ul-Qadri':primaryLibrary+'asrar-ul-qadri/','Aqal-e-Baydar':primaryLibrary,'Shams-ul-Arifeen':primaryLibrary,'Mahak-ul-Faqr (Kalan)':primaryLibrary};
const catalogEntries=Object.entries(bibliographic).map(([title,topic],i)=>{
  const source=directBooks[title]||(topic==='unlocated'?widerBibliography:bibliography);
  const type=topic==='unlocated'?'Bibliographic record':directBooks[title]?'Published edition index':'Bibliographic record';
  const note=topic==='unlocated'?'A historical catalogue records this title among works for which an edition could not be located.':'The source bibliography lists this title. Use the source to check its spelling and edition details.';
  return {id:'catalog-'+(i+1),kind:'book',title:[title,title],topic,type,source,description:note,chapters:[['Bibliographic record','Bibliographic record','',note]]};
});
const companion=[
  ['Intellectual Dimensions of Hadrat Sultan Bahoo','https://www.sultanbahoo.net/media/1066/intellectual_dimentions_of_hadrat_sultan_bahoo.pdf'],
  ['Death Before Dying: The Sufi Poems of Sultan Bahu','https://jugti.com/kosh/books/abyat-e-bahu/#editions'],
  ['Sultan Bahoo: A Living Legacy',primaryLibrary]
].map(([title,source],i)=>({id:'companion-'+i,kind:'research',type:'Companion reading',topic:'guidance',title:[title,title],source,chapters:[['Edition and source','Edition and source','','Consult the source record for this related publication.']]}));
const teachingsIndex='https://www.sultanbahoo.net/teachings/';
const pathIndex='https://www.sultan-bahoo.com/sarwari-qadri-way/';
const collections={
  teachings:{
    title:'Sarwari Qadri Teachings',intro:'A reading guide to themes discussed in sources on the Sarwari Qadri tradition.',
    items:[
      ['The Sarwari Qadri order','Read the order’s account of its lineage and the role of spiritual instruction.',pathIndex],
      ['Faqr','Start with Ain-ul-Faqr and the teachings index to study Bahu’s use of the term.',teachingsIndex,'#read/ain-ul-faqr/1'],
      ['Divine unity','Read Kaleed-ul-Tauheed alongside sources explaining tawhid and remembrance.',teachingsIndex,'#read/kaleed/1'],
      ['The spiritual guide','The jasmine verse represents the guide as the person who plants the seed of remembrance.',poems[0].source,'#read/abyat-bahu/1'],
      ['Ism-e-Allah Zaat','A tradition-specific explanation of contemplation of the Divine Name.', 'https://www.sultanbahu.net/public/teachings/view/4'],
      ['Devotion and inner discipline','Read the poetry alongside Sultan Bahu’s prose on the spiritual path.',pathIndex,'#library']
    ]
  },
  wazaif:{
    title:'Wazaif and Remembrance',intro:'Scriptural references and a separately identified account of Sarwari Qadri practice.',
    items:[
      ['Remembrance and the heart','Quran 13:28, on the heart finding reassurance in remembrance of Allah.','https://quran.com/13/28'],
      ['Frequent remembrance','Quran 33:41, on remembering Allah often.','https://quran.com/33/41'],
      ['Sending blessings on the Prophet ﷺ','Quran 33:56, on invoking blessings and peace.','https://quran.com/33/56'],
      ['Contemplation of the Divine Name','Read how this practice is described in a Sarwari Qadri source.','https://www.sultanbahu.net/public/teachings/view/4']
    ]
  },
  naqooq:{
    title:'Naqsh and Calligraphy',intro:'Two calligraphy artworks supplied for Faiz-e-Fatmi, with a reading reference on the Divine Name.',
    items:[['Ism-e-Allah Zaat','Background reading on the use of the written Divine Name in this tradition.','https://www.sultanbahu.net/public/teachings/view/4']]
  },
  quotes:{
    title:'Quotations from the Abyat',intro:'Short excerpts from the original Punjabi. Each excerpt links to the full verse.',
    items:[]
  }
};
