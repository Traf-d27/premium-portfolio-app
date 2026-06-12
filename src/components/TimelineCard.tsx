import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';
import { Spacing } from '../constants/Spacing';
import { GlassCard } from './GlassCard';

export interface TimelineEvent {
  id: string;
  role: string;
  company: string;
  duration: string;
  points: string[];
}

export const TimelineCard: React.FC<{ event: TimelineEvent, isLast?: boolean }> = ({ event, isLast }) => {
  return (
    <View style={styles.container}>
      <View style={styles.lineColumn}>
        <View style={styles.dot} />
        {!isLast && <View style={styles.line} />}
      </View>
      <View style={styles.cardColumn}>
        <GlassCard style={styles.card}>
          <Text style={styles.role}>{event.role}</Text>
          <Text style={styles.company}>{event.company} • {event.duration}</Text>
          <View style={styles.pointsContainer}>
            {event.points.map((pt, i) => (
              <Text key={i} style={styles.point}>• {pt}</Text>
            ))}
          </View>
        </GlassCard>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  lineColumn: {
    width: 30,
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
    marginTop: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.background,
    zIndex: 2,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: Colors.border,
    marginTop: -8, // tuck behind dot
    zIndex: 1,
  },
  cardColumn: {
    flex: 1,
    paddingBottom: Spacing.lg,
  },
  card: {
    padding: Spacing.lg,
    backgroundColor: 'rgba(24, 24, 27, 0.4)',
  },
  role: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
    marginBottom: Spacing.sm,
  },
  pointsContainer: {
    marginTop: Spacing.sm,
  },
  point: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 4,
  },
});
