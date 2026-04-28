export interface Surah {
  id: number;
  name: string;
  transliteration: string;
  translation: string;
  ar: string;
  en: string;
  bn: string;
}

export const SHORT_SURAHS: Surah[] = [
  {
    id: 1,
    name: "Al-Fatihah",
    transliteration: "Al-Fatihah",
    translation: "The Opening",
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...",
    en: "In the name of Allah, the Beneficent, the Merciful. Praise be to Allah, Lord of the Worlds...",
    bn: "পরম করুণাময় অসীম দয়ালু আল্লাহর নামে। সমস্ত প্রশংসা আল্লাহর জন্য, যিনি বিশ্বজগতের পালনকর্তা..."
  },
  {
    id: 112,
    name: "Al-Ikhlas",
    transliteration: "Al-Ikhlas",
    translation: "The Purity",
    ar: "قُلْ هُوَ اللَّهُ أَحَدٌ. اللَّهُ الصَّمَدُ...",
    en: "Say: He is Allah, the One. Allah, the Eternal, Absolute...",
    bn: "বলুন, তিনি আল্লাহ, এক। আল্লাহ অমুখাপেক্ষী..."
  }
];

export const DAILY_DUAS = [
  {
    id: 1,
    title: "Before Sleeping",
    ar: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ",
    en: "In Your name, my Lord, I lay on my side and by You I rise.",
    bn: "হে আমার রব! আপনার নামেই আমি কাত হয়ে শুলাম এবং আপনার সাহায্যেই আমি আবার উঠব।"
  }
];
