import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserSettings, DailyPrayerRecord, KhatmPlan, Bookmark, JournalEntry, AdminContentRecord, DhikrItem, IslamicChallenge, IslamicHabit } from '../types';

const KEYS = {
  USER_SETTINGS: 'deen_user_settings',
  DAILY_PRAYERS: 'deen_daily_prayers_',
  KHATM_PLAN: 'deen_khatm_plan',
  BOOKMARKS: 'deen_bookmarks',
  LAST_READ: 'deen_last_read',
  JOURNAL: 'deen_journal_entries',
  CUSTOM_DHIKR: 'deen_custom_dhikr',
  CHALLENGES: 'deen_challenges',
  HABITS: 'deen_habits',
  ADMIN_RECORDS: 'deen_admin_records',
};

export const DEFAULT_SETTINGS: UserSettings = {
  language: 'en',
  theme: 'dark',
  isRTL: false,
  location: {
    city: 'Makkah',
    country: 'Saudi Arabia',
    latitude: 21.4225,
    longitude: 39.8262,
    timezone: 'Asia/Riyadh',
  },
  calculationMethod: 'MAKKAH',
  asrJuristic: 'Standard',
  hijriAdjustmentDays: 0,
  notificationsEnabled: true,
  notificationBeforeMinutes: 10,
  soundEnabled: true,
  vibrationEnabled: true,
  userName: 'Deen Companion User',
  userEmail: 'user@deencompanion.app',
  isGuest: true,
  isPremium: false,
  hasOnboarded: false,
  fontSizeArabic: 24,
  fontSizeTranslation: 15,
  showUrdu: true,
  showEnglish: true,
};

export async function loadUserSettings(): Promise<UserSettings> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.USER_SETTINGS);
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.warn('Error loading settings:', e);
  }
  return DEFAULT_SETTINGS;
}

export async function saveUserSettings(settings: UserSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.USER_SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Error saving settings:', e);
  }
}

export async function loadDailyPrayerRecord(dateStr: string): Promise<DailyPrayerRecord> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.DAILY_PRAYERS + dateStr);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Error loading daily prayer:', e);
  }
  return { date: dateStr, fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };
}

export async function saveDailyPrayerRecord(record: DailyPrayerRecord): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.DAILY_PRAYERS + record.date, JSON.stringify(record));
  } catch (e) {
    console.error('Error saving prayer record:', e);
  }
}

export async function loadJournalEntries(): Promise<JournalEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.JOURNAL);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Error loading journal:', e);
  }
  return [];
}

export async function saveJournalEntry(entry: JournalEntry): Promise<JournalEntry[]> {
  const current = await loadJournalEntries();
  const updated = [entry, ...current.filter((e) => e.id !== entry.id)];
  await AsyncStorage.setItem(KEYS.JOURNAL, JSON.stringify(updated));
  return updated;
}

export async function loadKhatmPlan(): Promise<KhatmPlan | null> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.KHATM_PLAN);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Error loading khatm plan:', e);
  }
  return null;
}

export async function saveKhatmPlan(plan: KhatmPlan | null): Promise<void> {
  try {
    if (plan === null) {
      await AsyncStorage.removeItem(KEYS.KHATM_PLAN);
    } else {
      await AsyncStorage.setItem(KEYS.KHATM_PLAN, JSON.stringify(plan));
    }
  } catch (e) {
    console.error('Error saving khatm plan:', e);
  }
}

export async function loadBookmarks(): Promise<Bookmark[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.BOOKMARKS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Error loading bookmarks:', e);
  }
  return [];
}

export async function saveBookmarks(bookmarks: Bookmark[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.BOOKMARKS, JSON.stringify(bookmarks));
  } catch (e) {
    console.error('Error saving bookmarks:', e);
  }
}

export async function loadLastRead(): Promise<{ surahNumber: number; ayahNumber: number } | null> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.LAST_READ);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Error loading last read:', e);
  }
  return { surahNumber: 1, ayahNumber: 1 };
}

export async function saveLastRead(surahNumber: number, ayahNumber: number): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.LAST_READ, JSON.stringify({ surahNumber, ayahNumber }));
  } catch (e) {
    console.error('Error saving last read:', e);
  }
}

export async function clearAllUserData(): Promise<void> {
  try {
    await AsyncStorage.clear();
  } catch (e) {
    console.error('Error clearing data:', e);
  }
}
