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
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Language } from '../types';
import { getTranslation } from '../constants/languages';

interface PaywallModalProps {
  visible: boolean;
  onClose: () => void;
  onSubscribeSuccess: () => void;
  language: Language;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({
  visible,
  onClose,
  onSubscribeSuccess,
  language,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual' | 'lifetime'>('annual');

  const plans = [
    {
      id: 'monthly',
      title: 'Monthly Pass',
      price: '$4.99 / month',
      badge: 'Flexible',
      desc: 'Billed monthly. Cancel anytime.',
    },
    {
      id: 'annual',
      title: 'Annual Pass',
      price: '$29.99 / year',
      badge: 'BEST VALUE - SAVE 50%',
      desc: 'Equivalent to $2.49/mo. Includes 7-Day Free Trial!',
    },
    {
      id: 'lifetime',
      title: 'Lifetime Access',
      price: '$59.99 one-time',
      badge: 'PERPETUAL',
      desc: 'Pay once, enjoy Deen Companion Pro forever.',
    },
  ];

  const features = [
    'Complete Offline Recitation Audio Downloads',
    'Advanced Khatm Quran Progress Analytics',
    'High Precision Qibla Calibration',
    'Custom Adhan & Prayer Notification Sounds',
    'Family Profile Syncing & Multi-device Support',
    'Ad-free Peaceful Experience Always',
  ];

  const handleSubscribe = () => {
    Alert.alert(
      '7-Day Trial Activated!',
      'Welcome to Deen Companion Pro. Enjoy all premium spiritual features.',
      [
        {
          text: 'Bismillah',
          onPress: () => {
            onSubscribeSuccess();
            onClose();
          },
        },
      ]
    );
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color="#D4AF37" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.body} contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={styles.heroSection}>
            <View style={styles.crownIconBox}>
              <Ionicons name="sparkles" size={32} color="#102A1C" />
            </View>
            <Text style={styles.title}>{getTranslation(language, 'proSubscription')}</Text>
            <Text style={styles.subtitle}>
              Elevate your daily worship with Pro tools, offline audio, and advanced Khatm planner.
            </Text>
          </View>

          {/* Features List */}
          <View style={styles.featureBox}>
            {features.map((feat, idx) => (
              <View key={idx} style={styles.featureRow}>
                <Ionicons name="checkmark-circle-sharp" size={18} color="#D4AF37" style={{ marginRight: 10 }} />
                <Text style={styles.featureText}>{feat}</Text>
              </View>
            ))}
          </View>

          {/* Pricing Options */}
          <Text style={styles.choosePlanTitle}>Select Plan:</Text>
          {plans.map((p) => {
            const isSelected = selectedPlan === p.id;
            return (
              <TouchableOpacity
                key={p.id}
                style={[styles.planCard, isSelected && styles.planCardSelected]}
                onPress={() => setSelectedPlan(p.id as any)}
                activeOpacity={0.8}
              >
                <View style={styles.planHeader}>
                  <Text style={styles.planTitle}>{p.title}</Text>
                  <View style={[styles.badge, isSelected && styles.badgeSelected]}>
                    <Text style={[styles.badgeText, isSelected && styles.badgeTextSelected]}>
                      {p.badge}
                    </Text>
                  </View>
                </View>

                <Text style={styles.planPrice}>{p.price}</Text>
                <Text style={styles.planDesc}>{p.desc}</Text>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity style={styles.ctaBtn} onPress={handleSubscribe} activeOpacity={0.85}>
            <Text style={styles.ctaBtnText}>Start 7-Day Free Trial</Text>
          </TouchableOpacity>

          <Text style={styles.guaranteeText}>
            No commitment. Cancel anytime in App Store or Play Store settings.
          </Text>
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
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'flex-end',
  },
  closeBtn: {
    padding: 6,
  },
  body: {
    paddingHorizontal: 20,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  crownIconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: '#D4AF37',
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#A2C2B5',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 20,
  },
  featureBox: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.15)',
    marginBottom: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  featureText: {
    color: '#E0EAE3',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  choosePlanTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  planCard: {
    backgroundColor: '#10241A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
  },
  planCardSelected: {
    borderColor: '#D4AF37',
    backgroundColor: '#153323',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  badge: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeSelected: {
    backgroundColor: '#D4AF37',
  },
  badgeText: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: '800',
  },
  badgeTextSelected: {
    color: '#102A1C',
  },
  planPrice: {
    color: '#D4AF37',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 6,
  },
  planDesc: {
    color: '#8EA89C',
    fontSize: 12,
    marginTop: 2,
  },
  ctaBtn: {
    backgroundColor: '#D4AF37',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  ctaBtnText: {
    color: '#102A1C',
    fontSize: 17,
    fontWeight: '800',
  },
  guaranteeText: {
    color: '#7FA899',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 12,
  },
});
