import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UserSettings, PrayerTime, KhatmPlan, IslamicChallenge } from '../types';
import { Header } from '../components/Header';
import { NextPrayerCountdown } from '../components/NextPrayerCountdown';
import { PrayerCard } from '../components/PrayerCard';
import { getTranslation } from '../constants/languages';
import { SAMPLE_VERSES } from '../constants/quranData';
import { ADHKAR_LIST } from '../constants/adhkarData';

interface HomeScreenProps {
  settings: UserSettings;
  prayers: PrayerTime[];
  khatmPlan: KhatmPlan | null;
  activeChallenge: IslamicChallenge;
  onTogglePrayerComplete: (id: string) => void;
  onOpenTasbih: () => void;
  onOpenSettings: () => void;
  onOpenProModal: () => void;
  onOpenQibla: () => void;
  onNavigateToQuran: () => void;
  onNavigateToChallenges: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  settings,
  prayers,
  khatmPlan,
  activeChallenge,
  onTogglePrayerComplete,
  onOpenTasbih,
  onOpenSettings,
  onOpenProModal,
  onOpenQibla,
  onNavigateToQuran,
  onNavigateToChallenges,
}) => {
  const language = settings.language;

  // Calculate completed daily prayers
  const nonSunrisePrayers = prayers.filter((p) => p.id !== 'sunrise');
  const completedCount = nonSunrisePrayers.filter((p) => p.completed).length;
  const progressPercent = Math.round((completedCount / 5) * 100);

  // Daily Ayah
  const dailyVerse = SAMPLE_VERSES[1][0]; // Ayah 1 Surah Fatihah
  // Daily Dua
  const dailyDua = ADHKAR_LIST.find((a) => a.id === 'q1') || ADHKAR_LIST[0];

  const handlePlayAdhanPreview = () => {
    Alert.alert('Adhan Audio', 'Playing adhan notification preview audio...');
  };

  return (
    <View style={styles.container}>
      <Header
        settings={settings}
        onOpenSettings={onOpenSettings}
        onOpenProModal={onOpenProModal}
      />

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Next Prayer Live Countdown Widget */}
        <NextPrayerCountdown prayers={prayers} language={language} />

        {/* Quick Quick Access Banner (Tasbih + Qibla) */}
        <View style={styles.quickAccessRow}>
          <TouchableOpacity style={styles.quickCard} onPress={onOpenTasbih} activeOpacity={0.8}>
            <View style={styles.quickIconBox}>
              <Ionicons name="sparkles" size={20} color="#D4AF37" />
            </View>
            <View>
              <Text style={styles.quickTitle}>{getTranslation(language, 'quickTasbih')}</Text>
              <Text style={styles.quickSub}>Interactive Dhikr Counter</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.quickCard} onPress={onOpenQibla} activeOpacity={0.8}>
            <View style={styles.quickIconBox}>
              <Ionicons name="compass-sharp" size={20} color="#D4AF37" />
            </View>
            <View>
              <Text style={styles.quickTitle}>{getTranslation(language, 'qiblaFinder')}</Text>
              <Text style={styles.quickSub}>Direction to Makkah</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Daily Progress Tracker Header */}
        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <Text style={styles.progressTitle}>
              {getTranslation(language, 'salahProgress')} ({completedCount}/5)
            </Text>
            <Text style={styles.progressPercent}>{progressPercent}%</Text>
          </View>
          <View style={styles.progressBarOuter}>
            <View style={[styles.progressBarInner, { width: `${progressPercent}%` }]} />
          </View>

          {khatmPlan && (
            <TouchableOpacity style={styles.khatmRow} onPress={onNavigateToQuran}>
              <Ionicons name="book-sharp" size={16} color="#D4AF37" />
              <Text style={styles.khatmText}>
                Khatm Target: {khatmPlan.pagesReadToday} / {khatmPlan.pagesPerDay} pages today
              </Text>
              <Ionicons name="chevron-forward" size={16} color="#D4AF37" style={{ marginLeft: 'auto' }} />
            </TouchableOpacity>
          )}
        </View>

        {/* Today's Prayers Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{getTranslation(language, 'todayPrayers')}</Text>
        </View>

        {prayers.map((prayer) => (
          <PrayerCard
            key={prayer.id}
            prayer={prayer}
            language={language}
            onToggleComplete={onTogglePrayerComplete}
            onPlayAdhanPreview={handlePlayAdhanPreview}
          />
        ))}

        {/* Verse of the Day Card */}
        <View style={styles.dailyCard}>
          <View style={styles.dailyHeader}>
            <Ionicons name="book" size={18} color="#D4AF37" />
            <Text style={styles.dailyHeaderTitle}>{getTranslation(language, 'dailyAyah')}</Text>
            <TouchableOpacity onPress={onNavigateToQuran}>
              <Text style={styles.readMoreText}>{getTranslation(language, 'viewAll')}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.arabicText}>{dailyVerse.textAr}</Text>
          <Text style={styles.translationText}>
            {language === 'ur' ? dailyVerse.translationUr : dailyVerse.translationEn}
          </Text>
          <Text style={styles.surahRef}>Surah Al-Fatihah, Verse 1</Text>
        </View>

        {/* Daily Dua Card */}
        <View style={styles.dailyCard}>
          <View style={styles.dailyHeader}>
            <Ionicons name="heart" size={18} color="#D4AF37" />
            <Text style={styles.dailyHeaderTitle}>{getTranslation(language, 'dailyDua')}</Text>
          </View>

          <Text style={styles.arabicText}>{dailyDua.titleAr}</Text>
          <Text style={styles.translationText}>
            {language === 'ur' ? dailyDua.meaningUr : dailyDua.meaningEn}
          </Text>
          <Text style={styles.surahRef}>{dailyDua.reference}</Text>
        </View>

        {/* Active Challenge Banner */}
        <TouchableOpacity
          style={styles.challengeBanner}
          onPress={onNavigateToChallenges}
          activeOpacity={0.85}
        >
          <View style={styles.challengeLeft}>
            <View style={styles.challengeBadge}>
              <Ionicons name="trophy-sharp" size={20} color="#102A1C" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.challengeLabel}>
                {getTranslation(language, 'activeChallenge')}
              </Text>
              <Text style={styles.challengeTitle}>{activeChallenge.titleEn}</Text>
              <Text style={styles.challengeSub}>
                Day {activeChallenge.currentDay} of {activeChallenge.durationDays}
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#D4AF37" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1A10',
  },
  scroll: {
    flex: 1,
  },
  quickAccessRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 12,
  },
  quickCard: {
    flex: 1,
    backgroundColor: '#10241A',
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  quickIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  quickTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  quickSub: {
    color: '#8EA89C',
    fontSize: 10,
    marginTop: 2,
  },
  progressCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressTitle: {
    color: '#E0EAE3',
    fontSize: 14,
    fontWeight: '700',
  },
  progressPercent: {
    color: '#D4AF37',
    fontSize: 15,
    fontWeight: '800',
  },
  progressBarOuter: {
    height: 8,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarInner: {
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 4,
  },
  khatmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.1)',
  },
  khatmText: {
    color: '#A2C2B5',
    fontSize: 12,
    marginLeft: 8,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '800',
  },
  dailyCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  dailyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dailyHeaderTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 8,
    flex: 1,
  },
  readMoreText: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '700',
  },
  arabicText: {
    fontSize: 22,
    color: '#D4AF37',
    textAlign: 'center',
    lineHeight: 34,
    marginVertical: 8,
  },
  translationText: {
    color: '#E0EAE3',
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  surahRef: {
    color: '#8EA89C',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
  challengeBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#153323',
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  challengeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  challengeBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  challengeLabel: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '800',
  },
  challengeTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  challengeSub: {
    color: '#A2C2B5',
    fontSize: 11,
    marginTop: 2,
  },
});
