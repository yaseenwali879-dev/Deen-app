import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  SafeAreaView,
  Alert,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { UserSettings, Surah, Bookmark, KhatmPlan } from '../types';
import { SURAH_LIST, getVersesForSurah } from '../constants/quranData';
import { getTranslation } from '../constants/languages';

interface QuranScreenProps {
  settings: UserSettings;
  bookmarks: Bookmark[];
  khatmPlan: KhatmPlan | null;
  lastRead: { surahNumber: number; ayahNumber: number } | null;
  onUpdateBookmarks: (bookmarks: Bookmark[]) => void;
  onUpdateLastRead: (surahNumber: number, ayahNumber: number) => void;
  onOpenKhatmPlanner: () => void;
}

export const QuranScreen: React.FC<QuranScreenProps> = ({
  settings,
  bookmarks,
  khatmPlan,
  lastRead,
  onUpdateBookmarks,
  onUpdateLastRead,
  onOpenKhatmPlanner,
}) => {
  const language = settings.language;
  const [activeTab, setActiveTab] = useState<'surah' | 'juz' | 'bookmarks'>('surah');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedQari, setSelectedQari] = useState('Mishary Rashid Alafasy');
  const [fontSizeAr, setFontSizeAr] = useState(settings.fontSizeArabic || 24);

  const filteredSurahs = SURAH_LIST.filter(
    (s) =>
      s.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nameAr.includes(searchQuery) ||
      s.number.toString() === searchQuery
  );

  const handleOpenSurah = (surah: Surah) => {
    setSelectedSurah(surah);
    onUpdateLastRead(surah.number, 1);
  };

  const handleToggleBookmark = (surah: Surah, ayahNumber: number) => {
    const existing = bookmarks.find(
      (b) => b.surahNumber === surah.number && b.ayahNumber === ayahNumber
    );

    if (existing) {
      const updated = bookmarks.filter((b) => b.id !== existing.id);
      onUpdateBookmarks(updated);
      Alert.alert('Bookmark Removed', `Surah ${surah.nameEn}, Ayah ${ayahNumber}`);
    } else {
      const newBm: Bookmark = {
        id: Date.now().toString(),
        surahNumber: surah.number,
        surahNameAr: surah.nameAr,
        surahNameEn: surah.nameEn,
        ayahNumber,
        timestamp: new Date().toLocaleDateString(),
      };
      onUpdateBookmarks([newBm, ...bookmarks]);
      Alert.alert('Bookmarked', `Saved Surah ${surah.nameEn}, Ayah ${ayahNumber}`);
    }
  };

  const currentVerses = selectedSurah ? getVersesForSurah(selectedSurah.number) : [];

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>Al-Quran Al-Kareem</Text>
        <TouchableOpacity style={styles.khatmBtn} onPress={onOpenKhatmPlanner} activeOpacity={0.8}>
          <Ionicons name="flag-sharp" size={14} color="#102A1C" style={{ marginRight: 4 }} />
          <Text style={styles.khatmBtnText}>{getTranslation(language, 'khatmPlanner')}</Text>
        </TouchableOpacity>
      </View>

      {/* Khatm Plan Banner if active */}
      {khatmPlan && (
        <View style={styles.khatmBanner}>
          <Ionicons name="book-sharp" size={18} color="#D4AF37" />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.khatmBannerTitle}>{khatmPlan.title}</Text>
            <Text style={styles.khatmBannerSub}>
              Goal: {khatmPlan.pagesPerDay} pages / day ({khatmPlan.targetDays} Days)
            </Text>
          </View>
        </View>
      )}

      {/* Search Input */}
      <View style={styles.searchBox}>
        <Ionicons name="search-sharp" size={18} color="#5C7A6D" style={{ marginRight: 8 }} />
        <TextInput
          style={styles.searchInput}
          placeholder={getTranslation(language, 'searchQuran')}
          placeholderTextColor="#5C7A6D"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color="#5C7A6D" />
          </TouchableOpacity>
        )}
      </View>

      {/* Navigation Tabs */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'surah' && styles.tabActive]}
          onPress={() => setActiveTab('surah')}
        >
          <Text style={[styles.tabText, activeTab === 'surah' && styles.tabTextActive]}>
            {getTranslation(language, 'surahs')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'juz' && styles.tabActive]}
          onPress={() => setActiveTab('juz')}
        >
          <Text style={[styles.tabText, activeTab === 'juz' && styles.tabTextActive]}>
            {getTranslation(language, 'juz')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'bookmarks' && styles.tabActive]}
          onPress={() => setActiveTab('bookmarks')}
        >
          <Text style={[styles.tabText, activeTab === 'bookmarks' && styles.tabTextActive]}>
            {getTranslation(language, 'bookmarks')} ({bookmarks.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 30 }}>
        {activeTab === 'surah' && (
          <View style={styles.listContainer}>
            {/* Last Read Resume Card */}
            {lastRead && (
              <TouchableOpacity
                style={styles.lastReadCard}
                onPress={() => {
                  const target = SURAH_LIST.find((s) => s.number === lastRead.surahNumber);
                  if (target) handleOpenSurah(target);
                }}
              >
                <Ionicons name="time-sharp" size={20} color="#D4AF37" />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <Text style={styles.lastReadLabel}>{getTranslation(language, 'lastRead')}</Text>
                  <Text style={styles.lastReadTitle}>
                    Surah {SURAH_LIST.find((s) => s.number === lastRead.surahNumber)?.nameEn}
                  </Text>
                </View>
                <Ionicons name="play-circle-sharp" size={24} color="#D4AF37" />
              </TouchableOpacity>
            )}

            {filteredSurahs.map((surah) => (
              <TouchableOpacity
                key={surah.number}
                style={styles.surahCard}
                onPress={() => handleOpenSurah(surah)}
                activeOpacity={0.8}
              >
                <View style={styles.numberBadge}>
                  <Text style={styles.numberText}>{surah.number}</Text>
                </View>

                <View style={styles.surahInfo}>
                  <Text style={styles.surahNameEn}>{surah.nameEn}</Text>
                  <Text style={styles.surahMeta}>
                    {surah.revelationType} • {surah.versesCount} Verses
                  </Text>
                </View>

                <Text style={styles.surahNameAr}>{surah.nameAr}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'juz' && (
          <View style={styles.listContainer}>
            {Array.from({ length: 30 }, (_, i) => i + 1).map((juzNum) => (
              <TouchableOpacity
                key={juzNum}
                style={styles.juzCard}
                onPress={() => {
                  const surah = SURAH_LIST.find((s) => s.juzStart === juzNum) || SURAH_LIST[0];
                  handleOpenSurah(surah);
                }}
              >
                <Ionicons name="book-sharp" size={20} color="#D4AF37" />
                <Text style={styles.juzTitle}>Juz {juzNum} (الجزء {juzNum})</Text>
                <Ionicons name="chevron-forward" size={18} color="#5C7A6D" style={{ marginLeft: 'auto' }} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {activeTab === 'bookmarks' && (
          <View style={styles.listContainer}>
            {bookmarks.length === 0 ? (
              <View style={styles.emptyBox}>
                <Ionicons name="bookmark-outline" size={40} color="#5C7A6D" />
                <Text style={styles.emptyText}>No bookmarks saved yet.</Text>
              </View>
            ) : (
              bookmarks.map((bm) => (
                <TouchableOpacity
                  key={bm.id}
                  style={styles.bookmarkCard}
                  onPress={() => {
                    const surah = SURAH_LIST.find((s) => s.number === bm.surahNumber);
                    if (surah) handleOpenSurah(surah);
                  }}
                >
                  <Ionicons name="bookmark" size={20} color="#D4AF37" />
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text style={styles.bmTitle}>
                      Surah {bm.surahNameEn} ({bm.surahNameAr}) - Ayah {bm.ayahNumber}
                    </Text>
                    <Text style={styles.bmDate}>{bm.timestamp}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#5C7A6D" />
                </TouchableOpacity>
              ))
            )}
          </View>
        )}
      </ScrollView>

      {/* Surah Verses Reader Modal */}
      {selectedSurah && (
        <Modal visible={true} animationType="slide" transparent={false}>
          <SafeAreaView style={styles.readerArea}>
            <View style={styles.readerHeader}>
              <TouchableOpacity onPress={() => setSelectedSurah(null)}>
                <Ionicons name="arrow-back-sharp" size={24} color="#D4AF37" />
              </TouchableOpacity>

              <View style={{ alignItems: 'center' }}>
                <Text style={styles.readerSurahAr}>{selectedSurah.nameAr}</Text>
                <Text style={styles.readerSurahEn}>
                  {selectedSurah.nameEn} ({selectedSurah.translationEn})
                </Text>
              </View>

              <TouchableOpacity onPress={() => setIsPlayingAudio(!isPlayingAudio)}>
                <Ionicons
                  name={isPlayingAudio ? 'pause-circle-sharp' : 'play-circle-sharp'}
                  size={28}
                  color="#D4AF37"
                />
              </TouchableOpacity>
            </View>

            {/* Font Size & Qari Bar */}
            <View style={styles.qariBar}>
              <Text style={styles.qariLabel}>Qari: {selectedQari}</Text>
              <View style={styles.fontControls}>
                <TouchableOpacity onPress={() => setFontSizeAr(Math.max(18, fontSizeAr - 2))}>
                  <Text style={styles.fontBtn}>A-</Text>
                </TouchableOpacity>
                <Text style={styles.fontVal}>{fontSizeAr}</Text>
                <TouchableOpacity onPress={() => setFontSizeAr(Math.min(36, fontSizeAr + 2))}>
                  <Text style={styles.fontBtn}>A+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <ScrollView style={styles.versesScroll} contentContainerStyle={{ paddingBottom: 40 }}>
              {selectedSurah.number !== 9 && (
                <Text style={[styles.bismillahText, { fontSize: fontSizeAr }]}>
                  بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                </Text>
              )}

              {currentVerses.map((verse) => {
                const isBookmarked = bookmarks.some(
                  (b) => b.surahNumber === selectedSurah.number && b.ayahNumber === verse.numberInSurah
                );

                return (
                  <View key={verse.numberInSurah} style={styles.verseBox}>
                    <View style={styles.verseTopRow}>
                      <View style={styles.ayahBadge}>
                        <Text style={styles.ayahBadgeText}>{verse.numberInSurah}</Text>
                      </View>

                      <TouchableOpacity
                        onPress={() => handleToggleBookmark(selectedSurah, verse.numberInSurah)}
                      >
                        <Ionicons
                          name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                          size={20}
                          color="#D4AF37"
                        />
                      </TouchableOpacity>
                    </View>

                    <Text style={[styles.verseArabic, { fontSize: fontSizeAr }]}>
                      {verse.textAr}
                    </Text>

                    {settings.showEnglish && (
                      <Text style={styles.verseTranslationEn}>{verse.translationEn}</Text>
                    )}

                    {settings.showUrdu && (
                      <Text style={styles.verseTranslationUr}>{verse.translationUr}</Text>
                    )}
                  </View>
                );
              })}
            </ScrollView>
          </SafeAreaView>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1A10',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  khatmBtn: {
    backgroundColor: '#D4AF37',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  khatmBtnText: {
    color: '#102A1C',
    fontSize: 11,
    fontWeight: '800',
  },
  khatmBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    marginHorizontal: 16,
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
  },
  khatmBannerTitle: {
    color: '#D4AF37',
    fontWeight: '700',
    fontSize: 13,
  },
  khatmBannerSub: {
    color: '#A2C2B5',
    fontSize: 11,
    marginTop: 2,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 14,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    paddingVertical: 10,
    fontSize: 14,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 8,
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
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  lastReadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#153323',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#D4AF37',
  },
  lastReadLabel: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '700',
  },
  lastReadTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 2,
  },
  surahCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
  },
  numberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  numberText: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: '800',
  },
  surahInfo: {
    flex: 1,
  },
  surahNameEn: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  surahMeta: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 2,
  },
  surahNameAr: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: '800',
  },
  juzCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  juzTitle: {
    color: '#E0EAE3',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 12,
  },
  bookmarkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10241A',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  bmTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  bmDate: {
    color: '#8EA89C',
    fontSize: 11,
    marginTop: 2,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: '#8EA89C',
    marginTop: 10,
  },
  readerArea: {
    flex: 1,
    backgroundColor: '#0A1A10',
  },
  readerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.15)',
  },
  readerSurahAr: {
    color: '#D4AF37',
    fontSize: 20,
    fontWeight: '800',
  },
  readerSurahEn: {
    color: '#A2C2B5',
    fontSize: 12,
  },
  qariBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#10241A',
  },
  qariLabel: {
    color: '#8EA89C',
    fontSize: 12,
  },
  fontControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  fontBtn: {
    color: '#D4AF37',
    fontSize: 14,
    fontWeight: '800',
  },
  fontVal: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  versesScroll: {
    flex: 1,
    paddingHorizontal: 20,
  },
  bismillahText: {
    color: '#D4AF37',
    textAlign: 'center',
    marginVertical: 16,
  },
  verseBox: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(212, 175, 55, 0.1)',
  },
  verseTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  ayahBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ayahBadgeText: {
    color: '#D4AF37',
    fontSize: 11,
    fontWeight: '800',
  },
  verseArabic: {
    color: '#FFFFFF',
    textAlign: 'right',
    lineHeight: 42,
    marginVertical: 6,
  },
  verseTranslationEn: {
    color: '#D1E0D8',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  verseTranslationUr: {
    color: '#D4AF37',
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'right',
    marginTop: 6,
  },
});
