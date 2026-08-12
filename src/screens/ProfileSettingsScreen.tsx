import React from 'react';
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
import { UserSettings, Language, CalculationMethodId } from '../types';
import { CALCULATION_METHODS } from '../lib/prayerTimes';
import { getTranslation } from '../constants/languages';

interface ProfileSettingsScreenProps {
  settings: UserSettings;
  onUpdateSettings: (updated: UserSettings) => void;
  onOpenAdminPanel: () => void;
  onOpenProModal: () => void;
  onClearData: () => void;
}

export const ProfileSettingsScreen: React.FC<ProfileSettingsScreenProps> = ({
  settings,
  onUpdateSettings,
  onOpenAdminPanel,
  onOpenProModal,
  onClearData,
}) => {
  const language = settings.language;

  const handleLanguageChange = (lang: Language) => {
    onUpdateSettings({
      ...settings,
      language: lang,
      isRTL: lang === 'ur' || lang === 'ar',
    });
  };

  const handleMethodChange = (method: CalculationMethodId) => {
    onUpdateSettings({ ...settings, calculationMethod: method });
  };

  const handleHijriAdjust = (delta: number) => {
    onUpdateSettings({
      ...settings,
      hijriAdjustmentDays: settings.hijriAdjustmentDays + delta,
    });
  };

  const handleConfirmDelete = () => {
    Alert.alert(
      'Delete Data & Reset App',
      'Are you sure you want to delete all saved prayer logs, Khatm goals, and reflections? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete All', style: 'destructive', onPress: onClearData },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>{getTranslation(language, 'tabProfile')}</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* User Status Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person-sharp" size={28} color="#102A1C" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.userName}>{settings.userName}</Text>
            <Text style={styles.userEmail}>{settings.userEmail}</Text>
            <Text style={styles.userStatus}>
              {settings.isGuest ? 'Guest Mode' : 'Account Connected'} • Location: {settings.location.city}
            </Text>
          </View>
        </View>

        {/* Deen Companion Pro Banner */}
        <TouchableOpacity
          style={styles.proBanner}
          onPress={onOpenProModal}
          activeOpacity={0.85}
        >
          <View style={styles.proBannerLeft}>
            <View style={styles.proCrownIcon}>
              <Ionicons name="sparkles" size={20} color="#102A1C" />
            </View>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.proBannerTitle}>Deen Companion Pro</Text>
              <Text style={styles.proBannerSub}>
                {settings.isPremium ? 'PRO ACTIVE • Lifetime Access' : 'Unlock offline audio & advanced Khatm planner'}
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#D4AF37" />
        </TouchableOpacity>

        {/* Language Selection Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{getTranslation(language, 'language')}</Text>
          <View style={styles.langRow}>
            {[
              { key: 'en', label: 'English' },
              { key: 'ur', label: 'اردو (Urdu)' },
              { key: 'ar', label: 'العربية (Arabic)' },
            ].map((l) => {
              const isSel = settings.language === l.key;
              return (
                <TouchableOpacity
                  key={l.key}
                  style={[styles.langChip, isSel && styles.langChipActive]}
                  onPress={() => handleLanguageChange(l.key as Language)}
                >
                  <Text style={[styles.langChipText, isSel && styles.langChipTextActive]}>
                    {l.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Translation Toggles */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Quran Translation Display</Text>
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Show English Translation</Text>
            <Switch
              value={settings.showEnglish}
              onValueChange={(val) => onUpdateSettings({ ...settings, showEnglish: val })}
              trackColor={{ false: '#26382C', true: '#D4AF37' }}
              thumbColor="#FFFFFF"
            />
          </View>
          <View style={[styles.switchRow, { marginTop: 12 }]}>
            <Text style={styles.switchLabel}>Show Urdu Translation</Text>
            <Switch
              value={settings.showUrdu}
              onValueChange={(val) => onUpdateSettings({ ...settings, showUrdu: val })}
              trackColor={{ false: '#26382C', true: '#D4AF37' }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Prayer Method & Hijri Adjustments */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{getTranslation(language, 'prayerSettings')}</Text>

          <Text style={styles.fieldSubLabel}>{getTranslation(language, 'method')}:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.methodScroll}>
            {(Object.keys(CALCULATION_METHODS) as CalculationMethodId[]).map((key) => {
              const isSel = settings.calculationMethod === key;
              return (
                <TouchableOpacity
                  key={key}
                  style={[styles.methodChip, isSel && styles.methodChipActive]}
                  onPress={() => handleMethodChange(key)}
                >
                  <Text style={[styles.methodChipText, isSel && styles.methodChipTextActive]}>
                    {key}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.hijriRow}>
            <Text style={styles.fieldSubLabel}>Hijri Date Adjustment:</Text>
            <View style={styles.adjustControls}>
              <TouchableOpacity style={styles.adjustBtn} onPress={() => handleHijriAdjust(-1)}>
                <Text style={styles.adjustBtnText}>-1 Day</Text>
              </TouchableOpacity>
              <Text style={styles.adjustVal}>{settings.hijriAdjustmentDays} Day</Text>
              <TouchableOpacity style={styles.adjustBtn} onPress={() => handleHijriAdjust(1)}>
                <Text style={styles.adjustBtnText}>+1 Day</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Religious Content Verification Admin Panel Trigger */}
        <TouchableOpacity
          style={styles.adminTriggerCard}
          onPress={onOpenAdminPanel}
          activeOpacity={0.8}
        >
          <Ionicons name="shield-checkmark-sharp" size={20} color="#D4AF37" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.adminTitle}>{getTranslation(language, 'adminPanel')}</Text>
            <Text style={styles.adminSub}>
              Source verification audit logs & scholar review workflow
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#D4AF37" />
        </TouchableOpacity>

        {/* Data Privacy & Reset */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Privacy & Data Protection</Text>
          <Text style={styles.privacyNote}>
            Your prayer records, journal entries, and bookmarks are stored securely on device.
          </Text>

          <TouchableOpacity style={styles.deleteBtn} onPress={handleConfirmDelete}>
            <Ionicons name="trash-sharp" size={16} color="#FF6B6B" style={{ marginRight: 6 }} />
            <Text style={styles.deleteBtnText}>{getTranslation(language, 'deleteData')}</Text>
          </TouchableOpacity>
        </View>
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
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  userEmail: {
    color: '#D4AF37',
    fontSize: 12,
    marginTop: 2,
  },
  userStatus: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 4,
  },
  proBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#153323',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  proBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  proCrownIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },
  proBannerTitle: {
    color: '#D4AF37',
    fontSize: 15,
    fontWeight: '800',
  },
  proBannerSub: {
    color: '#A2C2B5',
    fontSize: 11,
    marginTop: 2,
  },
  sectionCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  sectionTitle: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 12,
  },
  langRow: {
    gap: 8,
  },
  langChip: {
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  langChipActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  langChipText: {
    color: '#B0C9BD',
    fontSize: 13,
    fontWeight: '600',
  },
  langChipTextActive: {
    color: '#102A1C',
    fontWeight: '800',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabel: {
    color: '#E0EAE3',
    fontSize: 13,
  },
  fieldSubLabel: {
    color: '#E0EAE3',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  methodScroll: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  methodChip: {
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 6,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  methodChipActive: {
    backgroundColor: '#D4AF37',
    borderColor: '#D4AF37',
  },
  methodChipText: {
    color: '#B0C9BD',
    fontSize: 11,
    fontWeight: '700',
  },
  methodChipTextActive: {
    color: '#102A1C',
    fontWeight: '800',
  },
  hijriRow: {
    marginTop: 6,
  },
  adjustControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  adjustBtn: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  adjustBtnText: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '800',
  },
  adjustVal: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  adminTriggerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  adminTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  adminSub: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 2,
  },
  privacyNote: {
    color: '#8EA89C',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 107, 107, 0.12)',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  deleteBtnText: {
    color: '#FF6B6B',
    fontWeight: '800',
    fontSize: 13,
  },
});
