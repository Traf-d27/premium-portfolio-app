import React, { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors } from '../constants/Colors';
import { Radius } from '../constants/Spacing';

interface GlassCardProps {
  children: ReactNode;
  intensity?: number;
  style?: ViewStyle | ViewStyle[];
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  intensity = 20, 
  style 
}) => {
  if (Platform.OS === 'ios') {
    return (
      <BlurView intensity={intensity} tint="dark" style={[styles.card, styles.iosBlur, style]}>
        {children}
      </BlurView>
    );
  }

  // Android fallback for optimal rendering performance without GPU overhead
  return (
    <View style={[styles.card, styles.androidFallback, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  iosBlur: {
    backgroundColor: 'rgba(24, 24, 27, 0.4)',
  },
  androidFallback: {
    backgroundColor: Colors.card,
    elevation: 4,
  },
});
