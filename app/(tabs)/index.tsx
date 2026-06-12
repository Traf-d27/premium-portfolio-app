import React from 'react';
import { StyleSheet, View, Text, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { usePortfolioStore } from '../../src/store/usePortfolioStore';
import { Image } from 'expo-image';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Colors } from '../../src/constants/Colors';
import { Spacing, Radius } from '../../src/constants/Spacing';
import { PrimaryButton, SecondaryButton } from '../../src/components/Buttons';
import { GlassCard } from '../../src/components/GlassCard';
import { SectionHeader } from '../../src/components/Typography';
import { AnimatedBadge } from '../../src/components/Chips';
import { SocialButton } from '../../src/components/SocialButton';
import { Mail } from 'lucide-react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();
  const { hasDownloadedResume, markResumeAsDownloaded } = usePortfolioStore();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Animated.View entering={FadeInDown.duration(600).springify()}>
        <GlassCard style={styles.heroCard}>
          <View style={styles.profileRow}>
            <Image 
              source={{ uri: 'https://github.com/expo.png' }} 
              style={styles.avatar} 
            />
            <View style={styles.titleContainer}>
              <Text style={styles.name}>Alex Developer</Text>
              <Text style={styles.role}>Full-Stack & Mobile Engineer</Text>
              <AnimatedBadge text="Available for Fall 2026 Internships" />
            </View>
          </View>
          <Text style={styles.bio}>
            I build high-performance mobile and web applications. Passionate about React Native, Python, and scalable architecture.
          </Text>
          <View style={styles.actionRow}>
            <PrimaryButton title="View Projects" style={styles.btn} onPress={() => router.push('/projects')} />
            <SecondaryButton 
              title={hasDownloadedResume ? "Downloaded" : "Resume"} 
              style={styles.btn} 
              onPress={() => {
                markResumeAsDownloaded();
                Alert.alert('Resume Downloaded', 'The PDF has been saved to your device.');
              }} 
            />
          </View>
          <View style={styles.socialRow}>
            <SocialButton url="https://github.com">
              <FontAwesome name="github" color={Colors.textSecondary} size={20} />
            </SocialButton>
            <SocialButton url="https://linkedin.com">
              <FontAwesome name="linkedin" color={Colors.textSecondary} size={20} />
            </SocialButton>
            <SocialButton url="mailto:alex.dev@example.com">
              <Mail color={Colors.textSecondary} size={20} />
            </SocialButton>
          </View>
        </GlassCard>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(300).duration(600).springify()}>
        <SectionHeader title="Quick Stats" />
        <View style={styles.statsGrid}>
          <GlassCard style={styles.statCard}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </GlassCard>
          <GlassCard style={styles.statCard}>
            <Text style={styles.statNumber}>1.2k</Text>
            <Text style={styles.statLabel}>Commits</Text>
          </GlassCard>
          <GlassCard style={styles.statCard}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Certs</Text>
          </GlassCard>
          <GlassCard style={styles.statCard}>
            <Text style={styles.statNumber}>3.85</Text>
            <Text style={styles.statLabel}>GPA</Text>
          </GlassCard>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
  },
  heroCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    backgroundColor: Colors.card,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: Radius.full,
    marginRight: Spacing.md,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  bio: {
    fontSize: 16,
    color: Colors.textPrimary,
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },

  actionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  btn: {
    flex: 1,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  statCard: {
    width: '47%',
    padding: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
