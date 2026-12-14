require('dotenv').config();
const mongoose = require('mongoose');
const { Page, Setting } = require('../server/models');

const text = (heading, headingUr, body, bodyUr) => ({ type: 'richtext', heading, headingUr, text: body, textUr: bodyUr });
const quote = (body, bodyUr, credit, creditUr) => ({ type: 'quote', text: body, textUr: bodyUr, credit, creditUr });
const links = (items) => ({ type: 'list', links: items });

const prophet = {
  title: 'The Teachings of Prophet Muhammad ﷺ',
  titleUr: 'حضور نبی کریم ﷺ کی تعلیمات',
  slug: 'teachings/prophetic-guidance',
  status: 'published', showInNav: true, template: 'article',
  intro: 'A referenced guide to the Qur’anic portrait of the Messenger of Allah ﷺ and the practical lessons Muslims draw from his mercy, character, worship and care for people.',
  introUr: 'رسول اللہ ﷺ کے قرآنی اوصاف اور آپ کی رحمت، حسنِ اخلاق، عبادت اور مخلوق کے ساتھ خیر خواہی سے متعلق عملی رہنمائی کا حوالہ جاتی مطالعہ۔',
  seo: { title: 'Teachings of Prophet Muhammad ﷺ | Faiz-e-Fatmi', description: 'Study the Prophet’s teachings on mercy, character and worship with Qur’an and hadith references.', ogTitle: 'The Teachings of Prophet Muhammad ﷺ', ogDescription: 'A bilingual, referenced guide to Prophetic guidance.', keywords: ['teachings of Prophet Muhammad', 'Prophetic character', 'Quran and Sunnah', 'mercy in Islam', 'Prophet Muhammad ﷺ'] },
  seoUr: { title: 'حضور نبی کریم ﷺ کی تعلیمات | فیضِ فاطمی', description: 'رحمت، اخلاق اور عبادت سے متعلق نبوی رہنمائی قرآن و حدیث کے حوالوں کے ساتھ پڑھیے۔', ogTitle: 'حضور نبی کریم ﷺ کی تعلیمات', ogDescription: 'نبوی رہنمائی کا دو لسانی حوالہ جاتی مطالعہ۔', keywords: ['حضور نبی کریم ﷺ کی تعلیمات', 'سیرت النبی', 'قرآن و سنت', 'اسلام میں رحمت'] },
  sections: [
    text('A life that teaches by example', 'عملی نمونۂ زندگی',
      'The Qur’an directs believers to look to the Messenger of Allah ﷺ as an excellent example (al-Ahzab 33:21). This is more than an invitation to admire a biography: it asks a reader to connect faith with conduct. Prayer, patience, honesty, restraint and responsibility toward others belong together. A careful study therefore reads reports in their setting and asks what value a teaching establishes, rather than turning a short quotation into a rule detached from its context.',
      'قرآنِ کریم اہلِ ایمان کو رسول اللہ ﷺ کی ذات میں بہترین نمونہ دیکھنے کی دعوت دیتا ہے (الاحزاب 33:21)۔ یہ صرف سوانح سے محبت کا بیان نہیں بلکہ ایمان اور کردار کو جوڑنے کی رہنمائی ہے۔ نماز، صبر، سچائی، ضبطِ نفس اور لوگوں کے حقوق ایک دوسرے سے وابستہ ہیں۔ اس لیے روایت کو اس کے سیاق میں پڑھنا اور یہ سمجھنا ضروری ہے کہ وہ کون سی اخلاقی قدر سکھاتی ہے؛ مختصر قول کو پس منظر سے کاٹ کر حکم بنا دینا درست مطالعہ نہیں۔'),
    quote('وَمَآ أَرْسَلْنَـٰكَ إِلَّا رَحْمَةً لِّلْعَـٰلَمِينَ', 'وَمَآ أَرْسَلْنَـٰكَ إِلَّا رَحْمَةً لِّلْعَـٰلَمِينَ', 'Qur’an, Surah al-Anbiya 21:107', 'قرآنِ کریم، سورۃ الانبیاء 21:107'),
    text('Mercy as a way of dealing with people', 'لوگوں کے ساتھ رحمت کا برتاؤ',
      'The verse above describes the Messenger ﷺ as mercy to the worlds. In daily life, mercy means meeting vulnerability with care, correcting without humiliation and refusing to make faith an excuse for cruelty. The Qur’an also tells the Prophet ﷺ that gentleness with people was a cause of their staying near him (Al Imran 3:159). Together, these passages make compassion part of responsible leadership and teaching—not a substitute for truth, but a humane way to uphold it.',
      'اوپر کی آیت رسول اللہ ﷺ کو تمام جہانوں کے لیے رحمت قرار دیتی ہے۔ روزمرہ زندگی میں رحمت کا مطلب کمزور کے ساتھ خیر خواہی، کسی کی تذلیل کیے بغیر اصلاح، اور دین کو سختی کا جواز نہ بنانا ہے۔ قرآنِ کریم رسول اللہ ﷺ کو لوگوں کے ساتھ نرمی کی تاکید بھی فرماتا ہے (آل عمران 3:159)۔ یہ آیات بتاتی ہیں کہ شفقت ذمہ دارانہ رہنمائی اور تعلیم کا حصہ ہے؛ حق کو چھوڑنا نہیں بلکہ اسے انسان دوستی سے پیش کرنا ہے۔'),
    text('Character, honesty and self-restraint', 'اخلاق، سچائی اور ضبطِ نفس',
      'The Qur’an praises the Prophet ﷺ for a tremendous character (al-Qalam 68:4). Sahih al-Bukhari 3559 reports his teaching that the best people are those best in character. Read together, these references place manners at the centre of religious life. They call a reader to speak truthfully, keep trusts, avoid vulgar speech and treat disagreement without contempt. Good character is not decoration added after worship; it is one of the ways a person’s devotion becomes visible to others.',
      'قرآنِ کریم رسول اللہ ﷺ کے عظیم اخلاق کی گواہی دیتا ہے (القلم 68:4)۔ صحیح بخاری 3559 میں آپ ﷺ کی یہ تعلیم نقل ہوئی ہے کہ بہترین لوگ وہ ہیں جن کے اخلاق بہترین ہوں۔ دونوں حوالوں کو ساتھ پڑھنے سے معلوم ہوتا ہے کہ حسنِ اخلاق دینی زندگی کے مرکز میں ہے۔ سچ بولنا، امانت ادا کرنا، نازیبا گفتگو سے بچنا اور اختلاف میں تحقیر نہ کرنا اسی رہنمائی کے عملی پہلو ہیں۔ عبادت کے بعد اخلاق کوئی اضافی زینت نہیں؛ اسی سے بندگی کا اثر دوسروں تک پہنچتا ہے۔'),
    text('Gentleness in speech and correction', 'گفتگو اور اصلاح میں نرمی',
      'In Sahih Muslim 2593, the Messenger ﷺ teaches that Allah loves gentleness and gives through it what is not given through harshness. The report offers a practical standard for families, teachers and community work: firmness can protect a principle while gentleness protects a person’s dignity. Before advising someone, consider the right moment, accurate knowledge and the likely effect of one’s words. A sincere reminder should open a door to improvement, not become a performance of superiority.',
      'صحیح مسلم 2593 میں رسول اللہ ﷺ کی تعلیم ہے کہ اللہ تعالیٰ نرمی کو پسند فرماتا ہے اور نرمی کے ذریعے وہ عطا فرماتا ہے جو سختی سے عطا نہیں ہوتا۔ یہ روایت خاندان، تدریس اور اجتماعی خدمت کے لیے عملی معیار دیتی ہے: اصول کی حفاظت میں مضبوطی ہو سکتی ہے مگر انسان کی عزت بھی محفوظ رہنی چاہیے۔ نصیحت سے پہلے وقت، علم کی صحت اور الفاظ کے اثر پر غور کیجیے۔ مخلصانہ یاد دہانی اصلاح کا دروازہ کھولے، برتری جتانے کا ذریعہ نہ بنے۔'),
    text('Worship, remembrance and everyday responsibility', 'عبادت، ذکر اور روزمرہ ذمہ داری',
      'The Prophetic model joins worship to service. Remembering Allah, fulfilling family responsibilities, earning honestly and caring for neighbours are not rival parts of a faithful life. The Qur’an’s description in 33:21 links following the Messenger ﷺ with hope in Allah and frequent remembrance. The point is not to copy an outward gesture while neglecting its purpose; it is to form a steady pattern in which worship nurtures patience and service keeps devotion connected to real people.',
      'نبوی نمونہ عبادت کو خدمت کے ساتھ جوڑتا ہے۔ اللہ کا ذکر، اہلِ خانہ کے حقوق، دیانت دارانہ کمائی اور پڑوسیوں کی خبر گیری ایک باایمان زندگی کے الگ الگ مخالف حصے نہیں۔ سورۂ احزاب 33:21 رسول اللہ ﷺ کی پیروی کو اللہ سے امید اور کثرتِ ذکر کے ساتھ بیان کرتی ہے۔ مقصد ظاہری عمل کی نقل کرکے اس کی روح بھلا دینا نہیں؛ ایسی مستقل روش پیدا کرنا ہے جس میں عبادت صبر سکھائے اور خدمت بندگی کو حقیقی انسانوں سے جوڑے۔'),
    text('The Prophet’s household and the Ahl al-Bayt', 'رسول اللہ ﷺ کا گھرانہ اور اہلِ بیت',
      'Love and respect for the Prophet’s family is part of this site’s purpose. Qur’an 33:33 and reports such as Sahih Muslim 2424 are central to Muslim discussions of Ahl al-Bayt. The way scholars define the term across its different contexts is not identical, so this collection identifies the scope used on each family page and keeps the biographies of the Prophet’s household distinct from the separate Sahaba collection.',
      'رسول اللہ ﷺ کے اہلِ خانہ سے محبت اور ادب اس مطالعہ گاہ کے بنیادی مقاصد میں ہے۔ قرآنِ کریم 33:33 اور صحیح مسلم 2424 جیسی روایات اہلِ بیت کے بارے میں مسلم گفتگو میں بنیادی مراجع ہیں۔ مختلف سیاق میں اصطلاح کی حد بندی اہلِ علم کے ہاں یکساں نہیں؛ اس لیے یہ مجموعہ ہر خاندانی صفحے پر اپنا دائرۂ کار واضح کرتا ہے اور اہلِ بیت کی سوانح کو صحابہ کے الگ مجموعے سے جدا رکھتا ہے۔'),
    text('How to study a hadith responsibly', 'حدیث کا ذمہ دارانہ مطالعہ',
      'A hadith reference is only a starting point. Check the collection, book and hadith number; read the full narration where possible; distinguish the Prophet’s reported words from a narrator’s explanation; and consult a qualified scholar when deriving legal rulings. Numbering can differ by edition, so the collection name and book title matter alongside the number. The brief reflections here are educational notes, not a fatwa or a replacement for tafsir and hadith scholarship.',
      'حدیث کا حوالہ تحقیق کا آغاز ہے۔ مجموعے، کتاب اور حدیث نمبر کو دیکھیے؛ ممکن ہو تو مکمل روایت پڑھیے؛ رسول اللہ ﷺ کے منقول الفاظ کو راوی کی وضاحت سے الگ سمجھیے؛ اور شرعی حکم اخذ کرنے کے لیے مستند عالم سے رجوع کیجیے۔ مختلف طبعات میں نمبر بدل سکتا ہے، اس لیے مجموعے اور کتاب کا نام بھی نمبر کے ساتھ درج ہونا چاہیے۔ یہاں کے مختصر نکات تعلیمی مطالعہ ہیں، فتویٰ یا تفسیر و حدیث کی تخصصی تحقیق کا بدل نہیں۔'),
    links([
      { href: '/heritage/person/prophet-muhammad', label: 'Prophet Muhammad ﷺ · biographical profile', labelUr: 'رسول اللہ ﷺ · سوانحی تعارف' },
      { href: '/ahl', label: 'The Ahl al-Bayt collection', labelUr: 'اہلِ بیت اطہار کا مجموعہ' },
      { href: '/heritage/person/fatimah', label: 'Sayyidah Fatimah al-Zahra (AS)', labelUr: 'سیدہ فاطمہ الزہراء سلام اللہ علیہا' },
      { href: '/bahu', label: 'Hazrat Sultan Bahu · life and works', labelUr: 'حضرت سلطان باہوؒ · سوانح و تصانیف' }
    ]),
    text('References', 'حوالہ جات',
      'Qur’an: al-Ahzab 33:21; Al Imran 3:159; al-Qalam 68:4; al-Anbiya 21:107; al-Ahzab 33:33. Hadith: Sahih al-Bukhari 3559; Sahih Muslim 2593 and 2424. Qur’anic translations vary; the English and Urdu explanations on this page are paraphrases unless placed in quotation marks.',
      'قرآنِ کریم: الاحزاب 33:21؛ آل عمران 3:159؛ القلم 68:4؛ الانبیاء 21:107؛ الاحزاب 33:33۔ احادیث: صحیح بخاری 3559؛ صحیح مسلم 2593 اور 2424۔ قرآنی تراجم کے الفاظ مختلف ہو سکتے ہیں؛ اس صفحے پر اردو اور انگریزی میں دی گئی توضیحات اقتباس کے بجائے مفہومی بیان ہیں، سوائے ان مقامات کے جو واوین میں ہوں۔')
  ]
};

