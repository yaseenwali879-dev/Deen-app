export interface LearningGuide {
  id: string;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  category: 'wudu' | 'salah' | 'zakat' | 'hadith' | 'seerah';
  summaryEn: string;
  summaryUr: string;
  summaryAr: string;
  steps?: { title: string; desc: string; reference?: string }[];
  verifiedSource: string;
}

export const LEARNING_GUIDES: LearningGuide[] = [
  {
    id: 'guide_wudu',
    titleEn: 'Step-by-Step Wudu (Ablution)',
    titleUr: 'وضو کا مکمل طریقہ',
    titleAr: 'صفة الوضوء الصحيحة بالخطوات',
    category: 'wudu',
    summaryEn: 'Purify yourself before Salah with authentic Sunnah steps.',
    summaryUr: 'سنتِ نبوی کے مطابق وضو کا درست طریقہ سیکھیں۔',
    summaryAr: 'تعلم صفة الوضوء الكاملة كما ثبتت عن النبي ﷺ.',
    verifiedSource: 'Sahih Al-Bukhari 159, Sahih Muslim 226',
    steps: [
      { title: '1. Niyyah & Bismillah', desc: 'Make intention in the heart and say "Bismillah".' },
      { title: '2. Wash Hands 3x', desc: 'Wash both hands up to the wrists, clearing between fingers.' },
      { title: '3. Rinse Mouth & Nose 3x', desc: 'Rinse mouth and sniff water into nostril, then blow out.' },
      { title: '4. Wash Face 3x', desc: 'Wash face from hairline to chin and earlobe to earlobe.' },
      { title: '5. Wash Arms 3x', desc: 'Wash right arm up to and including elbow 3x, then left arm 3x.' },
      { title: '6. Wipe Head & Ears 1x', desc: 'Wipe wet hands over head front to back and back to front, then inner/outer ears.' },
      { title: '7. Wash Feet 3x', desc: 'Wash right foot up to ankles including between toes 3x, then left foot 3x.' },
    ],
  },
  {
    id: 'guide_salah',
    titleEn: 'Authentic Method of Salah',
    titleUr: 'نمازِ مسنون کا طریقہ',
    titleAr: 'صفة صلاة النبي ﷺ',
    category: 'salah',
    summaryEn: 'Detailed guide to performing prayer as described by the Prophet ﷺ.',
    summaryUr: 'نبی کریم ﷺ کے طریقہ مبارک کے مطابق نماز سیکھیں۔',
    summaryAr: 'شرح مبسط لكيفية أداء الصلاة بجميع أركانها وسننها.',
    verifiedSource: 'Sahih Al-Bukhari 757, Sunan Abi Dawud 730',
    steps: [
      { title: '1. Takbirat al-Ihram', desc: 'Face Qibla, raise hands to ears/shoulders and say "Allahu Akbar".' },
      { title: '2. Qiyam & Recitation', desc: 'Place right hand over left on chest/stomach. Recite Sana, Surah Al-Fatihah, and another Surah.' },
      { title: '3. Ruku (Bowing)', desc: 'Say Allahu Akbar, bow with straight back, hands on knees. Say "Subhana Rabbiyal-A\'zim" 3x.' },
      { title: '4. I\'tidal (Standing)', desc: 'Rise saying "Sami\'Allahu liman hamidah", then "Rabbana walakal-hamd".' },
      { title: '5. Sujud (Prostration)', desc: 'Prostrate on 7 limbs (forehead+nose, 2 hands, 2 knees, 2 toes). Say "Subhana Rabbiyal-A\'la" 3x.' },
      { title: '6. Tashahhud & Taslim', desc: 'Sit for Tashahhud, recite Attahiyyat, Durood Ibrahim, and conclude with Salam to right and left.' },
    ],
  },
];

export const DAILY_HADITHS = [
  {
    id: 'h1',
    textAr: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    textEn: 'Actions are judged by intentions, and every person will get what they intended.',
    textUr: 'اعمال کا دارومدار نیتوں پر ہے اور ہر انسان کے لیے وہی ہے جس کی اس نے نیت کی۔',
    source: 'Sahih Al-Bukhari 1, Sahih Muslim 1907',
  },
  {
    id: 'h2',
    textAr: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    textEn: 'The best among you are those who learn the Quran and teach it.',
    textUr: 'تم میں سے بہترین شخص وہ ہے جو قرآن سیکھے اور سکھائے۔',
    source: 'Sahih Al-Bukhari 5027',
  },
  {
    id: 'h3',
    textAr: 'الطُّهُورُ شَطْرُ الإِيمَانِ',
    textEn: 'Purity is half of faith.',
    textUr: 'پاکیزگی اور طہارت نصف ایمان ہے۔',
    source: 'Sahih Muslim 223',
  },
];
