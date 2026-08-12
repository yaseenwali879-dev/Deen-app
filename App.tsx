import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { useFonts } from 'expo-font';
import Ionicons from '@expo/vector-icons/Ionicons';

import { UserSettings, PrayerTime, KhatmPlan, Bookmark, JournalEntry, IslamicChallenge } from './src/types';
import {
  loadUserSettings,
  saveUserSettings,
  loadDailyPrayerRecord,
  saveDailyPrayerRecord,
  loadKhatmPlan,
  saveKhatmPlan,
  loadBookmarks,
  saveBookmarks,
  loadLastRead,
  saveLastRead,
  loadJournalEntries,
  saveJournalEntry,
  clearAllUserData,
  DEFAULT_SETTINGS,
} from './src/lib/storage';
import { computePrayerTimes, formatPrayerTime } from './src/lib/prayerTimes';
import { INITIAL_CHALLENGES } from './src/constants/challengesData';
import { getTranslation } from './src/constants/languages';

import { Header } from './src/components/Header';
import { DigitalTasbihModal } from './src/components/DigitalTasbihModal';
import { QiblaCompassView } from './src/components/QiblaCompassView';
import { KhatmPlannerModal } from './src/components/KhatmPlannerModal';
import { ReflectionModal } from './src/components/ReflectionModal';
import { PaywallModal } from './src/components/PaywallModal';
import { AdminVerificationModal } from './src/components/AdminVerificationModal';

import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { SalahTrackerScreen } from './src/screens/SalahTrackerScreen';
import { QuranScreen } from './src/screens/QuranScreen';
import { AdhkarScreen } from './src/screens/AdhkarScreen';
import { ChallengesScreen } from './src/screens/ChallengesScreen';
import { HabitsAndJournalScreen } from './src/screens/HabitsAndJournalScreen';
import { IslamicLearningScreen } from './src/screens/IslamicLearningScreen';
import { ProfileSettingsScreen } from './src/screens/ProfileSettingsScreen';

