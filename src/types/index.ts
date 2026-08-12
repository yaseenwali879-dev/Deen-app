export type Language = 'en' | 'ur' | 'ar';

export type CalculationMethodId =
  | 'MWL'
  | 'ISNA'
  | 'EGYPT'
  | 'MAKKAH'
  | 'KARACHI'
  | 'TEHRAN'
  | 'GULF';

export type AsrJuristicMethod = 'Standard' | 'Hanafi';

export interface LocationInfo {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface UserSettings {
  language: Language;
  theme: 'light' | 'dark' | 'system';
  isRTL: boolean;
  location: LocationInfo;
  calculationMethod: CalculationMethodId;
  asrJuristic: AsrJuristicMethod;
  hijriAdjustmentDays: number;
  notificationsEnabled: boolean;
  notificationBeforeMinutes: number; // 0, 5, 10
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  userName: string;
  userEmail: string;
  isGuest: boolean;
  isPremium: boolean;
  hasOnboarded: boolean;
  fontSizeArabic: number;
  fontSizeTranslation: number;
  showUrdu: boolean;
  showEnglish: boolean;
}

export interface PrayerTime {
  id: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  nameEn: string;
  nameAr: string;
  nameUr: string;
  timeString: string;
  date: string; // YYYY-MM-DD
  isPassed: boolean;
  isCurrent: boolean;
  isNext: boolean;
  completed: boolean;
}

export interface DailyPrayerRecord {
  date: string; // YYYY-MM-DD
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
}

export interface Surah {
  number: number;
  nameAr: string;
  nameEn: string;
  translationEn: string;
  translationUr: string;
  versesCount: number;
  revelationType: 'Meccan' | 'Medinan';
  juzStart: number;
  pageNumber: number;
}

export interface Ayah {
  numberInSurah: number;
  numberInQuran: number;
  surahNumber: number;
  textAr: string;
  translationEn: string;
  translationUr: string;
  juz: number;
  page: number;
}

export interface KhatmPlan {
  id: string;
  title: string;
  targetDays: number;
  startDate: string;
  totalPages: number;
  pagesReadToday: number;
  pagesPerDay: number;
  currentSurah: number;
  currentAyah: number;
  completed: boolean;
}

export interface Bookmark {
  id: string;
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  ayahNumber: number;
  timestamp: string;
  note?: string;
}

export interface DhikrItem {
  id: string;
  titleAr: string;
  titleEn: string;
  titleUr: string;
  transliteration: string;
  meaningEn: string;
  meaningUr: string;
  targetCount: number;
  currentCount: number;
  category: 'morning' | 'evening' | 'post_salah' | 'sleep' | 'quranic_dua' | 'general';
  reference?: string;
}

export interface IslamicChallenge {
  id: string;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  descriptionEn: string;
  durationDays: number;
  currentDay: number;
  completed: boolean;
  badgeIcon: string;
  category: 'salah' | 'quran' | 'dhikr' | 'habit';
  rewardXP: number;
}

export interface IslamicHabit {
  id: string;
  titleEn: string;
  titleUr: string;
  titleAr: string;
  descriptionEn: string;
  icon: string;
  completedToday: boolean;
  streakDays: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  timestamp: string;
  reflectionText: string;
  gratitudeList: string[];
  duasList: string[];
  mood: 'peaceful' | 'seeking' | 'grateful' | 'repentant' | 'hopeful';
}

export interface AdminContentRecord {
  id: string;
  title: string;
  contentType: 'quran_translation' | 'adhkar_text' | 'hadith' | 'learning_guide';
  sourceVerified: boolean;
  verificationSource: string; // e.g. "King Fahd Quran Printing Complex", "Sahih al-Bukhari 1:1"
  status: 'verified' | 'pending_review' | 'flagged';
  lastReviewedBy: string;
  reviewedDate: string;
}
