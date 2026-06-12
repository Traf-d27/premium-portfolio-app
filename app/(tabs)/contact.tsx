import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text, TextInput, Alert } from 'react-native';
import { Colors } from '../../src/constants/Colors';
import { Spacing, Radius } from '../../src/constants/Spacing';
import { GlassCard } from '../../src/components/GlassCard';
import { PrimaryButton } from '../../src/components/Buttons';
import { Chatbot } from '../../src/components/Chatbot';
import { MapPin, Mail, Phone } from 'lucide-react-native';
import { SectionHeader } from '../../src/components/Typography';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Please fill out all fields.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Message Sent!', 'Thanks for reaching out. I will get back to you shortly.');
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SectionHeader title="Get In Touch" style={{ fontSize: 28, marginBottom: Spacing.lg }} />
      
      <GlassCard style={styles.statusCard}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>Current Availability: Open to Interview</Text>
      </GlassCard>

      <View style={styles.infoRow}>
        <View style={styles.infoItem}>
          <MapPin color={Colors.primary} size={20} />
          <Text style={styles.infoText}>San Francisco, CA</Text>
        </View>
        <View style={styles.infoItem}>
          <Mail color={Colors.primary} size={20} />
          <Text style={styles.infoText}>alex.dev@example.com</Text>
        </View>
        <View style={styles.infoItem}>
          <Phone color={Colors.primary} size={20} />
          <Text style={styles.infoText}>+1 (555) 123-4567</Text>
        </View>
      </View>

      <GlassCard style={styles.formCard}>
        <Text style={styles.label}>Name</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Sarah Recruiter" 
          placeholderTextColor={Colors.textSecondary}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput 
          style={styles.input} 
          placeholder="sarah@company.com" 
          placeholderTextColor={Colors.textSecondary}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Message</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          placeholder="I'd love to chat about a role at..." 
          placeholderTextColor={Colors.textSecondary}
          multiline
          numberOfLines={4}
          value={message}
          onChangeText={setMessage}
        />

        <PrimaryButton title="Send Message" loading={loading} onPress={handleSend} style={styles.sendBtn} />
      </GlassCard>

      <SectionHeader title="Or Chat with AI" style={{ fontSize: 24, marginTop: Spacing.xl }} />
      <Chatbot />
      <View style={{ height: Spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
  headerTitle: { fontSize: 28, fontWeight: '700', color: Colors.textPrimary, marginBottom: Spacing.lg },
  statusCard: {
    flexDirection: 'row', alignItems: 'center',
    padding: Spacing.md, marginBottom: Spacing.xl,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderColor: Colors.success,
  },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.success, marginRight: Spacing.sm },
  statusText: { color: Colors.success, fontWeight: '600', fontSize: 14 },
  infoRow: { marginBottom: Spacing.xl, gap: Spacing.md },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  infoText: { color: Colors.textSecondary, fontSize: 15 },
  formCard: { padding: Spacing.lg, backgroundColor: Colors.card },
  label: { color: Colors.textPrimary, fontSize: 14, fontWeight: '500', marginBottom: Spacing.xs },
  input: {
    backgroundColor: Colors.background,
    borderWidth: 1, borderColor: Colors.border,
    borderRadius: Radius.sm,
    padding: Spacing.md,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  sendBtn: { marginTop: Spacing.sm },
});