export default function App() {
  const [fontsLoaded] = useFonts({
    ...Ionicons.font,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [prayers, setPrayers] = useState<PrayerTime[]>([]);
  const [khatmPlan, setKhatmPlanState] = useState<KhatmPlan | null>(null);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [lastRead, setLastReadState] = useState<{ surahNumber: number; ayahNumber: number } | null>({
    surahNumber: 1,
    ayahNumber: 1,
  });
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [activeChallenge, setActiveChallenge] = useState<IslamicChallenge>(INITIAL_CHALLENGES[0]);

  // Navigation State
  const [currentTab, setCurrentTab] = useState<'home' | 'quran' | 'adhkar' | 'challenges' | 'habits' | 'learning' | 'profile' | 'salah'>('home');

  // Modals Visibility
  const [showTasbihModal, setShowTasbihModal] = useState(false);
  const [showQiblaModal, setShowQiblaModal] = useState(false);
  const [showKhatmModal, setShowKhatmModal] = useState(false);
  const [showReflectionModal, setShowReflectionModal] = useState(false);
  const [showPaywallModal, setShowPaywallModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);

  // Initialize App Data
  useEffect(() => {
    async function initData() {
      try {
        const loadedSet = await loadUserSettings();
        setSettings(loadedSet);

        const loadedKhatm = await loadKhatmPlan();
        setKhatmPlanState(loadedKhatm);

        const loadedBm = await loadBookmarks();
        setBookmarks(loadedBm);

        const loadedLr = await loadLastRead();
        setLastReadState(loadedLr);

        const loadedJe = await loadJournalEntries();
        setJournalEntries(loadedJe);

        // Compute Prayer Times
        calculateTodayPrayers(loadedSet);
      } catch (e) {
        console.error('Initialization error:', e);
      } finally {
        setIsLoading(false);
      }
    }

    initData();
  }, []);

  const calculateTodayPrayers = async (userSet: UserSettings) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const record = await loadDailyPrayerRecord(todayStr);

    const calculated = computePrayerTimes(
      userSet.location,
      new Date(),
      userSet.calculationMethod,
      userSet.asrJuristic
    );

    const now = new Date();

    const prayerList: PrayerTime[] = [
      {
        id: 'fajr',
        nameEn: 'Fajr',
        nameAr: 'الفجر',
        nameUr: 'فجر',
        timeString: formatPrayerTime(calculated.fajr),
        date: todayStr,
        isPassed: now > calculated.fajr,
        isCurrent: false,
        isNext: false,
        completed: record.fajr,
      },
      {
        id: 'sunrise',
        nameEn: 'Sunrise',
        nameAr: 'الشروق',
        nameUr: 'طلوعِ آفتاب',
        timeString: formatPrayerTime(calculated.sunrise),
        date: todayStr,
        isPassed: now > calculated.sunrise,
        isCurrent: false,
        isNext: false,
        completed: false,
      },
      {
        id: 'dhuhr',
        nameEn: 'Dhuhr',
        nameAr: 'الظهر',
        nameUr: 'ظہر',
        timeString: formatPrayerTime(calculated.dhuhr),
        date: todayStr,
        isPassed: now > calculated.dhuhr,
        isCurrent: false,
        isNext: false,
        completed: record.dhuhr,
      },
      {
        id: 'asr',
        nameEn: 'Asr',
        nameAr: 'العصر',
        nameUr: 'عصر',
        timeString: formatPrayerTime(calculated.asr),
        date: todayStr,
        isPassed: now > calculated.asr,
        isCurrent: false,
        isNext: false,
        completed: record.asr,
      },
      {
        id: 'maghrib',
        nameEn: 'Maghrib',
        nameAr: 'المغرب',
        nameUr: 'مغرب',
        timeString: formatPrayerTime(calculated.maghrib),
        date: todayStr,
        isPassed: now > calculated.maghrib,
        isCurrent: false,
        isNext: false,
        completed: record.maghrib,
      },
      {
        id: 'isha',
        nameEn: 'Isha',
        nameAr: 'العشاء',
        nameUr: 'عشاء',
        timeString: formatPrayerTime(calculated.isha),
        date: todayStr,
        isPassed: now > calculated.isha,
        isCurrent: false,
        isNext: false,
        completed: record.isha,
      },
    ];

    // Determine current & next prayer
    let nextFound = false;
    for (let i = 0; i < prayerList.length; i++) {
      if (!prayerList[i].isPassed && !nextFound) {
        prayerList[i].isNext = true;
        if (i > 0) prayerList[i - 1].isCurrent = true;
        nextFound = true;
      }
    }
    if (!nextFound) {
      prayerList[prayerList.length - 1].isCurrent = true;
      prayerList[0].isNext = true; // Fajr next day
    }

    setPrayers(prayerList);
  };

  const handleTogglePrayerComplete = async (id: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const record = await loadDailyPrayerRecord(todayStr);

    const updatedPrayers = prayers.map((p) => {
      if (p.id === id) {
        const nextState = !p.completed;
        if (id in record) {
          (record as any)[id] = nextState;
        }
        return { ...p, completed: nextState };
      }
      return p;
    });

    setPrayers(updatedPrayers);
    await saveDailyPrayerRecord(record);
  };

  const handleUpdateSettings = async (newSet: UserSettings) => {
    setSettings(newSet);
    await saveUserSettings(newSet);
    calculateTodayPrayers(newSet);
  };

  const handleOnboardingComplete = async (newSet: UserSettings) => {
    setSettings(newSet);
    await saveUserSettings(newSet);
    calculateTodayPrayers(newSet);
  };

  const handleSaveKhatmPlan = async (plan: KhatmPlan) => {
    setKhatmPlanState(plan);
    await saveKhatmPlan(plan);
  };

  const handleUpdateBookmarks = async (newBms: Bookmark[]) => {
    setBookmarks(newBms);
    await saveBookmarks(newBms);
  };

  const handleUpdateLastRead = async (surahNumber: number, ayahNumber: number) => {
    const newLr = { surahNumber, ayahNumber };
    setLastReadState(newLr);
    await saveLastRead(surahNumber, ayahNumber);
  };

  const handleSaveJournalEntry = async (entry: JournalEntry) => {
    const updated = await saveJournalEntry(entry);
    setJournalEntries(updated);
  };

  const handleClearAllData = async () => {
    await clearAllUserData();
    const freshSet = { ...DEFAULT_SETTINGS, hasOnboarded: false };
    setSettings(freshSet);
    setCurrentTab('home');
  };

  if (!fontsLoaded || isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#D4AF37" />
        <Text style={styles.loadingText}>Bismillah...</Text>
      </View>
    );
  }

  if (!settings.hasOnboarded) {
    return (
      <OnboardingScreen settings={settings} onComplete={handleOnboardingComplete} />
    );
  }

  return (
    <SafeAreaView style={styles.appContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#0A1A10" />

      {/* Main Tab Screen Area */}
      <View style={styles.tabContent}>
        {currentTab === 'home' && (
          <HomeScreen
            settings={settings}
            prayers={prayers}
            khatmPlan={khatmPlan}
            activeChallenge={activeChallenge}
            onTogglePrayerComplete={handleTogglePrayerComplete}
            onOpenTasbih={() => setShowTasbihModal(true)}
            onOpenSettings={() => setCurrentTab('profile')}
            onOpenProModal={() => setShowPaywallModal(true)}
            onOpenQibla={() => setShowQiblaModal(true)}
            onNavigateToQuran={() => setCurrentTab('quran')}
            onNavigateToChallenges={() => setCurrentTab('challenges')}
          />
        )}

        {currentTab === 'quran' && (
          <QuranScreen
            settings={settings}
            bookmarks={bookmarks}
            khatmPlan={khatmPlan}
            lastRead={lastRead}
            onUpdateBookmarks={handleUpdateBookmarks}
            onUpdateLastRead={handleUpdateLastRead}
            onOpenKhatmPlanner={() => setShowKhatmModal(true)}
          />
        )}

        {currentTab === 'adhkar' && (
          <AdhkarScreen
            settings={settings}
            onOpenTasbih={() => setShowTasbihModal(true)}
          />
        )}

        {currentTab === 'challenges' && (
          <ChallengesScreen settings={settings} />
        )}

        {currentTab === 'habits' && (
          <HabitsAndJournalScreen
            settings={settings}
            journalEntries={journalEntries}
            onOpenReflectionModal={() => setShowReflectionModal(true)}
          />
        )}

        {currentTab === 'learning' && (
          <IslamicLearningScreen settings={settings} />
        )}

        {currentTab === 'salah' && (
          <SalahTrackerScreen
            settings={settings}
            prayers={prayers}
            onUpdateSettings={handleUpdateSettings}
            onTogglePrayerComplete={handleTogglePrayerComplete}
          />
        )}

        {currentTab === 'profile' && (
          <ProfileSettingsScreen
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onOpenAdminPanel={() => setShowAdminModal(true)}
            onOpenProModal={() => setShowPaywallModal(true)}
            onClearData={handleClearAllData}
          />
        )}
      </View>

      {/* Primary Bottom Navigation Tab Bar */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setCurrentTab('home')}
          activeOpacity={0.7}
        >
          <Ionicons
            name={currentTab === 'home' ? 'home-sharp' : 'home-outline'}
            size={22}
            color={currentTab === 'home' ? '#D4AF37' : '#7FA899'}
          />
          <Text style={[styles.tabLabel, currentTab === 'home' && styles.tabLabelActive]}>
            {getTranslation(settings.language, 'tabHome')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setCurrentTab('quran')}
          activeOpacity={0.7}
        >
          <Ionicons
            name={currentTab === 'quran' ? 'book-sharp' : 'book-outline'}
            size={22}
            color={currentTab === 'quran' ? '#D4AF37' : '#7FA899'}
          />
          <Text style={[styles.tabLabel, currentTab === 'quran' && styles.tabLabelActive]}>
            {getTranslation(settings.language, 'tabQuran')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setCurrentTab('salah')}
          activeOpacity={0.7}
        >
          <Ionicons
            name={currentTab === 'salah' ? 'time-sharp' : 'time-outline'}
            size={22}
            color={currentTab === 'salah' ? '#D4AF37' : '#7FA899'}
          />
          <Text style={[styles.tabLabel, currentTab === 'salah' && styles.tabLabelActive]}>
            Salah
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setCurrentTab('adhkar')}
          activeOpacity={0.7}
        >
          <Ionicons
            name={currentTab === 'adhkar' ? 'sparkles-sharp' : 'sparkles-outline'}
            size={22}
            color={currentTab === 'adhkar' ? '#D4AF37' : '#7FA899'}
          />
          <Text style={[styles.tabLabel, currentTab === 'adhkar' && styles.tabLabelActive]}>
            {getTranslation(settings.language, 'tabAdhkar')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setCurrentTab('habits')}
          activeOpacity={0.7}
        >
          <Ionicons
            name={currentTab === 'habits' ? 'heart-sharp' : 'heart-outline'}
            size={22}
            color={currentTab === 'habits' ? '#D4AF37' : '#7FA899'}
          />
          <Text style={[styles.tabLabel, currentTab === 'habits' && styles.tabLabelActive]}>
            Habits
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setCurrentTab('profile')}
          activeOpacity={0.7}
        >
          <Ionicons
            name={currentTab === 'profile' ? 'person-sharp' : 'person-outline'}
            size={22}
            color={currentTab === 'profile' ? '#D4AF37' : '#7FA899'}
          />
          <Text style={[styles.tabLabel, currentTab === 'profile' && styles.tabLabelActive]}>
            {getTranslation(settings.language, 'tabProfile')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Modals & Overlays */}
      <DigitalTasbihModal
        visible={showTasbihModal}
        onClose={() => setShowTasbihModal(false)}
        language={settings.language}
      />

      {showQiblaModal && (
        <Modal visible={true} animationType="slide" transparent={false}>
          <SafeAreaView style={{ flex: 1, backgroundColor: '#0A1A10' }}>
            <View style={{ padding: 16, alignItems: 'flex-end' }}>
              <TouchableOpacity onPress={() => setShowQiblaModal(false)}>
                <Ionicons name="close" size={28} color="#D4AF37" />
              </TouchableOpacity>
            </View>
            <QiblaCompassView location={settings.location} language={settings.language} />
          </SafeAreaView>
        </Modal>
      )}

      <KhatmPlannerModal
        visible={showKhatmModal}
        onClose={() => setShowKhatmModal(false)}
        khatmPlan={khatmPlan}
        onSavePlan={handleSaveKhatmPlan}
        language={settings.language}
      />

      <ReflectionModal
        visible={showReflectionModal}
        onClose={() => setShowReflectionModal(false)}
        onSave={handleSaveJournalEntry}
        language={settings.language}
      />

      <PaywallModal
        visible={showPaywallModal}
        onClose={() => setShowPaywallModal(false)}
        onSubscribeSuccess={() => {
          handleUpdateSettings({ ...settings, isPremium: true });
        }}
        language={settings.language}
      />

      <AdminVerificationModal
        visible={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        language={settings.language}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0A1A10',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
  },
  appContainer: {
    flex: 1,
    backgroundColor: '#0A1A10',
  },
  tabContent: {
    flex: 1,
  },
  bottomTabBar: {
    flexDirection: 'row',
    backgroundColor: '#07140B',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.15)',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabLabel: {
    color: '#7FA899',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  tabLabelActive: {
    color: '#D4AF37',
    fontWeight: '800',
  },
});
