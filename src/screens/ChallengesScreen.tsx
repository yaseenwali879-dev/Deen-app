import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UserSettings, IslamicChallenge } from '../types';
import { INITIAL_CHALLENGES } from '../constants/challengesData';
import { getTranslation } from '../constants/languages';

interface ChallengesScreenProps {
  settings: UserSettings;
}

export const ChallengesScreen: React.FC<ChallengesScreenProps> = ({ settings }) => {
  const language = settings.language;
  const [challenges, setChallenges] = useState<IslamicChallenge[]>(INITIAL_CHALLENGES);

  const handleIncrementDay = (id: string) => {
    setChallenges((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const nextDay = c.currentDay + 1;
          const isDone = nextDay >= c.durationDays;
          if (isDone) {
            Alert.alert(
              'Challenge Completed! 🎉',
              `MashaAllah! You completed "${c.titleEn}" and earned +${c.rewardXP} XP Badges!`
            );
          }
          return {
            ...c,
            currentDay: Math.min(c.durationDays, nextDay),
            completed: isDone,
          };
        }
        return c;
      })
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>{getTranslation(language, 'challengesHeader')}</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Total XP / Badges Overview Header */}
        <View style={styles.overviewCard}>
          <View style={styles.overviewCol}>
            <Ionicons name="trophy-sharp" size={24} color="#D4AF37" />
            <Text style={styles.overviewValue}>1,200 XP</Text>
            <Text style={styles.overviewLabel}>Spiritual Points</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.overviewCol}>
            <Ionicons name="ribbon-sharp" size={24} color="#50C878" />
            <Text style={styles.overviewValue}>4 Badges</Text>
            <Text style={styles.overviewLabel}>{getTranslation(language, 'earnedBadges')}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Active Spiritual Challenges</Text>

        {challenges.map((c) => {
          const progressPercent = Math.round((c.currentDay / c.durationDays) * 100);

          return (
            <View key={c.id} style={[styles.challengeCard, c.completed && styles.cardCompleted]}>
              <View style={styles.cardHeader}>
                <View style={styles.iconCircle}>
                  <Ionicons name={c.badgeIcon as any} size={20} color="#D4AF37" />
                </View>

                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.cTitle}>
                    {language === 'ar' ? c.titleAr : language === 'ur' ? c.titleUr : c.titleEn}
                  </Text>
                  <Text style={styles.cDesc}>{c.descriptionEn}</Text>
                </View>
              </View>

              <View style={styles.progressSection}>
                <View style={styles.progressTextRow}>
                  <Text style={styles.progressLabel}>
                    Day {c.currentDay} of {c.durationDays}
                  </Text>
                  <Text style={styles.xpText}>+{c.rewardXP} XP</Text>
                </View>

                <View style={styles.barOuter}>
                  <View style={[styles.barInner, { width: `${progressPercent}%` }]} />
                </View>
              </View>

              {!c.completed ? (
                <TouchableOpacity
                  style={styles.logDayBtn}
                  onPress={() => handleIncrementDay(c.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="checkmark-circle-sharp" size={16} color="#102A1C" style={{ marginRight: 6 }} />
                  <Text style={styles.logDayBtnText}>Log Today's Target</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.doneBadge}>
                  <Ionicons name="checkmark-sharp" size={16} color="#50C878" style={{ marginRight: 4 }} />
                  <Text style={styles.doneBadgeText}>CHALLENGE COMPLETED</Text>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1A10',
  },
  topBar: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.15)',
  },
  topBarTitle: {
    color: '#D4AF37',
    fontSize: 20,
    fontWeight: '800',
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  overviewCard: {
    flexDirection: 'row',
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    justifyContent: 'space-around',
  },
  overviewCol: {
    alignItems: 'center',
  },
  overviewValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 6,
  },
  overviewLabel: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: '80%',
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  sectionTitle: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  challengeCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  cardCompleted: {
    backgroundColor: '#0E2218',
    borderColor: '#50C878',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  cDesc: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 2,
  },
  progressSection: {
    marginBottom: 12,
  },
  progressTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    color: '#A2C2B5',
    fontSize: 12,
  },
  xpText: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '800',
  },
  barOuter: {
    height: 8,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barInner: {
    height: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 4,
  },
  logDayBtn: {
    backgroundColor: '#D4AF37',
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logDayBtnText: {
    color: '#102A1C',
    fontSize: 13,
    fontWeight: '800',
  },
  doneBadge: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: 'rgba(80, 200, 120, 0.15)',
    borderRadius: 10,
  },
  doneBadgeText: {
    color: '#50C878',
    fontSize: 11,
    fontWeight: '800',
  },
});
