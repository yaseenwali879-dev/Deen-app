import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { PrayerTime, Language } from '../types';

interface PrayerCardProps {
  prayer: PrayerTime;
  language: Language;
  onToggleComplete: (id: string) => void;
  onPlayAdhanPreview?: () => void;
}

export const PrayerCard: React.FC<PrayerCardProps> = ({
  prayer,
  language,
  onToggleComplete,
  onPlayAdhanPreview,
}) => {
  const getPrayerName = () => {
    if (language === 'ar') return prayer.nameAr;
    if (language === 'ur') return prayer.nameUr;
    return prayer.nameEn;
  };

  const getIcon = () => {
    switch (prayer.id) {
      case 'fajr':
        return 'cloudy-night-sharp';
      case 'sunrise':
        return 'sunny-sharp';
      case 'dhuhr':
        return 'sun-sharp';
      case 'asr':
        return 'partly-sunny-sharp';
      case 'maghrib':
        return 'sunset-sharp';
      case 'isha':
        return 'moon-sharp';
      default:
        return 'time-sharp';
    }
  };

  const isSunrise = prayer.id === 'sunrise';

  return (
    <View
      style={[
        styles.card,
        prayer.isNext && styles.cardNext,
        prayer.isCurrent && styles.cardCurrent,
        prayer.completed && styles.cardCompleted,
      ]}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={getIcon() as any}
          size={20}
          color={prayer.isNext || prayer.isCurrent ? '#D4AF37' : '#7FA899'}
        />
      </View>

      <View style={styles.detailsCol}>
        <Text
          style={[
            styles.name,
            (prayer.isNext || prayer.isCurrent) && styles.nameHighlight,
            prayer.completed && styles.nameCompleted,
          ]}
        >
          {getPrayerName()}
        </Text>
        {prayer.isNext && <Text style={styles.tagNext}>UPCOMING</Text>}
        {prayer.isCurrent && <Text style={styles.tagCurrent}>NOW</Text>}
      </View>

      <Text
        style={[
          styles.time,
          (prayer.isNext || prayer.isCurrent) && styles.timeHighlight,
          prayer.completed && styles.timeCompleted,
        ]}
      >
        {prayer.timeString}
      </Text>

      {!isSunrise ? (
        <TouchableOpacity
          style={[styles.checkBtn, prayer.completed && styles.checkBtnDone]}
          onPress={() => onToggleComplete(prayer.id)}
          activeOpacity={0.7}
        >
          <Ionicons
            name={prayer.completed ? 'checkmark-circle' : 'ellipse-outline'}
            size={26}
            color={prayer.completed ? '#D4AF37' : '#4E7363'}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.adhanBtn}
          onPress={onPlayAdhanPreview}
          activeOpacity={0.7}
        >
          <Ionicons name="volume-high-sharp" size={18} color="#D4AF37" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
  },
  cardNext: {
    borderColor: '#D4AF37',
    backgroundColor: '#163524',
  },
  cardCurrent: {
    borderColor: '#50C878',
    backgroundColor: '#133B26',
  },
  cardCompleted: {
    opacity: 0.85,
    backgroundColor: '#0D1E15',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  detailsCol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    color: '#D1E0D8',
    fontSize: 16,
    fontWeight: '600',
  },
  nameHighlight: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  nameCompleted: {
    textDecorationLine: 'line-through',
    color: '#8EA89C',
  },
  tagNext: {
    backgroundColor: '#D4AF37',
    color: '#0A1A10',
    fontSize: 9,
    fontWeight: '800',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 8,
  },
  tagCurrent: {
    backgroundColor: '#50C878',
    color: '#0A1A10',
    fontSize: 9,
    fontWeight: '800',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 8,
  },
  time: {
    color: '#B0C9BD',
    fontSize: 15,
    fontWeight: '700',
    marginRight: 12,
  },
  timeHighlight: {
    color: '#D4AF37',
    fontWeight: '800',
    fontSize: 16,
  },
  timeCompleted: {
    color: '#8EA89C',
  },
  checkBtn: {
    padding: 2,
  },
  checkBtnDone: {},
  adhanBtn: {
    padding: 6,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderRadius: 20,
  },
});
