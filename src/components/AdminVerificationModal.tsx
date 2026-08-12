import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  TextInput,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AdminContentRecord, Language } from '../types';

interface AdminVerificationModalProps {
  visible: boolean;
  onClose: () => void;
  language: Language;
}

const INITIAL_AUDIT_RECORDS: AdminContentRecord[] = [
  {
    id: 'audit_1',
    title: 'Surah Al-Fatihah Arabic & English Translation',
    contentType: 'quran_translation',
    sourceVerified: true,
    verificationSource: 'King Fahd Glorious Quran Printing Complex (Madinah)',
    status: 'verified',
    lastReviewedBy: 'Dr. Ahmad - Senior Islamic Scholar',
    reviewedDate: '2025-02-01',
  },
  {
    id: 'audit_2',
    title: 'Morning Adhkar - Sayyid al-Istighfar Text',
    contentType: 'adhkar_text',
    sourceVerified: true,
    verificationSource: 'Sahih Al-Bukhari 7/150 (Hisn al-Muslim)',
    status: 'verified',
    lastReviewedBy: 'Sh. Hafiz Usama - Hadith Specialist',
    reviewedDate: '2025-02-05',
  },
  {
    id: 'audit_3',
    title: 'Surah Al-Mulk Verses 1-30 Urdu Translation Review',
    contentType: 'quran_translation',
    sourceVerified: false,
    verificationSource: 'Pending Verification - Al-Tafseer Al-Muyassar',
    status: 'pending_review',
    lastReviewedBy: 'Pending Human Verification',
    reviewedDate: '2025-02-10',
  },
];

export const AdminVerificationModal: React.FC<AdminVerificationModalProps> = ({
  visible,
  onClose,
}) => {
  const [records, setRecords] = useState<AdminContentRecord[]>(INITIAL_AUDIT_RECORDS);
  const [reportNote, setReportNote] = useState('');

  const handleApprove = (id: string) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: 'verified',
              sourceVerified: true,
              lastReviewedBy: 'Admin Scholar - Verification Passed',
              reviewedDate: new Date().toISOString().split('T')[0],
            }
          : r
      )
    );
    Alert.alert('Content Verified', 'Status updated to Verified by Islamic Content Reviewer.');
  };

  const handleFlag = (id: string) => {
    setRecords((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: 'flagged',
              sourceVerified: false,
              lastReviewedBy: 'Scholar Panel Flagged',
              reviewedDate: new Date().toISOString().split('T')[0],
            }
          : r
      )
    );
    Alert.alert('Flagged for Human Review', 'This content item has been flagged for detailed scholar review.');
  };

  const handleSubmitAuditReport = () => {
    if (!reportNote.trim()) {
      Alert.alert('Empty Note', 'Please provide notes regarding the content verification.');
      return;
    }
    Alert.alert('Report Submitted', 'Your religious content verification report has been logged successfully.');
    setReportNote('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Ionicons name="shield-checkmark-sharp" size={22} color="#D4AF37" />
            <Text style={styles.headerTitle}>Religious Content Verification Panel</Text>
          </View>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color="#D4AF37" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={styles.mandateBanner}>
            <Ionicons name="information-circle-sharp" size={18} color="#D4AF37" style={{ marginRight: 8 }} />
            <Text style={styles.mandateText}>
              Mandatory Review Process: All Quranic text, translations, and Adhkar are cross-referenced with accredited Islamic institutions (King Fahd Complex, Sahih Bukhari/Muslim).
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Content Verification Audit Logs</Text>

          {records.map((r) => {
            const isVerified = r.status === 'verified';
            const isFlagged = r.status === 'flagged';

            return (
              <View key={r.id} style={styles.recordCard}>
                <View style={styles.recordHeader}>
                  <Text style={styles.recordTitle}>{r.title}</Text>
                  <View
                    style={[
                      styles.statusBadge,
                      isVerified && styles.badgeVerified,
                      isFlagged && styles.badgeFlagged,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        isVerified && styles.badgeTextVerified,
                        isFlagged && styles.badgeTextFlagged,
                      ]}
                    >
                      {r.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                <Text style={styles.sourceText}>Source: {r.verificationSource}</Text>
                <Text style={styles.reviewerText}>Reviewer: {r.lastReviewedBy} ({r.reviewedDate})</Text>

                <View style={styles.actionRow}>
                  {!isVerified && (
                    <TouchableOpacity
                      style={styles.approveBtn}
                      onPress={() => handleApprove(r.id)}
                    >
                      <Ionicons name="checkmark-sharp" size={14} color="#102A1C" style={{ marginRight: 4 }} />
                      <Text style={styles.approveBtnText}>Approve Verification</Text>
                    </TouchableOpacity>
                  )}
                  {!isFlagged && (
                    <TouchableOpacity
                      style={styles.flagBtn}
                      onPress={() => handleFlag(r.id)}
                    >
                      <Ionicons name="flag-sharp" size={14} color="#FF6B6B" style={{ marginRight: 4 }} />
                      <Text style={styles.flagBtnText}>Flag for Scholar</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}

          <Text style={styles.sectionTitle}>Submit Content Audit Note</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={3}
            placeholder="Enter Surah/Ayah or Adhkar citation feedback for verification team..."
            placeholderTextColor="#5C7A6D"
            value={reportNote}
            onChangeText={setReportNote}
          />
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmitAuditReport}>
            <Text style={styles.submitBtnText}>Submit Verification Log</Text>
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '800',
    marginLeft: 8,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  mandateBanner: {
    flexDirection: 'row',
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
    marginBottom: 20,
  },
  mandateText: {
    color: '#E0EAE3',
    fontSize: 12,
    flex: 1,
    lineHeight: 18,
  },
  sectionTitle: {
    color: '#D4AF37',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
  },
  recordCard: {
    backgroundColor: '#10241A',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  recordTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    backgroundColor: 'rgba(255, 193, 7, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeVerified: {
    backgroundColor: 'rgba(80, 200, 120, 0.2)',
  },
  badgeFlagged: {
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
  },
  badgeText: {
    color: '#FFC107',
    fontSize: 10,
    fontWeight: '800',
  },
  badgeTextVerified: {
    color: '#50C878',
  },
  badgeTextFlagged: {
    color: '#FF6B6B',
  },
  sourceText: {
    color: '#B0C9BD',
    fontSize: 12,
    marginTop: 4,
  },
  reviewerText: {
    color: '#7FA899',
    fontSize: 11,
    marginTop: 2,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 8,
  },
  approveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D4AF37',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  approveBtnText: {
    color: '#102A1C',
    fontSize: 11,
    fontWeight: '800',
  },
  flagBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 107, 107, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  flagBtnText: {
    color: '#FF6B6B',
    fontSize: 11,
    fontWeight: '700',
  },
  textArea: {
    backgroundColor: '#10241A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    padding: 12,
    color: '#FFFFFF',
    fontSize: 13,
    minHeight: 80,
    marginTop: 8,
  },
  submitBtn: {
    backgroundColor: '#D4AF37',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  submitBtnText: {
    color: '#102A1C',
    fontWeight: '800',
    fontSize: 14,
  },
});