const bahu = {
  title: 'Hazrat Sultan Bahu · Life, Works & Teachings', titleUr: 'حضرت سلطان باہوؒ · زندگی، تصانیف اور تعلیمات', slug: 'bahu',
  intro: 'A focused guide to Sultan-ul-Arifeen Hazrat Sultan Bahu: his literary legacy, the spiritual questions in his writings, the purpose of his teaching and ways to continue studying his work.',
  introUr: 'سلطان العارفین حضرت سلطان باہوؒ کی ادبی میراث، تحریروں کے روحانی مباحث، تعلیم کا مقصد اور ان کے کلام کے مزید مطالعے کا جامع تعارف۔',
  status: 'published', showInNav: true, template: 'article',
  seo: { title: 'Hazrat Sultan Bahu: Life, Works & Teachings | Faiz-e-Fatmi', description: 'Study Sultan Bahu’s writings on faqr, remembrance, the spiritual guide and inward reform, with careful source notes and related reading.', ogTitle: 'Hazrat Sultan Bahu · Life and Teachings', ogDescription: 'A bilingual guide to Sultan Bahu’s literary and spiritual legacy.', keywords: ['Hazrat Sultan Bahu', 'Sultan-ul-Arifeen', 'teachings of Sultan Bahu', 'Abyat-e-Bahu', 'Ain-ul-Faqr', 'Sarwari Qadiri'] },
  seoUr: { title: 'حضرت سلطان باہوؒ: زندگی اور تعلیمات | فیضِ فاطمی', description: 'فقر، ذکر، مرشد اور تزکیۂ قلب پر حضرت سلطان باہوؒ کی تحریروں کا محتاط حوالہ جاتی مطالعہ۔', ogTitle: 'حضرت سلطان باہوؒ · زندگی اور تعلیمات', ogDescription: 'حضرت سلطان باہوؒ کی ادبی اور روحانی میراث کا دو لسانی تعارف۔', keywords: ['حضرت سلطان باہوؒ', 'سلطان العارفین', 'تعلیماتِ باہو', 'ابیاتِ باہو', 'عین الفقر'] },
  sections: [
    { type: 'image', imageUrl: '', alt: 'Admin may add an appropriate, permission-cleared photograph of the Darbar or manuscripts; no sacred person is depicted.', altUr: 'منتظم اجازت یافتہ دربار یا مخطوطات کی مناسب تصویر شامل کر سکتا ہے؛ کسی مقدس شخصیت کی تصویر نہیں۔', caption: 'Image slot · suggested 1600 × 1000 px, WebP. Upload and preview in Admin → Pages.', captionUr: 'تصویر کی جگہ · تجویز کردہ 1600 × 1000 پکسل، WebP۔ ایڈمن پینل → صفحات میں اپ لوڈ اور پیش منظر دیکھیے۔', ratio: '16/10' },
    text('A Punjabi voice with a substantial written legacy', 'پنجابی آواز اور وسیع تصنیفی ورثہ',
      'Hazrat Sultan Bahu, honoured as Sultan-ul-Arifeen, is remembered as a seventeenth-century Punjabi Sufi poet and teacher. His Punjabi Abyat travelled widely through oral recitation, while Persian prose works associated with him address spiritual discipline and the seeker’s relationship with Allah. Bibliographies and manuscript traditions do not always agree on the number or exact attribution of works. For that reason, this site names particular books and editions where possible instead of repeating a single unqualified total.',
      'حضرت سلطان باہوؒ، جنہیں سلطان العارفین کے لقب سے یاد کیا جاتا ہے، سترھویں صدی کے پنجابی صوفی شاعر اور معلم کے طور پر معروف ہیں۔ آپ کے پنجابی ابیات زبانی روایت اور قرأت کے ذریعے عام ہوئے، جبکہ آپ سے منسوب فارسی نثری تصانیف روحانی تربیت اور سالک کے تعلق باللہ پر گفتگو کرتی ہیں۔ کتابیات اور مخطوطات میں تصانیف کی تعداد اور نسبت کے بارے میں ہر جگہ اتفاق نہیں؛ اس لیے یہاں ایک قطعی عدد دہرانے کے بجائے دستیاب کتابوں اور ایڈیشنوں کے نام دیے جاتے ہیں۔'),
    text('Faqr: need, humility and freedom from pride', 'فقر: احتیاج، عاجزی اور تکبر سے آزادی',
      'Faqr is a recurring idea in Sultan Bahu’s corpus. It should not be reduced to romanticising poverty or neglecting a family’s rights. In Sufi usage, the term points to the human being’s dependence on Allah, humility before the Creator and release from the illusion of self-sufficiency. Read a passage in its chapter and edition: the same word can carry different shades of meaning, and a short line of poetry cannot by itself establish a legal ruling.',
      'حضرت سلطان باہوؒ کے کلام میں فقر بار بار آنے والا تصور ہے۔ اسے غربت کی رومانوی تصویر یا اہلِ خانہ کے حقوق سے غفلت کے معنی نہیں دینے چاہییں۔ صوفیانہ استعمال میں یہ لفظ اللہ کے سامنے انسان کی احتیاج، خالق کے حضور عاجزی اور خود کفالت کے غرور سے آزادی کی طرف اشارہ کرتا ہے۔ عبارت کو اس کے باب اور نسخے میں پڑھیے؛ ایک لفظ کے کئی پہلو ہو سکتے ہیں، اور شعر کی ایک سطر اکیلے شرعی حکم ثابت نہیں کرتی۔'),
    text('Dhikr: remembrance that shapes attention', 'ذکر: دل و توجہ کو سنوارنے والی یاد',
      'Sultan Bahu’s poetry repeatedly turns the reader toward remembrance of Allah. The Qur’an describes hearts finding reassurance in Allah’s remembrance (al-Ra‘d 13:28), a useful scriptural context for studying this theme. The verse belongs to the Qur’an; a Sufi author’s explanation is a later interpretation and must be identified as such. In practice, remembrance is not only a count of words: it should deepen awareness, gratitude and ethical restraint in ordinary decisions.',
      'حضرت سلطان باہوؒ کے کلام میں بار بار توجہ اللہ کے ذکر کی طرف لوٹتی ہے۔ قرآنِ کریم فرماتا ہے کہ اللہ کے ذکر سے دلوں کو اطمینان ملتا ہے (الرعد 13:28)؛ ذکر کے اس موضوع کو سمجھنے کے لیے یہ قرآنی سیاق مفید ہے۔ آیت قرآن کا بیان ہے، جبکہ کسی صوفی مصنف کی تشریح بعد کی تعبیر ہے اور اسے اسی حیثیت سے پہچاننا چاہیے۔ عملی طور پر ذکر صرف الفاظ گننے کا نام نہیں؛ اسے روزمرہ فیصلوں میں آگہی، شکر اور اخلاقی ضبط بڑھانا چاہیے۔'),
    text('The murshid and the student’s responsibility', 'مرشد اور طالبِ راہ کی ذمہ داری',
      'Several Abyat use the relationship between murshid and seeker to describe learning, correction and spiritual companionship. The guide’s place in this literature is not a licence for unquestioning power: a student remains accountable for conduct, and every claim should be weighed against sound religious learning and the Qur’an and Sunnah. The familiar “Alif Allah” image of a planted flower is a poetic invitation to consider how patient guidance can cultivate remembrance; translations and wording differ across recensions.',
      'متعدد ابیات میں مرشد اور طالب کا تعلق تعلیم، اصلاح اور روحانی صحبت کے استعارے کے طور پر آتا ہے۔ اس ادب میں مرشد کا مقام بے سوال اختیار کا جواز نہیں؛ طالب اپنے کردار کا خود جواب دہ ہے، اور ہر دعوے کو معتبر دینی علم، قرآن اور سنت کے معیار پر پرکھنا چاہیے۔ معروف “الف اللہ” میں بوٹی لگانے کی تصویر اس بات پر غور کی دعوت دیتی ہے کہ صبر سے ملنے والی رہنمائی ذکر کو کیسے پروان چڑھاتی ہے؛ مختلف روایتوں میں الفاظ اور تراجم بدل سکتے ہیں۔'),
    text('What was the purpose of his teaching?', 'آپ کی تعلیم کا مقصد کیا تھا؟',
      'The writings aim to move a reader from information toward inward change: recognise dependence on Allah, examine the ego, keep remembrance alive and let belief shape action. This is a reading of recurring themes, not a verbatim manifesto attributed to Sultan Bahu. The Qur’an’s call to worship (al-Dhariyat 51:56) and to prepare for what one sends ahead (al-Hashr 59:18) provide broader Islamic context for worship and self-accounting. They should not be presented as proof that a particular later Sufi method is the only valid interpretation.',
      'ان تحریروں کا مقصد قاری کو محض معلومات سے باطنی اصلاح کی طرف لے جانا ہے: اللہ کے حضور اپنی احتیاج پہچاننا، نفس کا محاسبہ کرنا، ذکر کو زندہ رکھنا اور عقیدے کو عمل میں ڈھالنا۔ یہ بار بار آنے والے موضوعات کی تشریح ہے، سلطان باہوؒ کا لفظ بہ لفظ منسوب منشور نہیں۔ قرآنِ کریم کی عبادت کی دعوت (الذاریات 51:56) اور اپنے آنے والے اعمال پر نظر رکھنے کی ہدایت (الحشر 59:18) عبادت اور محاسبے کا وسیع اسلامی سیاق دیتی ہیں۔ انہیں کسی ایک بعد کے صوفی طریقے کے واحد درست ہونے کی دلیل نہیں بنانا چاہیے۔'),
    text('Works and how to read them', 'تصانیف اور مطالعے کا طریقہ',
      'Begin with a named text and a documented edition. Ain-ul-Faqr introduces many themes associated with the path; Nur-ul-Huda develops questions of guidance and spiritual practice; the Punjabi Abyat reward attention to idiom, metre and variant readings. A translation is an aid, not a replacement for the original language. When an attribution, verse or practice differs between editions, note the editor and page rather than silently combining versions.',
      'ایک متعین کتاب اور درج شدہ ایڈیشن سے آغاز کیجیے۔ عین الفقر میں اس راہ سے متعلق متعدد موضوعات ملتے ہیں؛ نور الہدیٰ میں ہدایت اور روحانی عمل کے مباحث آتے ہیں؛ پنجابی ابیات کو محاورے، وزن اور مختلف قرأتوں کے ساتھ پڑھنا مفید ہے۔ ترجمہ معاون ہے، اصل زبان کا بدل نہیں۔ جہاں نسبت، شعر یا عمل مختلف نسخوں میں بدلتا ہو، وہاں ایڈیٹر اور صفحہ درج کیجیے، مختلف نسخوں کو خاموشی سے ملا نہ دیجیے۔'),
    text('Scriptural references and a careful comparison', 'قرآنی و حدیثی حوالہ اور محتاط تقابل',
      'For a reader asking how these themes relate to Islam’s foundational sources: Qur’an 13:28 speaks about reassurance through remembrance; Qur’an 51:56 describes the purpose of worship; Qur’an 59:18 calls believers to self-accounting. Sahih al-Bukhari 1 places intention at the centre of action, and Sahih al-Bukhari 3559 praises excellent character. These texts offer a framework for reflection on dhikr, intention and conduct. They are not quotations from Sultan Bahu and do not independently verify every later story told about him.',
      'یہ سوال کہ ان موضوعات کا اسلام کے بنیادی مآخذ سے کیا تعلق ہے، اس کے لیے قرآن 13:28 ذکر سے اطمینان، قرآن 51:56 مقصدِ عبادت، اور قرآن 59:18 محاسبۂ نفس کی طرف رہنمائی کرتا ہے۔ صحیح بخاری 1 میں عمل کی بنیاد نیت کو قرار دیا گیا ہے اور صحیح بخاری 3559 بہترین اخلاق کی فضیلت بیان کرتی ہے۔ یہ نصوص ذکر، نیت اور کردار پر غور کا دینی فریم ورک دیتی ہیں؛ یہ سلطان باہوؒ کے اقتباسات نہیں اور نہ ہی ان سے منسوب ہر بعد کی حکایت کی الگ تصدیق کرتی ہیں۔'),
    links([
      { href: '/study/bahu', label: 'Study Sultan Bahu’s teachings', labelUr: 'حضرت سلطان باہوؒ کی تعلیمات کا مطالعہ' },
      { href: '/abyat', label: 'Read Abyat-e-Bahu with context', labelUr: 'ابیاتِ باہو سیاق کے ساتھ پڑھیے' },
      { href: '/teachings/prophetic-guidance', label: 'Prophetic guidance: Qur’an and hadith references', labelUr: 'نبوی رہنمائی: قرآن و حدیث کے حوالہ جات' },
      { href: '/library', label: 'Find books and editions in the library', labelUr: 'کتب خانے میں کتابیں اور ایڈیشن دیکھیے' }
    ]),
    text('Selected sources and editorial note', 'منتخب مآخذ اور اداراتی وضاحت',
      'Primary and reference reading: Hazrat Sultan Bahu, Ain-ul-Faqr; Nur-ul-Huda; Punjabi Abyat (consult a named edition); Kirpal Singh Khak and Janak Raj Puri, Sultan Bahoo: The Life and Teachings. Qur’anic context: al-Ra‘d 13:28, al-Dhariyat 51:56, al-Hashr 59:18. Hadith context: Sahih al-Bukhari 1 and 3559. Bibliographic traditions differ; this page separates the author’s attributed themes from Qur’an and hadith evidence.',
      'اصل اور معاون مطالعہ: حضرت سلطان باہوؒ، عین الفقر؛ نور الہدیٰ؛ پنجابی ابیات (متعین ایڈیشن کے ساتھ پڑھیے)؛ Kirpal Singh Khak اور Janak Raj Puri، Sultan Bahoo: The Life and Teachings۔ قرآنی سیاق: الرعد 13:28، الذاریات 51:56، الحشر 59:18۔ حدیثی سیاق: صحیح بخاری 1 اور 3559۔ کتابی روایتوں میں اختلاف ہے؛ یہ صفحہ منسوب موضوعات کو قرآن و حدیث کے شواہد سے الگ رکھتا ہے۔')
  ]
};

