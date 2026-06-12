import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps, ActivityIndicator } from 'react-native';
import { Colors } from '../constants/Colors';
import { Spacing, Radius } from '../constants/Spacing';
import * as Haptic from 'expo-haptics';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  loading?: boolean;
}

export const PrimaryButton: React.FC<ButtonProps> = ({ title, loading, style, ...props }) => {
  const handlePress = (e: any) => {
    Haptic.impactAsync(Haptic.ImpactFeedbackStyle.Light);
    if (props.onPress) props.onPress(e);
  };
  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      {...props} 
      onPress={handlePress} 
      style={[styles.primary, style]}
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel || title}
    >
      {loading ? <ActivityIndicator color={Colors.textPrimary} /> : <Text style={styles.primaryText}>{title}</Text>}
    </TouchableOpacity>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({ title, loading, style, ...props }) => {
  const handlePress = (e: any) => {
    Haptic.impactAsync(Haptic.ImpactFeedbackStyle.Light);
    if (props.onPress) props.onPress(e);
  };
  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      {...props} 
      onPress={handlePress} 
      style={[styles.secondary, style]}
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel || title}
    >
      {loading ? <ActivityIndicator color={Colors.textPrimary} /> : <Text style={styles.secondaryText}>{title}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  primary: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  secondary: {
    backgroundColor: 'transparent',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
});
