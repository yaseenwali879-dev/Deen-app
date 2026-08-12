import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { KhatmPlan, Language } from '../types';
import { getTranslation } from '../constants/languages';

interface KhatmPlannerModalProps {
  visible: boolean;
  onClose: () => void;
  khatmPlan: KhatmPlan | null;
  onSavePlan: (plan: KhatmPlan) => void;
  language: Language;
}

export const KhatmPlannerModal: React.FC<KhatmPlannerModalProps> = ({
  visible,
  onClose,
  khatmPlan,
  onSavePlan,
  language,
}) => {
  const [days, setDays] = useState('30');

  const totalPages = 604; // Standard Uthmani Mus\'haf pages
  const targetDaysNum = parseInt(days) || 30;
  const pagesPerDay = Math.ceil(totalPages / targetDaysNum);

  const handleCreate = () => {
    const newPlan: KhatmPlan = {
      id: Date.now().toString(),
      title: `${targetDaysNum}-Day Khatm Plan`,
      targetDays: targetDaysNum,
      startDate: new Date().toISOString().split('T')[0],
      totalPages: 604,
      pagesReadToday: 0,
      pagesPerDay,
      currentSurah: 1,
      currentAyah: 1,
      completed: false,
    };
    onSavePlan(newPlan);
    Alert.alert('MashaAllah!', 'Your Quran Khatm plan has been created.');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <SafeAreaView style={styles.container}>
          <View style={styles.modalBox}>
            <View style={styles.header}>
              <View style={styles.titleRow}>
                <Ionicons name="book-sharp" size={20} color="#D4AF37" />
                <Text style={styles.title}>{getTranslation(language, 'khatmPlanner')}</Text>
              </View>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={22} color="#D4AF37" />
              </TouchableOpacity>
            </View>

            <Text style={styles.subtitle}>
              Set up your goal to finish reading the Holy Quran smoothly.
            </Text>

            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>Target Days to Complete Quran:</Text>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  keyboardType="number-pad"
                  value={days}
                  onChangeText={setDays}
                />
                <Text style={styles.unitText}>Days</Text>
              </View>
            </View>

            <View style={styles.summaryCard}>
              <View style={styles.summaryCol}>
                <Text style={styles.summaryNum}>{pagesPerDay}</Text>
                <Text style={styles.summaryLabel}>{getTranslation(language, 'pagesPerDay')}</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryCol}>
                <Text style={styles.summaryNum}>604</Text>
                <Text style={styles.summaryLabel}>Total Pages</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.createBtn} onPress={handleCreate} activeOpacity={0.8}>
              <Ionicons name="checkmark-circle-sharp" size={18} color="#102A1C" style={{ marginRight: 6 }} />
              <Text style={styles.createBtnText}>{getTranslation(language, 'createKhatm')}</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  container: {
    width: '100%',
  },
  modalBox: {
    backgroundColor: '#10241A',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 8,
  },
  subtitle: {
    color: '#A2C2B5',
    fontSize: 13,
    marginBottom: 20,
  },
  inputBox: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#E0EAE3',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0A1A10',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    paddingVertical: 10,
  },
  unitText: {
    color: '#D4AF37',
    fontWeight: '700',
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  summaryCol: {
    alignItems: 'center',
  },
  summaryNum: {
    color: '#D4AF37',
    fontSize: 24,
    fontWeight: '800',
  },
  summaryLabel: {
    color: '#8EA89C',
    fontSize: 12,
    marginTop: 2,
  },
  summaryDivider: {
    width: 1,
    height: '80%',
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  createBtn: {
    backgroundColor: '#D4AF37',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createBtnText: {
    color: '#102A1C',
    fontSize: 16,
    fontWeight: '800',
  },
});
