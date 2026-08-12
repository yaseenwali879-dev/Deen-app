import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UserSettings, IslamicHabit, JournalEntry } from '../types';
import { INITIAL_HABITS } from '../constants/challengesData';
import { getTranslation } from '../constants/languages';

interface HabitsAndJournalScreenProps {
  settings: UserSettings;
  journalEntries: JournalEntry[];
  onOpenReflectionModal: () => void;
}

export const HabitsAndJournalScreen: React.FC<HabitsAndJournalScreenProps> = ({
  settings,
  journalEntries,
  onOpenReflectionModal,
}) => {
  const language = settings.language;
  const [habits, setHabits] = useState<IslamicHabit[]>(INITIAL_HABITS);

  const handleToggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id === id) {
          const nextState = !h.completedToday;
          return {
            ...h,
            completedToday: nextState,
            streakDays: nextState ? h.streakDays + 1 : Math.max(0, h.streakDays - 1),
          };
        }
        return h;
      })
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>{getTranslation(language, 'tabHabits')}</Text>
        <TouchableOpacity style={styles.newReflectionBtn} onPress={onOpenReflectionModal} activeOpacity={0.8}>
          <Ionicons name="create-sharp" size={16} color="#102A1C" style={{ marginRight: 4 }} />
          <Text style={styles.newReflectionBtnText}>Write Note</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Daily Habits Section */}
        <Text style={styles.sectionTitle}>{getTranslation(language, 'habitsHeader')}</Text>

        {habits.map((habit) => (
          <TouchableOpacity
            key={habit.id}
            style={[styles.habitCard, habit.completedToday && styles.habitCardDone]}
            onPress={() => handleToggleHabit(habit.id)}
            activeOpacity={0.8}
          >
            <View style={styles.habitIconBox}>
              <Ionicons
                name={habit.icon as any}
                size={22}
                color={habit.completedToday ? '#50C878' : '#D4AF37'}
              />
            </View>

            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.habitTitle}>
                {language === 'ar' ? habit.titleAr : language === 'ur' ? habit.titleUr : habit.titleEn}
              </Text>
              <Text style={styles.habitDesc}>{habit.descriptionEn}</Text>
              <Text style={styles.streakText}>🔥 {habit.streakDays} Day Streak</Text>
            </View>

            <Ionicons
              name={habit.completedToday ? 'checkmark-circle-sharp' : 'ellipse-outline'}
              size={28}
              color={habit.completedToday ? '#50C878' : '#5C7A6D'}
            />
          </TouchableOpacity>
        ))}

        {/* Private Journal Entries Section */}
        <View style={styles.journalHeaderRow}>
          <Text style={styles.sectionTitle}>{getTranslation(language, 'journalHeader')}</Text>
          <View style={styles.lockBadge}>
            <Ionicons name="lock-closed-sharp" size={12} color="#D4AF37" />
            <Text style={styles.lockText}>Encrypted</Text>
          </View>
        </View>

        {journalEntries.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="journal-sharp" size={36} color="#5C7A6D" />
            <Text style={styles.emptyText}>No private reflections recorded yet.</Text>
            <TouchableOpacity style={styles.addFirstBtn} onPress={onOpenReflectionModal}>
              <Text style={styles.addFirstBtnText}>Write Today's Reflection</Text>
            </TouchableOpacity>
          </View>
        ) : (
          journalEntries.map((entry) => (
            <View key={entry.id} style={styles.entryCard}>
              <View style={styles.entryHeader}>
                <Text style={styles.entryDate}>{entry.date} • {entry.timestamp}</Text>
                <View style={styles.moodChip}>
                  <Text style={styles.moodText}>{entry.mood.toUpperCase()}</Text>
                </View>
              </View>

              {entry.reflectionText ? (
                <Text style={styles.entryBody}>"{entry.reflectionText}"</Text>
              ) : null}

              {entry.gratitudeList.length > 0 && (
                <View style={styles.listSection}>
                  <Text style={styles.listLabel}>Grateful for:</Text>
                  {entry.gratitudeList.map((g, idx) => (
                    <Text key={idx} style={styles.listItem}>• {g}</Text>
                  ))}
                </View>
              )}

              {entry.duasList.length > 0 && (
                <View style={styles.listSection}>
                  <Text style={styles.listLabel}>Duas:</Text>
                  {entry.duasList.map((d, idx) => (
                    <Text key={idx} style={styles.listItem}>• {d}</Text>
                  ))}
                </View>
              )}
            </View>
          ))
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  newReflectionBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  newReflectionBtnText: {
    color: '#102A1C',
    fontWeight: '800',
    fontSize: 12,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  sectionTitle: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  habitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  habitCardDone: {
    backgroundColor: '#0E2218',
    borderColor: '#50C878',
  },
  habitIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  habitTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  habitDesc: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 2,
  },
  streakText: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
  },
  journalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  lockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  lockText: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 4,
  },
  emptyCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  emptyText: {
    color: '#8EA89C',
    fontSize: 13,
    marginTop: 8,
  },
  addFirstBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 14,
  },
  addFirstBtnText: {
    color: '#102A1C',
    fontWeight: '800',
    fontSize: 13,
  },
  entryCard: {
    backgroundColor: '#10241A',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  entryDate: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '700',
  },
  moodChip: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  moodText: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '800',
  },
  entryBody: {
    color: '#E0EAE3',
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  listSection: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.1)',
  },
  listLabel: {
    color: '#A2C2B5',
    fontSize: 11,
    fontWeight: '700',
  },
  listItem: {
    color: '#D1E0D8',
    fontSize: 12,
    marginTop: 2,
  },
});
