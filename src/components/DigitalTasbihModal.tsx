import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { Language } from '../types';
import { getTranslation } from '../constants/languages';

interface DigitalTasbihModalProps {
  visible: boolean;
  onClose: () => void;
  language: Language;
}

const PRESETS = [
  { ar: 'سُبْحَانَ ٱللَّهِ', en: 'SubhanAllah', ur: 'سبحان اللہ', target: 33 },
  { ar: 'ٱلْحَمْدُ لِلَّهِ', en: 'Alhamdulillah', ur: 'الحمد للہ', target: 33 },
  { ar: 'ٱللَّهُ أَكْبَرُ', en: 'Allahu Akbar', ur: 'اللہ اکبر', target: 34 },
  { ar: 'أَسْتَغْفِرُ ٱللَّهَ', en: 'Astaghfirullah', ur: 'استغفر اللہ', target: 100 },
  { ar: 'لَا إِلَٰهَ إِلَّا ٱللَّهُ', en: 'La ilaha illallah', ur: 'لا الہ الا اللہ', target: 100 },
];

export const DigitalTasbihModal: React.FC<DigitalTasbihModalProps> = ({
  visible,
  onClose,
  language,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [count, setCount] = useState(0);
  const currentPreset = PRESETS[selectedIdx];

  const handleTap = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {
      // Fallback
    }

    const nextCount = count + 1;
    setCount(nextCount);

    if (nextCount === currentPreset.target) {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (e) {}
      Alert.alert(
        'MashaAllah!',
        `${getTranslation(language, 'targetReached')} (${currentPreset.target})`,
        [{ text: 'Continue / Reset', onPress: () => setCount(0) }]
      );
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const getPresetTitle = (preset: typeof PRESETS[0]) => {
    if (language === 'ar') return preset.ar;
    if (language === 'ur') return preset.ur;
    return preset.en;
  };

  const progressPercent = Math.min(100, Math.round((count / currentPreset.target) * 100));

  return (
    <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{getTranslation(language, 'quickTasbih')}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color="#D4AF37" />
          </TouchableOpacity>
        </View>

        {/* Preset Selector */}
        <View style={styles.presetRow}>
          {PRESETS.map((p, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.presetChip, idx === selectedIdx && styles.presetChipActive]}
              onPress={() => {
                setSelectedIdx(idx);
                setCount(0);
              }}
            >
              <Text
                style={[styles.presetChipText, idx === selectedIdx && styles.presetChipTextActive]}
              >
                {getPresetTitle(p)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Counter Display Area */}
        <TouchableOpacity style={styles.tapArea} onPress={handleTap} activeOpacity={0.92}>
          <Text style={styles.dhikrAr}>{currentPreset.ar}</Text>
          <Text style={styles.dhikrEn}>{currentPreset.en}</Text>

          <View style={styles.circleOuter}>
            <View style={styles.circleInner}>
              <Text style={styles.countText}>{count}</Text>
              <Text style={styles.targetSubText}>/ {currentPreset.target}</Text>
            </View>
          </View>

          <Text style={styles.progressText}>{progressPercent}% COMPLETED</Text>
          <Text style={styles.tapInstruction}>{getTranslation(language, 'tapToCount')}</Text>
        </TouchableOpacity>

        {/* Footer controls */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
            <Ionicons name="refresh-sharp" size={18} color="#D4AF37" style={{ marginRight: 6 }} />
            <Text style={styles.resetBtnText}>{getTranslation(language, 'reset')}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A1A10',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.15)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#D4AF37',
  },
  closeBtn: {
    padding: 6,
  },
  presetRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: 'center',
    gap: 8,
  },
  presetChip: {
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  presetChipActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  presetChipText: {
    color: '#B0C9BD',
    fontSize: 13,
    fontWeight: '600',
  },
  presetChipTextActive: {
    color: '#0A1A10',
    fontWeight: '800',
  },
  tapArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  dhikrAr: {
    fontSize: 32,
    fontWeight: '800',
    color: '#D4AF37',
    textAlign: 'center',
    marginBottom: 6,
  },
  dhikrEn: {
    fontSize: 16,
    color: '#A2C2B5',
    marginBottom: 30,
  },
  circleOuter: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 8,
    borderColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#122D20',
    shadowColor: '#D4AF37',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  circleInner: {
    alignItems: 'center',
  },
  countText: {
    fontSize: 64,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  targetSubText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#D4AF37',
    marginTop: -8,
  },
  progressText: {
    color: '#D4AF37',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
    marginTop: 24,
  },
  tapInstruction: {
    color: '#7FA899',
    fontSize: 13,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  resetBtnText: {
    color: '#D4AF37',
    fontWeight: '700',
    fontSize: 14,
  },
});
