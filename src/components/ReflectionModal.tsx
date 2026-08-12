import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { JournalEntry, Language } from '../types';
import { getTranslation } from '../constants/languages';

interface ReflectionModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (entry: JournalEntry) => void;
  language: Language;
}

export const ReflectionModal: React.FC<ReflectionModalProps> = ({
  visible,
  onClose,
  onSave,
  language,
}) => {
  const [reflectionText, setReflectionText] = useState('');
  const [gratitudeItem, setGratitudeItem] = useState('');
  const [gratitudeList, setGratitudeList] = useState<string[]>([]);
  const [duaItem, setDuaItem] = useState('');
  const [duasList, setDuasList] = useState<string[]>([]);
  const [mood, setMood] = useState<'peaceful' | 'seeking' | 'grateful' | 'repentant' | 'hopeful'>('peaceful');

  const handleAddGratitude = () => {
    if (gratitudeItem.trim()) {
      setGratitudeList([...gratitudeList, gratitudeItem.trim()]);
      setGratitudeItem('');
    }
  };

  const handleAddDua = () => {
    if (duaItem.trim()) {
      setDuasList([...duasList, duaItem.trim()]);
      setDuaItem('');
    }
  };

  const handleSave = () => {
    if (!reflectionText.trim() && gratitudeList.length === 0 && duasList.length === 0) {
      Alert.alert('Empty Reflection', 'Please write a brief note or add what you are grateful for.');
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: todayStr,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reflectionText,
      gratitudeList,
      duasList,
      mood,
    };

    onSave(newEntry);
    Alert.alert('Saved', 'Your private spiritual reflection has been saved securely.');
    setReflectionText('');
    setGratitudeList([]);
    setDuasList([]);
    onClose();
  };

  const moodOptions: { key: 'peaceful' | 'seeking' | 'grateful' | 'repentant' | 'hopeful'; label: string; icon: string }[] = [
    { key: 'peaceful', label: 'Peaceful', icon: 'heart' },
    { key: 'grateful', label: 'Grateful', icon: 'sparkles' },
    { key: 'seeking', label: 'Seeking Guidance', icon: 'compass' },
    { key: 'repentant', label: 'Repentant', icon: 'water' },
    { key: 'hopeful', label: 'Hopeful', icon: 'sunny' },
  ];

  return (
    <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{getTranslation(language, 'journalHeader')}</Text>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#D4AF37" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={styles.privacyBanner}>
            <Ionicons name="lock-closed-sharp" size={14} color="#D4AF37" />
            <Text style={styles.privacyText}>{getTranslation(language, 'lockJournal')}</Text>
          </View>

          {/* Mood Selector */}
          <Text style={styles.sectionLabel}>Spiritual Heart State:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.moodRow}>
            {moodOptions.map((m) => (
              <TouchableOpacity
                key={m.key}
                style={[styles.moodChip, mood === m.key && styles.moodChipActive]}
                onPress={() => setMood(m.key)}
              >
                <Ionicons
                  name={m.icon as any}
                  size={14}
                  color={mood === m.key ? '#102A1C' : '#D4AF37'}
                  style={{ marginRight: 4 }}
                />
                <Text style={[styles.moodText, mood === m.key && styles.moodTextActive]}>
                  {m.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Reflection Note */}
          <Text style={styles.sectionLabel}>{getTranslation(language, 'writeReflection')}</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            placeholder="Today I felt close to Allah when..."
            placeholderTextColor="#5C7A6D"
            value={reflectionText}
            onChangeText={setReflectionText}
          />

          {/* Gratitude List */}
          <Text style={styles.sectionLabel}>{getTranslation(language, 'gratefulFor')}</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="e.g. Good health, family peace"
              placeholderTextColor="#5C7A6D"
              value={gratitudeItem}
              onChangeText={setGratitudeItem}
            />
            <TouchableOpacity style={styles.addBtn} onPress={handleAddGratitude}>
              <Ionicons name="add" size={20} color="#102A1C" />
            </TouchableOpacity>
          </View>
          {gratitudeList.map((item, idx) => (
            <View key={idx} style={styles.chipItem}>
              <Ionicons name="sparkles" size={14} color="#D4AF37" style={{ marginRight: 6 }} />
              <Text style={styles.chipText}>{item}</Text>
            </View>
          ))}

          {/* Duas List */}
          <Text style={styles.sectionLabel}>{getTranslation(language, 'myDuas')}</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="e.g. Ya Allah grant ease to the Ummah"
              placeholderTextColor="#5C7A6D"
              value={duaItem}
              onChangeText={setDuaItem}
            />
            <TouchableOpacity style={styles.addBtn} onPress={handleAddDua}>
              <Ionicons name="add" size={20} color="#102A1C" />
            </TouchableOpacity>
          </View>
          {duasList.map((item, idx) => (
            <View key={idx} style={styles.chipItem}>
              <Ionicons name="heart" size={14} color="#D4AF37" style={{ marginRight: 6 }} />
              <Text style={styles.chipText}>{item}</Text>
            </View>
          ))}

          <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
            <Ionicons name="checkmark" size={18} color="#102A1C" style={{ marginRight: 6 }} />
            <Text style={styles.saveBtnText}>{getTranslation(language, 'saveEntry')}</Text>
          </TouchableOpacity>
        </ScrollView>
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
    fontSize: 18,
    fontWeight: '800',
    color: '#D4AF37',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  privacyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    marginBottom: 18,
  },
  privacyText: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  sectionLabel: {
    color: '#E0EAE3',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 14,
    marginBottom: 8,
  },
  moodRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  moodChipActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  moodText: {
    color: '#B0C9BD',
    fontSize: 13,
    fontWeight: '600',
  },
  moodTextActive: {
    color: '#102A1C',
    fontWeight: '800',
  },
  textArea: {
    backgroundColor: '#10241A',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    padding: 14,
    color: '#FFFFFF',
    fontSize: 15,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#10241A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#FFFFFF',
    marginRight: 8,
  },
  addBtn: {
    backgroundColor: '#D4AF37',
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginTop: 6,
  },
  chipText: {
    color: '#D1E0D8',
    fontSize: 13,
  },
  saveBtn: {
    backgroundColor: '#D4AF37',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  saveBtnText: {
    color: '#102A1C',
    fontSize: 16,
    fontWeight: '800',
  },
});
