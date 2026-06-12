import React from 'react';
import { Text, StyleSheet, TextProps } from 'react-native';
import { Colors } from '../constants/Colors';
import { Spacing } from '../constants/Spacing';

interface SectionHeaderProps extends TextProps {
  title: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, style, ...props }) => {
  return (
    <Text style={[styles.header, style]} {...props}>
      {title}
    </Text>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
});
