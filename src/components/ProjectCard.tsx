import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { GlassCard } from './GlassCard';
import { TechChip } from './Chips';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptic from 'expo-haptics';
import { Colors } from '../constants/Colors';
import { Radius } from '../constants/Spacing';

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
}

interface ProjectCardProps {
  project: Project;
  onPress: () => void;
  index?: number;
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onPress, index = 0 }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 10, stiffness: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    Haptic.impactAsync(Haptic.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedTouchableOpacity
      activeOpacity={0.9}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[styles.wrapper, animatedStyle]}
      accessibilityRole="button"
      accessibilityLabel={`View details for project ${project.title}`}
    >
      <GlassCard style={styles.cardContainer}>
        <Image 
          source={{ uri: project.imageUrl }} 
          style={styles.heroImage} 
          contentFit="cover"
          transition={300}
        />
        <View style={styles.contentPadding}>
          <Text style={styles.titleText}>{project.title}</Text>
          <Text style={styles.descriptionText} numberOfLines={2}>
            {project.description}
          </Text>
          <View style={styles.techRow}>
            {project.techStack.slice(0, 3).map((tech) => (
              <TechChip key={tech} text={tech} />
            ))}
          </View>
        </View>
      </GlassCard>
    </AnimatedTouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 20,
    width: '100%',
  },
  cardContainer: {
    backgroundColor: 'rgba(24, 24, 27, 0.5)',
  },
  heroImage: {
    height: 180,
    width: '100%',
  },
  contentPadding: {
    padding: 16,
  },
  titleText: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 6,
  },
  descriptionText: {
    color: Colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: Colors.border,
    borderRadius: Radius.sm,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  chipText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '500',
  },
});
