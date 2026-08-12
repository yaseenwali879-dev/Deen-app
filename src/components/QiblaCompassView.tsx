import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LocationInfo, Language } from '../types';
import { calculateQiblaAngle, calculateDistanceToKaaba } from '../lib/prayerTimes';
import { getTranslation } from '../constants/languages';

interface QiblaCompassViewProps {
  location: LocationInfo;
  language: Language;
}

export const QiblaCompassView: React.FC<QiblaCompassViewProps> = ({ location, language }) => {
  const [deviceHeading, setDeviceHeading] = useState(0);

  const qiblaAngle = calculateQiblaAngle(location.latitude, location.longitude);
  const distanceKm = calculateDistanceToKaaba(location.latitude, location.longitude);

  // Rotate simulated heading on tap to demonstrate interactive compass adjustment
  const handleSimulateRotate = () => {
    setDeviceHeading((prev) => (prev + 30) % 360);
  };

  const currentRelativeBearing = Math.round((qiblaAngle - deviceHeading + 360) % 360);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Ionicons name="compass-sharp" size={22} color="#D4AF37" />
          <Text style={styles.title}>{getTranslation(language, 'qiblaFinder')}</Text>
        </View>
        <TouchableOpacity style={styles.simBtn} onPress={handleSimulateRotate} activeOpacity={0.7}>
          <Ionicons name="sync-sharp" size={14} color="#D4AF37" style={{ marginRight: 4 }} />
          <Text style={styles.simBtnText}>Calibrate</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dialContainer}>
        {/* Outer Dial Circle */}
        <View style={styles.dialOuter}>
          <Text style={[styles.cardinal, styles.nText]}>N</Text>
          <Text style={[styles.cardinal, styles.eText]}>E</Text>
          <Text style={[styles.cardinal, styles.sText]}>S</Text>
          <Text style={[styles.cardinal, styles.wText]}>W</Text>

          {/* Compass Needle pointing to Kaaba */}
          <View
            style={[
              styles.needleContainer,
              { transform: [{ rotate: `${currentRelativeBearing}deg` }] },
            ]}
          >
            <View style={styles.kaabaPointer}>
              <View style={styles.kaabaIconBox}>
                <Ionicons name="cube-sharp" size={18} color="#D4AF37" />
              </View>
            </View>
            <View style={styles.needlePointer} />
          </View>

          <View style={styles.centerPivot} />
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{Math.round(qiblaAngle)}°</Text>
          <Text style={styles.statLabel}>{getTranslation(language, 'degreesFromNorth')}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{distanceKm.toLocaleString()} km</Text>
          <Text style={styles.statLabel}>{getTranslation(language, 'distanceToKaaba')}</Text>
        </View>
      </View>

      <Text style={styles.instruction}>{getTranslation(language, 'faceKaaba')}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#10241A',
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 16,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginLeft: 8,
  },
  simBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
  },
  simBtnText: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '700',
  },
  dialContainer: {
    marginVertical: 10,
    alignItems: 'center',
  },
  dialOuter: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: '#D4AF3740',
    backgroundColor: '#0A1A10',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cardinal: {
    position: 'absolute',
    color: '#8EA89C',
    fontWeight: '800',
    fontSize: 12,
  },
  nText: { top: 6, color: '#D4AF37' },
  eText: { right: 8 },
  sText: { bottom: 6 },
  wText: { left: 8 },
  needleContainer: {
    position: 'absolute',
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kaabaPointer: {
    position: 'absolute',
    top: 15,
    alignItems: 'center',
  },
  kaabaIconBox: {
    backgroundColor: '#102A1C',
    padding: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  needlePointer: {
    width: 4,
    height: 70,
    backgroundColor: '#D4AF37',
    borderRadius: 2,
    marginTop: -20,
  },
  centerPivot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#D4AF37',
    borderWidth: 2,
    borderColor: '#102A1C',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.1)',
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: '800',
  },
  statLabel: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: '100%',
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
  },
  instruction: {
    color: '#A2C2B5',
    fontSize: 12,
    marginTop: 12,
    textAlign: 'center',
  },
});
