import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { X } from 'lucide-react-native';
import { Colors } from '../../src/constants/Colors';
import { Spacing, Radius } from '../../src/constants/Spacing';
import { ProjectsData } from '../../src/constants/ProjectsData';
import { PrimaryButton, SecondaryButton } from '../../src/components/Buttons';
import { GlassCard } from '../../src/components/GlassCard';
import { TechChip } from '../../src/components/Chips';
import { SectionHeader } from '../../src/components/Typography';

import Animated, { useSharedValue, useAnimatedScrollHandler, useAnimatedStyle, interpolate, Extrapolation } from 'react-native-reanimated';

export default function ProjectDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const project = ProjectsData.find(p => p.id === id) || ProjectsData[0];

  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const animatedHeroStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [-100, 0, 300],
            [-50, 0, 150],
            Extrapolation.CLAMP
          )
        },
        {
          scale: interpolate(
            scrollY.value,
            [-100, 0],
            [1.5, 1],
            Extrapolation.CLAMP
          )
        }
      ]
    };
  });

  return (
    <View style={styles.container}>
      <Animated.ScrollView 
        contentContainerStyle={styles.scrollContent} 
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        bounces={true}
      >
        <View style={styles.heroContainer}>
          <Animated.View style={[StyleSheet.absoluteFill, animatedHeroStyle]}>
            <Image source={{ uri: project.imageUrl }} style={styles.heroImage} contentFit="cover" />
          </Animated.View>
          <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
            <X color={Colors.textPrimary} size={24} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{project.title}</Text>
          <View style={styles.techRow}>
            {project.techStack.map(tech => (
              <TechChip key={tech} text={tech} />
            ))}
          </View>

          <GlassCard style={styles.sectionCard}>
            <SectionHeader title="Overview" style={{ marginBottom: Spacing.sm }} />
            <Text style={styles.bodyText}>{project.description}</Text>
          </GlassCard>

          <GlassCard style={styles.sectionCard}>
            <SectionHeader title="The Challenge" style={{ marginBottom: Spacing.sm }} />
            <Text style={styles.bodyText}>
              Building a scalable solution required optimizing performance while maintaining a smooth user experience. We focused on memory management and fast API response times.
            </Text>
          </GlassCard>

          <GlassCard style={styles.sectionCard}>
            <SectionHeader title="Impact" style={{ marginBottom: Spacing.sm }} />
            <Text style={styles.bodyText}>
              • 50% increase in load speed{'\n'}
              • 10k+ active users within first week{'\n'}
              • 99.9% uptime achieved
            </Text>
          </GlassCard>
        </View>
      </Animated.ScrollView>

      <View style={styles.actionFooter}>
        <PrimaryButton title="View Code" style={styles.footerBtn} />
        <SecondaryButton title="Live Demo" style={styles.footerBtn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingBottom: Spacing.huge * 2 },
  heroContainer: { position: 'relative', width: '100%', height: 300 },
  heroImage: { width: '100%', height: '100%' },
  closeBtn: {
    position: 'absolute',
    top: Spacing.xl,
    right: Spacing.lg,
    width: 40, height: 40,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center', justifyContent: 'center'
  },
  content: { padding: Spacing.lg, marginTop: -Spacing.xl },
  title: { fontSize: 28, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.md },
  techRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.xl },
  chip: { backgroundColor: Colors.border, borderRadius: Radius.sm, paddingHorizontal: 10, paddingVertical: 4 },
  chipText: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
  sectionCard: { padding: Spacing.lg, marginBottom: Spacing.lg, backgroundColor: Colors.card },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: Colors.textPrimary, marginBottom: Spacing.sm },
  bodyText: { fontSize: 15, color: Colors.textSecondary, lineHeight: 24 },
  actionFooter: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: Spacing.lg, backgroundColor: Colors.background,
    borderTopWidth: 1, borderTopColor: Colors.border,
    flexDirection: 'row', gap: Spacing.md
  },
  footerBtn: { flex: 1 }
});
