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
import * as Haptics from 'expo-haptics';
import { UserSettings, DhikrItem } from '../types';
import { ADHKAR_LIST } from '../constants/adhkarData';
import { getTranslation } from '../constants/languages';

interface AdhkarScreenProps {
  settings: UserSettings;
  onOpenTasbih: () => void;
}

export const AdhkarScreen: React.FC<AdhkarScreenProps> = ({ settings, onOpenTasbih }) => {
  const language = settings.language;
  const [activeCategory, setActiveTab] = useState<
    'morning' | 'evening' | 'post_salah' | 'quranic_dua' | 'general'
  >('morning');

  const [dhikrState, setDhikrState] = useState<Record<string, number>>({});

  const filteredAdhkar = ADHKAR_LIST.filter((item) => item.category === activeCategory);

  const handleIncrement = (id: string, target: number) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {}

    const curr = dhikrState[id] || 0;
    const nextVal = curr + 1;
    setDhikrState({ ...dhikrState, [id]: nextVal });

    if (nextVal === target) {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (e) {}
      Alert.alert('MashaAllah!', `${getTranslation(language, 'targetReached')} (${target})`);
    }
  };

  const handleReset = (id: string) => {
    setDhikrState({ ...dhikrState, [id]: 0 });
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>{getTranslation(language, 'tabAdhkar')}</Text>
        <TouchableOpacity style={styles.tasbihLaunchBtn} onPress={onOpenTasbih} activeOpacity={0.8}>
          <Ionicons name="sparkles" size={16} color="#102A1C" style={{ marginRight: 4 }} />
          <Text style={styles.tasbihLaunchText}>{getTranslation(language, 'quickTasbih')}</Text>
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {[
          { key: 'morning', label: getTranslation(language, 'morningAdhkar') },
          { key: 'evening', label: getTranslation(language, 'eveningAdhkar') },
          { key: 'post_salah', label: getTranslation(language, 'postSalah') },
          { key: 'quranic_dua', label: getTranslation(language, 'quranicDuas') },
          { key: 'general', label: getTranslation(language, 'generalDhikr') },
        ].map((cat) => {
          const isSel = activeCategory === cat.key;
          return (
            <TouchableOpacity
              key={cat.key}
              style={[styles.categoryChip, isSel && styles.categoryChipActive]}
              onPress={() => setActiveTab(cat.key as any)}
            >
              <Text style={[styles.categoryText, isSel && styles.categoryTextActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
        {filteredAdhkar.map((item) => {
          const count = dhikrState[item.id] || 0;
          const isCompleted = count >= item.targetCount;

          return (
            <View key={item.id} style={[styles.adhkarCard, isCompleted && styles.adhkarCardDone]}>
              <View style={styles.adhkarTopRow}>
                <Text style={styles.adhkarTitleAr}>{item.titleAr}</Text>
                <TouchableOpacity onPress={() => handleReset(item.id)}>
                  <Ionicons name="refresh-sharp" size={18} color="#5C7A6D" />
                </TouchableOpacity>
              </View>

              <Text style={styles.transliteration}>{item.transliteration}</Text>

              <Text style={styles.meaning}>
                {language === 'ur' ? item.meaningUr : item.meaningEn}
              </Text>

              {item.reference && <Text style={styles.referenceText}>{item.reference}</Text>}

              <TouchableOpacity
                style={[styles.counterBtn, isCompleted && styles.counterBtnDone]}
                onPress={() => handleIncrement(item.id, item.targetCount)}
                activeOpacity={0.85}
              >
                <Text style={styles.countNumber}>
                  {count} / {item.targetCount}
                </Text>
                <Text style={styles.tapText}>
                  {isCompleted ? 'COMPLETED' : getTranslation(language, 'tapToCount')}
                </Text>
              </TouchableOpacity>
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
  tasbihLaunchBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tasbihLaunchText: {
    color: '#102A1C',
    fontWeight: '800',
    fontSize: 12,
  },
  categoryScroll: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 52,
  },
  categoryChip: {
    backgroundColor: '#10241A',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  categoryChipActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  categoryText: {
    color: '#8EA89C',
    fontSize: 12,
    fontWeight: '700',
  },
  categoryTextActive: {
    color: '#102A1C',
    fontWeight: '800',
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  adhkarCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  adhkarCardDone: {
    backgroundColor: '#0E2218',
    borderColor: '#50C878',
  },
  adhkarTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  adhkarTitleAr: {
    color: '#D4AF37',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'right',
    flex: 1,
    marginRight: 12,
  },
  transliteration: {
    color: '#A2C2B5',
    fontSize: 13,
    fontStyle: 'italic',
    marginBottom: 6,
  },
  meaning: {
    color: '#E0EAE3',
    fontSize: 13,
    lineHeight: 18,
  },
  referenceText: {
    color: '#7FA899',
    fontSize: 10,
    marginTop: 6,
  },
  counterBtn: {
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  counterBtnDone: {
    backgroundColor: 'rgba(80, 200, 120, 0.15)',
    borderColor: '#50C878',
  },
  countNumber: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  tapText: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
});
