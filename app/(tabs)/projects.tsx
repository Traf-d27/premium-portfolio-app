import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Text } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { Colors } from '../../src/constants/Colors';
import { Spacing, Radius } from '../../src/constants/Spacing';
import { ProjectCard } from '../../src/components/ProjectCard';
import { ProjectsData, ProjectCategories } from '../../src/constants/ProjectsData';
import { usePortfolioStore } from '../../src/store/usePortfolioStore';

export default function ProjectsScreen() {
  const router = useRouter();
  const { activeProjectFilter, setFilter } = usePortfolioStore();

  const filteredProjects = activeProjectFilter === 'All' 
    ? ProjectsData 
    : ProjectsData.filter(p => p.category === activeProjectFilter || activeProjectFilter === 'Featured');

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {ProjectCategories.map((cat) => (
            <TouchableOpacity 
              key={cat} 
              onPress={() => setFilter(cat)}
              style={[styles.filterChip, activeProjectFilter === cat && styles.filterChipActive]}
            >
              <Text style={[styles.filterText, activeProjectFilter === cat && styles.filterTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      
      <View style={{ flex: 1 }}>
        <FlashList
          data={filteredProjects}
          // @ts-ignore: estimatedItemSize is required by FlashList but typings may mismatch
          estimatedItemSize={250}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item, index }) => (
            <ProjectCard 
              project={item} 
              onPress={() => router.push(`/project/${item.id}`)} 
              index={index}
            />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  filterContainer: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  filterScroll: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.textPrimary,
  },
  listContent: {
    padding: Spacing.lg,
  },
});
