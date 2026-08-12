import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UserSettings, PrayerTime } from '../types';
import { getTranslation } from '../constants/languages';

interface SalahTrackerScreenProps {
  settings: UserSettings;
  prayers: PrayerTime[];
  onUpdateSettings: (updated: UserSettings) => void;
  onTogglePrayerComplete: (id: string) => void;
}

export const SalahTrackerScreen: React.FC<SalahTrackerScreenProps> = ({
  settings,
  prayers,
  onUpdateSettings,
  onTogglePrayerComplete,
}) => {
  const language = settings.language;
  const [activeTab, setActiveTab] = useState<'tracker' | 'notifications'>('tracker');

  // Simulated Weekly Progress Data
  const weeklyDays = [
    { day: 'Mon', completed: 5, total: 5 },
    { day: 'Tue', completed: 4, total: 5 },
    { day: 'Wed', completed: 5, total: 5 },
    { day: 'Thu', completed: 3, total: 5 },
    { day: 'Fri', completed: 5, total: 5 },
    { day: 'Sat', completed: 5, total: 5 },
    { day: 'Sun', completed: 4, total: 5 },
  ];

  const handleToggleNotifications = (val: boolean) => {
    onUpdateSettings({ ...settings, notificationsEnabled: val });
  };

  const handleSetReminderMinutes = (mins: number) => {
    onUpdateSettings({ ...settings, notificationBeforeMinutes: mins });
  };

  const handleToggleSound = (val: boolean) => {
    onUpdateSettings({ ...settings, soundEnabled: val });
  };

  const handleToggleVibration = (val: boolean) => {
    onUpdateSettings({ ...settings, vibrationEnabled: val });
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>{getTranslation(language, 'salahProgress')}</Text>
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'tracker' && styles.tabActive]}
          onPress={() => setActiveTab('tracker')}
        >
          <Text style={[styles.tabText, activeTab === 'tracker' && styles.tabTextActive]}>
            Salah Tracker
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'notifications' && styles.tabActive]}
          onPress={() => setActiveTab('notifications')}
        >
          <Text style={[styles.tabText, activeTab === 'notifications' && styles.tabTextActive]}>
            {getTranslation(language, 'prayerNotifications')}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
        {activeTab === 'tracker' ? (
          <View style={styles.content}>
            {/* Weekly Overview Chart */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Weekly Prayer Consistency</Text>
              <View style={styles.chartRow}>
                {weeklyDays.map((w, idx) => {
                  const heightPercent = (w.completed / w.total) * 100;
                  return (
                    <View key={idx} style={styles.barCol}>
                      <Text style={styles.barTopText}>{w.completed}</Text>
                      <View style={styles.barOuter}>
                        <View style={[styles.barInner, { height: `${heightPercent}%` }]} />
                      </View>
                      <Text style={styles.barDayText}>{w.day}</Text>
                    </View>
                  );
                })}
              </View>
              <Text style={styles.chartSummary}>
                Streak: <Text style={{ color: '#D4AF37', fontWeight: '800' }}>14 Days</Text> | Monthly Completion Rate: <Text style={{ color: '#50C878', fontWeight: '800' }}>92%</Text>
              </Text>
            </View>

            {/* Today Check Off List */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{getTranslation(language, 'todayPrayers')}</Text>
              {prayers
                .filter((p) => p.id !== 'sunrise')
                .map((p) => (
                  <TouchableOpacity
                    key={p.id}
                    style={styles.prayerRow}
                    onPress={() => onTogglePrayerComplete(p.id)}
                    activeOpacity={0.8}
                  >
                    <Ionicons
                      name={p.completed ? 'checkmark-circle-sharp' : 'ellipse-outline'}
                      size={24}
                      color={p.completed ? '#D4AF37' : '#5C7A6D'}
                    />
                    <Text style={[styles.prayerName, p.completed && styles.prayerNameDone]}>
                      {language === 'ar' ? p.nameAr : language === 'ur' ? p.nameUr : p.nameEn}
                    </Text>
                    <Text style={styles.prayerTime}>{p.timeString}</Text>
                  </TouchableOpacity>
                ))}
            </View>
          </View>
        ) : (
          <View style={styles.content}>
            {/* Notification Controls */}
            <View style={styles.card}>
              <View style={styles.switchRow}>
                <View>
                  <Text style={styles.settingTitle}>
                    {getTranslation(language, 'prayerNotifications')}
                  </Text>
                  <Text style={styles.settingSub}>Receive reminders when prayer time starts</Text>
                </View>
                <Switch
                  value={settings.notificationsEnabled}
                  onValueChange={handleToggleNotifications}
                  trackColor={{ false: '#26382C', true: '#D4AF37' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <Text style={[styles.fieldLabel, { marginTop: 20 }]}>
                {getTranslation(language, 'reminderBefore')}:
              </Text>
              <View style={styles.chipRow}>
                {[0, 5, 10, 15].map((mins) => {
                  const isSel = settings.notificationBeforeMinutes === mins;
                  return (
                    <TouchableOpacity
                      key={mins}
                      style={[styles.minChip, isSel && styles.chipActive]}
                      onPress={() => handleSetReminderMinutes(mins)}
                    >
                      <Text style={[styles.chipText, isSel && styles.chipTextActive]}>
                        {mins === 0 ? 'Exact Time' : `${mins} mins before`}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={[styles.switchRow, { marginTop: 20 }]}>
                <Text style={styles.settingTitle}>Play Adhan Audio</Text>
                <Switch
                  value={settings.soundEnabled}
                  onValueChange={handleToggleSound}
                  trackColor={{ false: '#26382C', true: '#D4AF37' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <View style={[styles.switchRow, { marginTop: 16 }]}>
                <Text style={styles.settingTitle}>Vibration Alert</Text>
                <Switch
                  value={settings.vibrationEnabled}
                  onValueChange={handleToggleVibration}
                  trackColor={{ false: '#26382C', true: '#D4AF37' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>
          </View>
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
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  tabActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  tabText: {
    color: '#8EA89C',
    fontSize: 13,
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#102A1C',
    fontWeight: '800',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  card: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 14,
  },
  chartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
    paddingVertical: 10,
  },
  barCol: {
    alignItems: 'center',
    flex: 1,
  },
  barTopText: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 4,
  },
  barOuter: {
    width: 14,
    height: 90,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderRadius: 7,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barInner: {
    width: '100%',
    backgroundColor: '#D4AF37',
    borderRadius: 7,
  },
  barDayText: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 6,
  },
  chartSummary: {
    color: '#A2C2B5',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 14,
  },
  prayerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.1)',
  },
  prayerName: {
    color: '#E0EAE3',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 12,
    flex: 1,
  },
  prayerNameDone: {
    color: '#8EA89C',
    textDecorationLine: 'line-through',
  },
  prayerTime: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '700',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  settingSub: {
    color: '#8EA89C',
    fontSize: 12,
    marginTop: 2,
  },
  fieldLabel: {
    color: '#E0EAE3',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  minChip: {
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  chipActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  chipText: {
    color: '#B0C9BD',
    fontSize: 12,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#102A1C',
    fontWeight: '800',
  },
});
