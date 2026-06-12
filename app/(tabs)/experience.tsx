import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { Colors } from '../../src/constants/Colors';
import { Spacing } from '../../src/constants/Spacing';
import { TimelineCard, TimelineEvent } from '../../src/components/TimelineCard';
import { SectionHeader } from '../../src/components/Typography';

const ExperienceData: TimelineEvent[] = [
  {
    id: '1',
    role: 'Software Engineer Intern',
    company: 'Tech Innovations Inc',
    duration: 'May 2025 - Aug 2025',
    points: [
      'Developed and shipped a core feature in React Native that increased user retention by 15%.',
      'Optimized backend API calls using Node.js and Redis, reducing load times by 30%.',
      'Collaborated with a cross-functional team of designers and engineers.'
    ]
  },
  {
    id: '2',
    role: 'Full-Stack Developer (Freelance)',
    company: 'Startup Solutions',
    duration: 'Jan 2025 - Present',
    points: [
      'Built 3 scalable web applications for local businesses using React and Firebase.',
      'Implemented secure authentication pipelines and payment integrations.'
    ]
  },
  {
    id: '3',
    role: 'CS Undergrad & Hackathon Winner',
    company: 'State University',
    duration: 'Aug 2022 - Expected 2026',
    points: [
      'Maintained a 3.85 GPA with coursework in Data Structures, Algorithms, and Distributed Systems.',
      'Won 1st place out of 50 teams at HackTheFuture 2024.'
    ]
  }
];

export default function ExperienceScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SectionHeader title="Experience" style={{ fontSize: 28, marginBottom: Spacing.xl }} />
      <View style={styles.timelineWrapper}>
        {ExperienceData.map((evt, idx) => (
          <TimelineCard 
            key={evt.id} 
            event={evt} 
            isLast={idx === ExperienceData.length - 1} 
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
  headerTitle: { fontSize: 28, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.xl },
  timelineWrapper: { paddingTop: Spacing.md }
});
