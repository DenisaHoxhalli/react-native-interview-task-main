import React from 'react';
import {
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

interface FilterChipsProps {
  filters: string[];
  selectedFilters: string[];
  onToggleFilter: (filter: string) => void;
}

function FilterChips({ filters, selectedFilters, onToggleFilter }: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {filters.map((filter) => {
        const isSelected = selectedFilters.includes(filter);
        return (
          <TouchableOpacity
            key={filter}
            style={[styles.chip, isSelected && styles.chipSelected]}
            onPress={() => onToggleFilter(filter)}
            activeOpacity={0.7}
          >
            <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
              #{filter}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 1,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginRight: 2,
  },
  chipSelected: {
    backgroundColor: '#4DB6AC',
    borderColor: '#4DB6AC',
  },
  chipText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  chipTextSelected: {
    fontWeight: '600',
  },
});

export default FilterChips;