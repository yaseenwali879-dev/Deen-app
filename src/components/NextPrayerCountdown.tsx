import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { PrayerTime, Language } from '../types';
import { getTranslation } from '../constants/languages';

interface NextPrayerCountdownProps {
  prayers: PrayerTime[];
  language: Language;
}

export const NextPrayerCountdown: React.FC<NextPrayerCountdownProps> = ({ prayers, language }) => {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const nextPrayer = prayers.find((p) => p.isNext) || prayers[0];
  const currentPrayer = prayers.find((p) => p.isCurrent) || prayers[prayers.length - 1];

  useEffect(() => {
    const updateCountdown = () => {
      if (!nextPrayer) return;

      // Parse prayer time string e.g. "05:14 AM"
      const now = new Date();
      const [time, ampm] = nextPrayer.timeString.split(' ');
      let [h, m] = time.split(':').map(Number);
      if (ampm === 'PM' && h < 12) h += 12;
      if (ampm === 'AM' && h === 12) h = 0;

      const target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
      if (target.getTime() < now.getTime()) {
        target.setDate(target.getDate() + 1);
      }

      const diffMs = target.getTime() - now.getTime();
      const totalSec = Math.max(0, Math.floor(diffMs / 1000));
      const hours = Math.floor(totalSec / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      setTimeLeft({ hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [nextPrayer]);

  const getPrayerName = (p?: PrayerTime) => {
    if (!p) return '';
    if (language === 'ar') return p.nameAr;
    if (language === 'ur') return p.nameUr;
    return p.nameEn;
  };

  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  return (
    <View style={styles.card}>
      <View style={styles.topBanner}>
        <Ionicons name="moon-sharp" size={16} color="#D4AF37" />
        <Text style={styles.currentPrayerLabel}>
          {getTranslation(language, 'nextPrayerIn')}
        </Text>
      </View>

      <Text style={styles.prayerTitle}>{getPrayerName(nextPrayer)}</Text>
      <Text style={styles.prayerTimeSub}>{nextPrayer?.timeString}</Text>

      <View style={styles.timerRow}>
        <View style={styles.timeBox}>
          <Text style={styles.timeNumber}>{pad(timeLeft.hours)}</Text>
          <Text style={styles.timeLabel}>HRS</Text>
        </View>
        <Text style={styles.colon}>:</Text>
        <View style={styles.timeBox}>
          <Text style={styles.timeNumber}>{pad(timeLeft.minutes)}</Text>
          <Text style={styles.timeLabel}>MIN</Text>
        </View>
        <Text style={styles.colon}>:</Text>
        <View style={styles.timeBox}>
          <Text style={styles.timeNumber}>{pad(timeLeft.seconds)}</Text>
          <Text style={styles.timeLabel}>SEC</Text>
        </View>
      </View>

      <View style={styles.footerNote}>
        <Ionicons name="sparkles" size={12} color="#8EA89C" />
        <Text style={styles.activePrayerText}>
          Active: {getPrayerName(currentPrayer)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#122D20',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#D4AF3740',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  topBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    marginBottom: 8,
  },
  currentPrayerLabel: {
    color: '#D4AF37',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 6,
  },
  prayerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  prayerTimeSub: {
    fontSize: 14,
    color: '#A2C2B5',
    marginTop: 2,
    marginBottom: 16,
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeBox: {
    backgroundColor: 'rgba(10, 26, 16, 0.6)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    minWidth: 62,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  timeNumber: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  timeLabel: {
    color: '#D4AF37',
    fontSize: 9,
    fontWeight: '700',
    marginTop: 2,
  },
  colon: {
    color: '#D4AF37',
    fontSize: 22,
    fontWeight: '700',
    marginHorizontal: 8,
  },
  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  activePrayerText: {
    color: '#8EA89C',
    fontSize: 12,
    marginLeft: 6,
  },
});
