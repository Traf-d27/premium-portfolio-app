import React from 'react';
import { TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { Colors } from '../constants/Colors';
import { Spacing, Radius } from '../constants/Spacing';
import * as Haptic from 'expo-haptics';

export const SocialButton: React.FC<{ url: string; children: React.ReactNode }> = ({ url, children }) => {
  const handlePress = () => {
    Haptic.impactAsync(Haptic.ImpactFeedbackStyle.Light);
    Linking.openURL(url);
  };

  return (
    <TouchableOpacity 
      style={styles.button} 
      activeOpacity={0.7} 
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`Visit ${url}`}
    >
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