async function savePage(data) {
  const { slug, ...fields } = data;
  await Page.findOneAndUpdate({ slug }, { $set: fields, $setOnInsert: { slug } }, { upsert: true, new: true, runValidators: true });
}

(async () => {
  await mongoose.connect(process.env.MONGODB_URI || process.env.MONGO_URI);
  await savePage(prophet);
  await savePage(bahu);
  const prophetProfile = await Page.findOne({ slug:'heritage/person/prophet-muhammad' }).lean();
  if (prophetProfile) {
    const currentSections = prophetProfile.sections || [];
    const relatedLinks = links([
      { href:'/teachings/prophetic-guidance', label:'Study the Prophet’s teachings with Qur’an and hadith references', labelUr:'رسول اللہ ﷺ کی تعلیمات قرآن و حدیث کے حوالوں کے ساتھ پڑھیے' },
      { href:'/ahl', label:'Explore the Ahl al-Bayt collection', labelUr:'اہلِ بیت اطہار کا مجموعہ دیکھیے' }
    ]);
    const nextSections = currentSections.some(s => s.type === 'list' && (s.links || []).some(l => l.href === '/teachings/prophetic-guidance'))
      ? currentSections : [...currentSections, relatedLinks];
    await Page.updateOne({ _id:prophetProfile._id }, { $set:{ sections:nextSections } });
  }
  const distinctIntros = {
    'heritage/person/ali-al-hadi': ['A biographical guide to Hazrat Imam Ali al-Hadi (AS), his scholarship in Samarra and the sources behind his titles and legacy.', 'حضرت امام علی الہادی علیہ السلام کی سوانح، سامرہ میں علمی کردار اور القاب و میراث سے متعلق مآخذ کا تعارف۔'],
    'heritage/person/musa-al-kazim': ['Read about Hazrat Imam Musa al-Kazim (AS), his learning, family and life under early Abbasid rule, with a note on variant historical reports.', 'حضرت امام موسیٰ کاظم علیہ السلام کے علم، خاندان اور ابتدائی عباسی عہد میں زندگی کا مطالعہ؛ تاریخی روایتوں کے اختلاف کے ساتھ۔'],
    'heritage/person/jafar-al-sadiq': ['A focused profile of Hazrat Imam Ja‘far al-Sadiq (AS), the scholarly circles of Madinah and his enduring place in Islamic learning.', 'حضرت امام جعفر صادق علیہ السلام، مدینہ کے علمی حلقوں اور اسلامی علوم میں آپ کے دیرپا مقام کا خصوصی تعارف۔'],
    'heritage/person/zayn-al-abidin': ['Explore the life of Hazrat Imam Ali Zayn al-Abidin (AS), the household’s surviving witness of Karbala and a teacher remembered in Madinah.', 'حضرت امام علی زین العابدین علیہ السلام کی سیرت؛ کربلا کے بعد خاندان کے زندہ گواہ اور مدینہ کے معلم کی حیثیت سے آپ کا تعارف۔'],
    'heritage/person/husayn': ['A respectful account of Hazrat Imam Hussain (RA), his family, stand and shahadat at Karbala, with a separate detailed event narrative.', 'حضرت امام حسین رضی اللہ عنہ کے خاندان، موقف اور کربلا میں شہادت کا باادب تعارف؛ واقعے کی تفصیل الگ صفحے پر ہے۔']
  };
  for (const [slug,[intro,introUr]] of Object.entries(distinctIntros)) await Page.updateOne({ slug }, { $set:{ intro,introUr } });
  await Page.updateOne({ slug:'auliya/3' }, { $set:{
    title:'Ali al-Hujwiri · Auliya collection entry', titleUr:'علی ہجویریؒ · اولیائے کرام کے مجموعے میں',
    intro:'This collection entry points readers to the full biography of Data Ganj Bakhsh and his Persian work, Kashf al-Mahjub.',
    introUr:'یہ مجموعے کا اندراج داتا گنج بخشؒ کی مکمل سوانح اور فارسی تصنیف کشف المحجوب کے مطالعے تک رہنمائی کرتا ہے۔',
    sections:[text('Continue to the full profile','مکمل تعارف دیکھیے','For the full account of Ali al-Hujwiri’s life, the questions addressed in Kashf al-Mahjub and the source notes, open his dedicated biography. This directory entry is kept brief to avoid reproducing that article.', 'حضرت علی ہجویریؒ کی سیرت، کشف المحجوب کے مباحث اور ماخذی نوٹ کے لیے ان کا مخصوص سوانحی صفحہ کھولیے۔ اس ڈائریکٹری اندراج کو مختصر رکھا گیا ہے تاکہ مکمل مضمون دوبارہ نہ دہرایا جائے۔'), links([{href:'/heritage/person/ali-hujwiri',label:'Read Ali al-Hujwiri’s full biography',labelUr:'حضرت علی ہجویریؒ کی مکمل سوانح پڑھیے'}])]
  } });
  for (const [slug, bookTitle, bookUr] of [
    ['read/ain-ul-faqr/2','Ain-ul-Faqr','عین الفقر'],
    ['read/kaleed/2','Kaleed-ul-Tauheed (Kalan)','کلید التوحید (کلان)']
  ]) await Page.updateOne({ slug }, { $set:{
    intro:`This reader page is an edition guide for ${bookTitle}. Check the publisher, translator and page numbering in the edition before citing a passage.`,
    introUr:`یہ مطالعہ صفحہ ${bookUr} کے ایڈیشن کی رہنمائی کے لیے ہے۔ کسی عبارت کا حوالہ دینے سے پہلے نسخے میں ناشر، مترجم اور صفحہ نمبر کی تصدیق کیجیے۔`
  } });
  for (const [slug, english, urdu] of [
    ['read/ain-ul-faqr/2', 'For Ain-ul-Faqr, verify the translator, publisher and page number in the named edition before quoting a passage.', 'عین الفقر سے عبارت نقل کرنے سے پہلے متعین ایڈیشن میں مترجم، ناشر اور صفحہ نمبر کی تصدیق کیجیے۔'],
    ['read/kaleed/2', 'This guide helps locate an edition of Kaleed-ul-Tauheed (Kalan); it does not reproduce a text whose source has not been checked.', 'یہ رہنما کلید التوحید (کلان) کا ایڈیشن تلاش کرنے میں مدد دیتا ہے؛ غیرمصدقہ متن کو یہاں نقل نہیں کیا گیا۔']
  ]) {
    const reader = await Page.findOne({ slug }).lean();
    if (reader?.sections?.[0]?.html) {
      const sections = [...reader.sections];
      sections[0] = { ...sections[0], html: sections[0].html.replace('Open the linked edition to continue with the published text.', english).replace('This entry contains an editorial reading guide.', 'Use this note to verify the work and edition before citing.'), htmlUr: (sections[0].htmlUr || '').replace('شائع شدہ متن کے ساتھ جاری رکھنے کے لیے لنک کردہ ایڈیشن کو کھولیں۔', urdu).replace('یہ اندراج ادارتی پڑھنے کی گائیڈ پر مشتمل ہے۔', 'حوالہ دینے سے پہلے کتاب اور ایڈیشن کی تفصیل جانچنے کے لیے یہ نوٹ دیکھیے۔').replaceAll('lang="en" dir="ltr"', 'lang="ur" dir="rtl"') };
      await Page.updateOne({ _id:reader._id }, { $set:{ sections } });
    }
  }
  await Page.findOneAndUpdate({ slug: 'study/bahu' }, { $set: {
    intro: 'A thematic companion to Sultan Bahu’s writings, tracing remembrance, faqr, the murshid and inward reform. Each theme is linked to the relevant poetry or named text, with separate Qur’an and hadith references for comparison.',
    introUr: 'حضرت سلطان باہوؒ کی تحریروں کا موضوعاتی ساتھی مطالعہ: ذکر، فقر، مرشد اور باطنی اصلاح۔ ہر موضوع متعلقہ شعر یا متعین کتاب کے ساتھ درج ہے، جبکہ تقابل کے لیے قرآنی اور حدیثی حوالہ الگ رکھے گئے ہیں۔',
    sections: [
      text('How the themes connect', 'موضوعات کا باہمی تعلق', 'This study follows four threads across Sultan Bahu’s writing: remembrance of Allah, the meaning of faqr, guidance through a murshid, and the change that should appear in a seeker’s conduct. Qur’an 13:28 is a scriptural reference for remembrance; it is not a quotation from Bahu. The distinction matters: the verse is revelation, while a later author’s explanation is commentary.', 'اس مطالعے میں حضرت سلطان باہوؒ کے کلام کے چار دھاگے دیکھے گئے ہیں: ذکرِ الٰہی، فقر کا مفہوم، مرشد سے رہنمائی، اور سالک کے کردار میں ظاہر ہونے والی تبدیلی۔ قرآن 13:28 ذکر کے لیے قرآنی حوالہ ہے؛ یہ باہوؒ کا اقتباس نہیں۔ فرق اہم ہے: آیت وحی ہے، جبکہ بعد کے مصنف کی تشریح تفسیر و تعبیر ہے۔'),
      text('Read a poem before its explanation', 'تشریح سے پہلے شعر پڑھیے', 'Begin with the Punjabi text, then compare transliteration and translation. The familiar Alif Allah stanza uses a flower planted by the murshid as an image of remembrance taking root. A translation can flatten regional idiom, so compare more than one reliable edition when the wording changes. The reading pages provide the original text, transliteration, explanation and source notes in separate views.', 'پہلے پنجابی متن پڑھیے، پھر رومن نقل اور ترجمے کا تقابل کیجیے۔ معروف الف اللہ والے بند میں مرشد کے لگائے ہوئے پھول کو ذکر کے دل میں راسخ ہونے کی تصویر بنایا گیا ہے۔ ترجمہ علاقائی محاورہ سادہ کر سکتا ہے، اس لیے الفاظ بدلنے پر ایک سے زیادہ معتبر نسخے دیکھیے۔ مطالعے کے صفحات میں اصل متن، رومن نقل، تشریح اور ماخذ الگ الگ موجود ہیں۔'),
      text('From remembrance to ethical action', 'ذکر سے اخلاقی عمل تک', 'Dhikr is most meaningful when it changes attention and behaviour. Qur’an 51:56 frames worship as a central purpose of human life; Sahih al-Bukhari 1 reminds readers that actions are judged by intentions. Reading these sources alongside Bahu’s poetry invites a question for the seeker: does remembrance make speech more truthful, dealings fairer and service more sincere?', 'ذکر اس وقت زیادہ بامعنی ہوتا ہے جب وہ توجہ اور کردار کو بدلے۔ قرآن 51:56 انسانی زندگی میں عبادت کے مقصد کو بیان کرتا ہے؛ صحیح بخاری 1 یاد دلاتی ہے کہ اعمال کا دارومدار نیتوں پر ہے۔ ان مآخذ کو باہوؒ کے کلام کے ساتھ پڑھنے سے سالک اپنے آپ سے پوچھ سکتا ہے: کیا ذکر گفتگو کو سچا، معاملات کو منصفانہ اور خدمت کو مخلص بناتا ہے؟'),
      links([{href:'/abyat/original-punjabi-text',label:'Original Punjabi text',labelUr:'اصل پنجابی متن'},{href:'/abyat/transliteration',label:'Transliteration',labelUr:'رومن نقل'},{href:'/abyat/translation-explanation',label:'Translation and explanation',labelUr:'ترجمہ اور تشریح'},{href:'/abyat/source-edition',label:'Source or edition',labelUr:'ماخذ یا نسخہ'}]),
      text('References and limits', 'حوالہ جات اور حدود', 'Sultan Bahu: Ain-ul-Faqr and the Punjabi Abyat, read in a named edition. Qur’an 13:28 and 51:56. Sahih al-Bukhari 1. The scriptural references provide context for reflection; they do not establish the wording or attribution of every poem.', 'حضرت سلطان باہوؒ: عین الفقر اور پنجابی ابیات، متعین ایڈیشن کے مطابق۔ قرآن 13:28 اور 51:56۔ صحیح بخاری 1۔ قرآنی و حدیثی حوالے غور کا سیاق فراہم کرتے ہیں؛ ہر شعر کے الفاظ یا نسبت کی الگ تصدیق نہیں کرتے۔')
    ]
  } }, { new: true });
  const existing = await Setting.findOne({ key: 'site' }).lean();
  const value = { ...(existing?.value || {}) };
  const slides = Array.isArray(value.slides) && value.slides.length ? value.slides : [];
  const idx = slides.findIndex(s => s.href === '/teachings/prophetic-guidance');
  const slide = { eyebrow:'THE TEACHINGS OF THE BELOVED PROPHET ﷺ', eyebrowUr:'حضور نبی اکرم ﷺ کی تعلیمات', title:'Mercy, character and guidance from the Prophet ﷺ', titleUr:'رحمت، اخلاق اور ہدایتِ رسول ﷺ', text:'Explore Qur’anic guidance and carefully referenced teachings of the Messenger of Allah ﷺ, with reflections on compassion, good character and daily conduct.', textUr:'رسول اللہ ﷺ کی قرآنی رہنمائی اور حوالہ جاتی تعلیمات پڑھیے؛ رحمت، حسنِ اخلاق اور روزمرہ کردار پر غور کیجیے۔', imageUrl:'/courtyard.webp', desktopImageUrl:'/courtyard.webp', mobileImageUrl:'/courtyard.webp', linkText:'Explore his teachings', linkTextUr:'تعلیمات پڑھیے', href:'/teachings/prophetic-guidance' };
  if (idx >= 0) slides[idx] = { ...slides[idx], ...slide }; else slides.splice(1, 0, slide);
  value.slides = slides;
  value.homeContent = { ...(value.homeContent || {}), prophetTitle:'Teachings of our beloved Prophet Muhammad ﷺ', prophetTitleUr:'ہمارے محبوب نبی حضرت محمد مصطفیٰ ﷺ کی تعلیمات', prophetText:'The Qur’an presents the Messenger of Allah ﷺ as a beautiful example and a mercy to the worlds. Explore his guidance on worship, mercy, trust and good character through referenced verses and hadith.', prophetTextUr:'قرآنِ کریم رسول اللہ ﷺ کو بہترین نمونہ اور تمام جہانوں کے لیے رحمت بیان کرتا ہے۔ عبادت، رحمت، امانت اور حسنِ اخلاق سے متعلق آپ کی تعلیمات آیات و احادیث کے حوالوں کے ساتھ پڑھیے۔', prophetImage:value.homeContent?.prophetImage || '/courtyard.webp' };
  await Setting.updateOne({ key:'site' }, { $set:{ value } }, { upsert:true });
  const count = await Page.countDocuments({ status:'published' });
  console.log(`Published bilingual Prophet teachings page; expanded Sultan Bahu and study pages; added editable homepage feature and slide. Published pages: ${count}.`);
  await mongoose.disconnect();
})().catch(async e => { console.error(e); await mongoose.disconnect(); process.exit(1); });
