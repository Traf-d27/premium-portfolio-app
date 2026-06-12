import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withDelay 
} from 'react-native-reanimated';
import { Colors } from '../constants/Colors';

interface SkillCardProps {
  skillName: string;
  proficiency: number; // Value between 0 and 1
  delay?: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({ 
  skillName, 
  proficiency, 
  delay = 200 
}) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay, 
      withSpring(proficiency, { damping: 15, stiffness: 90 })
    );
  }, [proficiency, delay]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progress.value * 100}%`,
    };
  });

  return (
    <View style={styles.container}>
      <View style={styles.textRow}>
        <Text style={styles.skillLabel}>{skillName}</Text>
        <Text style={styles.percentageLabel}>{Math.round(proficiency * 100)}%</Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, animatedStyle]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  textRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  skillLabel: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '500',
  },
  percentageLabel: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  track: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
});
