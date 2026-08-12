import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UserSettings } from '../types';
import { getTranslation, isRTL } from '../constants/languages';
import { getHijriDate } from '../lib/prayerTimes';

interface HeaderProps {
  settings: UserSettings;
  onOpenSettings: () => void;
  onOpenProModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  onOpenSettings,
  onOpenProModal,
}) => {
  const hijri = getHijriDate(new Date(), settings.hijriAdjustmentDays);
  const lang = settings.language;
  const rtl = isRTL(lang);

  const hijriStr =
    lang === 'ar'
      ? hijri.formattedAr
      : lang === 'ur'
      ? hijri.formattedUr
      : hijri.formattedEn;

  return (
    <View style={[styles.container, rtl && styles.rtlContainer]}>
      <View style={styles.leftCol}>
        <View style={styles.locationRow}>
          <Ionicons name="location-sharp" size={16} color="#D4AF37" />
          <Text style={styles.locationText} numberOfLines={1}>
            {settings.location.city}, {settings.location.country}
          </Text>
        </View>
        <Text style={styles.hijriText}>{hijriStr}</Text>
      </View>

      <View style={styles.rightCol}>
        {!settings.isPremium && (
          <TouchableOpacity style={styles.proBadge} onPress={onOpenProModal} activeOpacity={0.8}>
            <Ionicons name="sparkles" size={12} color="#102A1C" style={{ marginRight: 3 }} />
            <Text style={styles.proText}>PRO</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.iconBtn} onPress={onOpenSettings} activeOpacity={0.7}>
          <Ionicons name="settings-sharp" size={20} color="#D4AF37" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#0A1A10',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.15)',
  },
  rtlContainer: {
    flexDirection: 'row-reverse',
  },
  leftCol: {
    flex: 1,
    justifyContent: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    color: '#E0EAE3',
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 4,
  },
  hijriText: {
    color: '#D4AF37',
    fontSize: 12,
    marginTop: 2,
    fontWeight: '600',
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  proBadge: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  proText: {
    color: '#0A1A10',
    fontSize: 11,
    fontWeight: '800',
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
