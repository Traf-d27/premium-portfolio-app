import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { Colors } from '../../src/constants/Colors';
import { Spacing } from '../../src/constants/Spacing';
import { SkillCard } from '../../src/components/SkillCard';
import { GlassCard } from '../../src/components/GlassCard';
import { SectionHeader } from '../../src/components/Typography';

export default function SkillsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SectionHeader title="Technical Skills" style={{ fontSize: 28, marginBottom: Spacing.xl }} />
      
      <GlassCard style={styles.sectionCard}>
        <SectionHeader title="Frontend & Mobile" style={styles.sectionTitle} />
        <SkillCard skillName="React Native" proficiency={0.95} delay={100} />
        <SkillCard skillName="React.js" proficiency={0.90} delay={200} />
        <SkillCard skillName="TypeScript" proficiency={0.85} delay={300} />
      </GlassCard>

      <GlassCard style={styles.sectionCard}>
        <SectionHeader title="Backend" style={styles.sectionTitle} />
        <SkillCard skillName="Node.js" proficiency={0.80} delay={400} />
        <SkillCard skillName="Python (FastAPI)" proficiency={0.75} delay={500} />
        <SkillCard skillName="Java" proficiency={0.85} delay={600} />
      </GlassCard>

      <GlassCard style={styles.sectionCard}>
        <SectionHeader title="Database & Cloud" style={styles.sectionTitle} />
        <SkillCard skillName="PostgreSQL" proficiency={0.80} delay={700} />
        <SkillCard skillName="Firebase" proficiency={0.85} delay={800} />
        <SkillCard skillName="AWS EC2 / S3" proficiency={0.65} delay={900} />
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
  headerTitle: { fontSize: 28, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.xl },
  sectionCard: { padding: Spacing.lg, marginBottom: Spacing.xl, backgroundColor: Colors.card },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: Colors.textPrimary, marginBottom: Spacing.lg }
});
