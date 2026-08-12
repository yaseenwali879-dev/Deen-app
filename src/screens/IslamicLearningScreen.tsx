import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UserSettings } from '../types';
import { LEARNING_GUIDES, DAILY_HADITHS, LearningGuide } from '../constants/learningData';
import { getTranslation } from '../constants/languages';

interface IslamicLearningScreenProps {
  settings: UserSettings;
}

export const IslamicLearningScreen: React.FC<IslamicLearningScreenProps> = ({ settings }) => {
  const language = settings.language;
  const [activeTab, setActiveTab] = useState<'guides' | 'zakat' | 'hadith'>('guides');
  const [selectedGuide, setSelectedGuide] = useState<LearningGuide | null>(null);

  // Zakat Calculator State
  const [cashVal, setCashVal] = useState('5000');
  const [goldVal, setGoldVal] = useState('2000');
  const [silverVal, setSilverVal] = useState('500');
  const [debtsVal, setDebtsVal] = useState('1000');

  const cash = parseFloat(cashVal) || 0;
  const gold = parseFloat(goldVal) || 0;
  const silver = parseFloat(silverVal) || 0;
  const debts = parseFloat(debtsVal) || 0;

  const netWealth = Math.max(0, cash + gold + silver - debts);
  const zakatDue = Math.round(netWealth * 0.025 * 100) / 100;

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>{getTranslation(language, 'learningCenter')}</Text>
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'guides' && styles.tabActive]}
          onPress={() => setActiveTab('guides')}
        >
          <Text style={[styles.tabText, activeTab === 'guides' && styles.tabTextActive]}>
            Sunnah Guides
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'zakat' && styles.tabActive]}
          onPress={() => setActiveTab('zakat')}
        >
          <Text style={[styles.tabText, activeTab === 'zakat' && styles.tabTextActive]}>
            {getTranslation(language, 'zakatCalculator')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'hadith' && styles.tabActive]}
          onPress={() => setActiveTab('hadith')}
        >
          <Text style={[styles.tabText, activeTab === 'hadith' && styles.tabTextActive]}>
            Daily Hadith
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
        {activeTab === 'guides' && (
          <View style={styles.content}>
            {selectedGuide ? (
              <View style={styles.guideDetailCard}>
                <TouchableOpacity
                  style={styles.backBtn}
                  onPress={() => setSelectedGuide(null)}
                >
                  <Ionicons name="arrow-back" size={18} color="#D4AF37" style={{ marginRight: 6 }} />
                  <Text style={styles.backBtnText}>Back to Guides</Text>
                </TouchableOpacity>

                <Text style={styles.guideDetailTitle}>{selectedGuide.titleEn}</Text>
                <Text style={styles.verifiedSource}>Source: {selectedGuide.verifiedSource}</Text>

                {selectedGuide.steps?.map((step, idx) => (
                  <View key={idx} style={styles.stepBox}>
                    <Text style={styles.stepTitle}>{step.title}</Text>
                    <Text style={styles.stepDesc}>{step.desc}</Text>
                  </View>
                ))}
              </View>
            ) : (
              LEARNING_GUIDES.map((guide) => (
                <TouchableOpacity
                  key={guide.id}
                  style={styles.guideCard}
                  onPress={() => setSelectedGuide(guide)}
                  activeOpacity={0.8}
                >
                  <View style={styles.guideIconCircle}>
                    <Ionicons
                      name={guide.category === 'wudu' ? 'water-sharp' : 'book-sharp'}
                      size={22}
                      color="#D4AF37"
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.guideTitle}>
                      {language === 'ar' ? guide.titleAr : language === 'ur' ? guide.titleUr : guide.titleEn}
                    </Text>
                    <Text style={styles.guideSummary}>{guide.summaryEn}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#D4AF37" />
                </TouchableOpacity>
              ))
            )}
          </View>
        )}

        {activeTab === 'zakat' && (
          <View style={styles.content}>
            <View style={styles.zakatCard}>
              <View style={styles.zakatHeader}>
                <Ionicons name="calculator-sharp" size={22} color="#D4AF37" />
                <Text style={styles.zakatTitle}>{getTranslation(language, 'zakatCalculator')}</Text>
              </View>
              <Text style={styles.zakatSub}>
                Calculate 2.5% Zakat on your eligible savings and assets above Nisab.
              </Text>

              <View style={styles.fieldBox}>
                <Text style={styles.fieldLabel}>Cash & Bank Savings ($):</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={cashVal}
                  onChangeText={setCashVal}
                />
              </View>

              <View style={styles.fieldBox}>
                <Text style={styles.fieldLabel}>Gold Asset Value ($):</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={goldVal}
                  onChangeText={setGoldVal}
                />
              </View>

              <View style={styles.fieldBox}>
                <Text style={styles.fieldLabel}>Silver / Other Tradable Goods ($):</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={silverVal}
                  onChangeText={setSilverVal}
                />
              </View>

              <View style={styles.fieldBox}>
                <Text style={styles.fieldLabel}>Deductible Debts / Liabilities ($):</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={debtsVal}
                  onChangeText={setDebtsVal}
                />
              </View>

              <View style={styles.resultBox}>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Net Eligible Assets:</Text>
                  <Text style={styles.resultVal}>${netWealth.toLocaleString()}</Text>
                </View>

                <View style={styles.resultRowHighlight}>
                  <Text style={styles.highlightLabel}>Zakat Obligation (2.5%):</Text>
                  <Text style={styles.highlightVal}>${zakatDue.toLocaleString()}</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'hadith' && (
          <View style={styles.content}>
            {DAILY_HADITHS.map((h) => (
              <View key={h.id} style={styles.hadithCard}>
                <Text style={styles.hadithAr}>{h.textAr}</Text>
                <Text style={styles.hadithText}>
                  "{language === 'ur' ? h.textUr : h.textEn}"
                </Text>
                <Text style={styles.hadithSource}>{h.source}</Text>
              </View>
            ))}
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
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 10,
  },
  tabActive: {
    backgroundColor: '#D4AF37',
  },
  tabText: {
    color: '#8EA89C',
    fontSize: 12,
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
    paddingTop: 8,
  },
  guideCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  guideIconCircle: {
    width: 42,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  guideTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  guideSummary: {
    color: '#8EA89C',
    fontSize: 12,
    marginTop: 2,
  },
  guideDetailCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  backBtnText: {
    color: '#D4AF37',
    fontWeight: '700',
  },
  guideDetailTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  verifiedSource: {
    color: '#D4AF37',
    fontSize: 11,
    marginTop: 4,
    marginBottom: 16,
  },
  stepBox: {
    backgroundColor: '#0A1A10',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  stepTitle: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '700',
  },
  stepDesc: {
    color: '#E0EAE3',
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  zakatCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  zakatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  zakatTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginLeft: 8,
  },
  zakatSub: {
    color: '#8EA89C',
    fontSize: 12,
    marginBottom: 16,
  },
  fieldBox: {
    marginBottom: 12,
  },
  fieldLabel: {
    color: '#E0EAE3',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#0A1A10',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#FFFFFF',
    fontSize: 15,
  },
  resultBox: {
    backgroundColor: 'rgba(212, 175, 55, 0.08)',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  resultLabel: {
    color: '#A2C2B5',
    fontSize: 13,
  },
  resultVal: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  resultRowHighlight: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.2)',
  },
  highlightLabel: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '800',
  },
  highlightVal: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: '800',
  },
  hadithCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  hadithAr: {
    fontSize: 20,
    color: '#D4AF37',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 8,
  },
  hadithText: {
    color: '#E0EAE3',
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  hadithSource: {
    color: '#8EA89C',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
});
