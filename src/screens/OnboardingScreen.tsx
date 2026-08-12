import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UserSettings, Language, CalculationMethodId, AsrJuristicMethod } from '../types';
import { CALCULATION_METHODS } from '../lib/prayerTimes';
import { getTranslation } from '../constants/languages';

interface OnboardingScreenProps {
  settings: UserSettings;
  onComplete: (updated: UserSettings) => void;
}

const CITIES_LIST = [
  { city: 'Makkah', country: 'Saudi Arabia', lat: 21.4225, lon: 39.8262, tz: 'Asia/Riyadh' },
  { city: 'Medina', country: 'Saudi Arabia', lat: 24.5247, lon: 39.5692, tz: 'Asia/Riyadh' },
  { city: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278, tz: 'Europe/London' },
  { city: 'Karachi', country: 'Pakistan', lat: 24.8607, lon: 67.0011, tz: 'Asia/Karachi' },
  { city: 'New York', country: 'United States', lat: 40.7128, lon: -74.006, tz: 'America/New_York' },
  { city: 'Cairo', country: 'Egypt', lat: 30.0444, lon: 31.2357, tz: 'Africa/Cairo' },
  { city: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708, tz: 'Asia/Dubai' },
  { city: 'Istanbul', country: 'Turkey', lat: 41.0082, lon: 28.9784, tz: 'Europe/Istanbul' },
  { city: 'Jakarta', country: 'Indonesia', lat: -6.2088, lon: 106.8456, tz: 'Asia/Jakarta' },
  { city: 'Kuala Lumpur', country: 'Malaysia', lat: 3.139, lon: 101.6869, tz: 'Asia/Kuala_Lumpur' },
  { city: 'Toronto', country: 'Canada', lat: 43.6532, lon: -79.3832, tz: 'America/Toronto' },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ settings, onComplete }) => {
  const [step, setStep] = useState<number>(1);
  const [language, setLanguage] = useState<Language>(settings.language || 'en');
  const [selectedCity, setSelectedCity] = useState(CITIES_LIST[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [calcMethod, setCalcMethod] = useState<CalculationMethodId>(settings.calculationMethod || 'MAKKAH');
  const [asrJuristic, setAsrJuristic] = useState<AsrJuristicMethod>(settings.asrJuristic || 'Standard');
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isGuest, setIsGuest] = useState(true);

  const filteredCities = CITIES_LIST.filter(
    (c) =>
      c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      const updated: UserSettings = {
        ...settings,
        language,
        isRTL: language === 'ur' || language === 'ar',
        location: {
          city: selectedCity.city,
          country: selectedCity.country,
          latitude: selectedCity.lat,
          longitude: selectedCity.lon,
          timezone: selectedCity.tz,
        },
        calculationMethod: calcMethod,
        asrJuristic,
        userName: userName.trim() || 'Deen Companion User',
        userEmail: userEmail.trim() || 'guest@deencompanion.app',
        isGuest,
        hasOnboarded: true,
      };
      onComplete(updated);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topProgress}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(step / 4) * 100}%` }]} />
        </View>
        <Text style={styles.stepText}>Step {step} of 4</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
        {step === 1 && (
          <View style={styles.stepContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name="language-sharp" size={32} color="#D4AF37" />
            </View>
            <Text style={styles.stepTitle}>{getTranslation(language, 'selectLanguage')}</Text>
            <Text style={styles.stepSubtitle}>
              Choose your preferred language for prayer times, Quran translations, and Adhkar.
            </Text>

            <TouchableOpacity
              style={[styles.optionCard, language === 'en' && styles.optionCardActive]}
              onPress={() => setLanguage('en')}
            >
              <Text style={[styles.optionTitle, language === 'en' && styles.optionTitleActive]}>
                English
              </Text>

              <Text style={styles.optionSub}>Default Interface & English Translation</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionCard, language === 'ur' && styles.optionCardActive]}
              onPress={() => setLanguage('ur')}
            >
              <Text style={[styles.optionTitle, language === 'ur' && styles.optionTitleActive]}>
                اردو (Urdu)
              </Text>
              <Text style={styles.optionSub}>مکمل اردو انٹرفیس اور آسان اردو ترجمہ</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.optionCard, language === 'ar' && styles.optionCardActive]}
              onPress={() => setLanguage('ar')}
            >
              <Text style={[styles.optionTitle, language === 'ar' && styles.optionTitleActive]}>
                العربية (Arabic)
              </Text>
              <Text style={styles.optionSub}>واجهة باللغة العربية مع الأذكار والقرآن الكريم</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name="location-sharp" size={32} color="#D4AF37" />
            </View>
            <Text style={styles.stepTitle}>{getTranslation(language, 'selectLocation')}</Text>
            <Text style={styles.stepSubtitle}>{getTranslation(language, 'locationSubtitle')}</Text>

            <TouchableOpacity
              style={styles.detectBtn}
              onPress={() => setSelectedCity(CITIES_LIST[0])}
            >
              <Ionicons name="navigate-sharp" size={18} color="#102A1C" style={{ marginRight: 6 }} />
              <Text style={styles.detectBtnText}>{getTranslation(language, 'detectLocation')}</Text>
            </TouchableOpacity>

            <TextInput
              style={styles.searchInput}
              placeholder="Search city or country..."
              placeholderTextColor="#5C7A6D"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />

            {filteredCities.map((c, idx) => {
              const isSelected = selectedCity.city === c.city;
              return (
                <TouchableOpacity
                  key={idx}
                  style={[styles.cityCard, isSelected && styles.cityCardActive]}
                  onPress={() => setSelectedCity(c)}
                >
                  <Text style={[styles.cityName, isSelected && styles.cityNameActive]}>
                    {c.city}, {c.country}
                  </Text>
                  {isSelected && <Ionicons name="checkmark-circle" size={20} color="#D4AF37" />}
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name="calculator-sharp" size={32} color="#D4AF37" />
            </View>
            <Text style={styles.stepTitle}>{getTranslation(language, 'prayerSettings')}</Text>
            <Text style={styles.stepSubtitle}>
              Select the calculation convention used by your local Islamic authority.
            </Text>

            <Text style={styles.fieldLabel}>{getTranslation(language, 'method')}:</Text>
            {(Object.keys(CALCULATION_METHODS) as CalculationMethodId[]).map((key) => {
              const m = CALCULATION_METHODS[key];
              const isSelected = calcMethod === key;
              return (
                <TouchableOpacity
                  key={key}
                  style={[styles.calcCard, isSelected && styles.calcCardActive]}
                  onPress={() => setCalcMethod(key)}
                >
                  <Text style={[styles.calcName, isSelected && styles.calcNameActive]}>
                    {m.name}
                  </Text>
                  <Text style={styles.calcSub}>
                    Fajr: {m.fajrAngle}° | Isha: {m.ishaAngle ? `${m.ishaAngle}°` : `${m.ishaIntervalMinutes} mins`}
                  </Text>
                </TouchableOpacity>
              );
            })}

            <Text style={[styles.fieldLabel, { marginTop: 16 }]}>
              {getTranslation(language, 'asrMethod')}:
            </Text>
            <View style={styles.juristicRow}>
              <TouchableOpacity
                style={[
                  styles.juristicChip,
                  asrJuristic === 'Standard' && styles.juristicChipActive,
                ]}
                onPress={() => setAsrJuristic('Standard')}
              >
                <Text
                  style={[
                    styles.juristicText,
                    asrJuristic === 'Standard' && styles.juristicTextActive,
                  ]}
                >
                  Standard (Shafi'i, Maliki, Hanbali)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.juristicChip,
                  asrJuristic === 'Hanafi' && styles.juristicChipActive,
                ]}
                onPress={() => setAsrJuristic('Hanafi')}
              >
                <Text
                  style={[
                    styles.juristicText,
                    asrJuristic === 'Hanafi' && styles.juristicTextActive,
                  ]}
                >
                  Hanafi Juristic Rule
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {step === 4 && (
          <View style={styles.stepContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name="person-circle-sharp" size={36} color="#D4AF37" />
            </View>
            <Text style={styles.stepTitle}>{getTranslation(language, 'accountSetup')}</Text>
            <Text style={styles.stepSubtitle}>
              Create an optional account to sync your Quran Khatm goals and Salah progress, or continue as a Guest.
            </Text>

            <View style={styles.modeToggleRow}>
              <TouchableOpacity
                style={[styles.modeTab, !isGuest && styles.modeTabActive]}
                onPress={() => setIsGuest(false)}
              >
                <Text style={[styles.modeTabText, !isGuest && styles.modeTabTextActive]}>
                  {getTranslation(language, 'createAccount')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modeTab, isGuest && styles.modeTabActive]}
                onPress={() => setIsGuest(true)}
              >
                <Text style={[styles.modeTabText, isGuest && styles.modeTabTextActive]}>
                  {getTranslation(language, 'guestMode')}
                </Text>
              </TouchableOpacity>
            </View>

            {!isGuest ? (
              <View style={styles.formBox}>
                <Text style={styles.inputLabel}>Full Name:</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="e.g. Abdullah"
                  placeholderTextColor="#5C7A6D"
                  value={userName}
                  onChangeText={setUserName}
                />
                <Text style={styles.inputLabel}>Email Address:</Text>
                <TextInput
                  style={styles.textInput}
                  keyboardType="email-address"
                  placeholder="e.g. abdullah@example.com"
                  placeholderTextColor="#5C7A6D"
                  value={userEmail}
                  onChangeText={setUserEmail}
                />
              </View>
            ) : (
              <View style={styles.guestNoteBox}>
                <Ionicons name="shield-checkmark-sharp" size={24} color="#D4AF37" />
                <Text style={styles.guestNoteText}>
                  Guest Mode saves all your prayer completions, Quran bookmarks, and reflection journal entries safely on your local device.
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Bottom Action Footer */}
      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity style={styles.backBtn} onPress={() => setStep(step - 1)}>
            <Text style={styles.backBtnText}>{getTranslation(language, 'back')}</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextBtnText}>
            {step === 4 ? getTranslation(language, 'getStarted') : getTranslation(language, 'next')}
          </Text>
          <Ionicons
            name={step === 4 ? 'checkmark' : 'arrow-forward'}
            size={18}
            color="#102A1C"
            style={{ marginLeft: 6 }}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0A1A10',
  },
  topProgress: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#D4AF37',
  },
  stepText: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 6,
    textAlign: 'right',
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
  },
  stepContainer: {
    paddingTop: 16,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  stepSubtitle: {
    fontSize: 14,
    color: '#A2C2B5',
    marginBottom: 20,
    lineHeight: 20,
  },
  optionCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  optionCardActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#163524',
  },
  optionTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  optionTitleActive: {
    color: '#D4AF37',
  },
  optionSub: {
    color: '#8EA89C',
    fontSize: 12,
    marginTop: 4,
  },
  detectBtn: {
    backgroundColor: '#D4AF37',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  detectBtnText: {
    color: '#102A1C',
    fontWeight: '800',
    fontSize: 14,
  },
  searchInput: {
    backgroundColor: '#10241A',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#FFFFFF',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  cityCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
  },
  cityCardActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#163524',
  },
  cityName: {
    color: '#E0EAE3',
    fontSize: 15,
    fontWeight: '600',
  },
  cityNameActive: {
    color: '#D4AF37',
    fontWeight: '800',
  },
  fieldLabel: {
    color: '#E0EAE3',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  calcCard: {
    backgroundColor: '#10241A',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  calcCardActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#163524',
  },
  calcName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  calcNameActive: {
    color: '#D4AF37',
  },
  calcSub: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 2,
  },
  juristicRow: {
    gap: 8,
  },
  juristicChip: {
    backgroundColor: '#10241A',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  juristicChipActive: {
    borderColor: '#D4AF37',
    backgroundColor: '#163524',
  },
  juristicText: {
    color: '#B0C9BD',
    fontSize: 13,
    fontWeight: '600',
  },
  juristicTextActive: {
    color: '#D4AF37',
    fontWeight: '800',
  },
  modeToggleRow: {
    flexDirection: 'row',
    backgroundColor: '#10241A',
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },
  modeTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  modeTabActive: {
    backgroundColor: '#D4AF37',
  },
  modeTabText: {
    color: '#8EA89C',
    fontSize: 13,
    fontWeight: '700',
  },
  modeTabTextActive: {
    color: '#102A1C',
    fontWeight: '800',
  },
  formBox: {
    gap: 12,
  },
  inputLabel: {
    color: '#E0EAE3',
    fontSize: 13,
    fontWeight: '600',
  },
  textInput: {
    backgroundColor: '#10241A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#FFFFFF',
  },
  guestNoteBox: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    marginTop: 10,
  },
  guestNoteText: {
    color: '#A2C2B5',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'space-between',
    gap: 12,
  },
  backBtn: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backBtnText: {
    color: '#D4AF37',
    fontWeight: '700',
  },
  nextBtn: {
    flex: 1,
    backgroundColor: '#D4AF37',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtnText: {
    color: '#102A1C',
    fontSize: 16,
    fontWeight: '800',
  },
});
