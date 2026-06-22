import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import type {MenuCategory} from '../../data/menu';
import {colors, fonts} from '../../constants/theme';

type MenuCategoryRowProps = {
  category: MenuCategory;
  onPress: () => void;
};

export function MenuCategoryRow({category, onPress}: MenuCategoryRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.MenuCategoryRowFacetChassis,
        pressed && styles.MenuCategoryRowPressedDim,
      ]}>
      <View style={styles.MenuCategoryRowTextEnclave}>
        <Text style={styles.MenuCategoryRowTitleFiligree}>{category.title}</Text>
        <Text style={styles.MenuCategoryRowSubtitleFiligree}>
          {category.items.length} items available
        </Text>
      </View>
      <Text style={styles.MenuCategoryRowChevronSigil}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  MenuCategoryRowFacetChassis: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  MenuCategoryRowTextEnclave: {
    flex: 1,
    gap: 2,
  },
  MenuCategoryRowTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
  },
  MenuCategoryRowSubtitleFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 18,
  },
  MenuCategoryRowChevronSigil: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    lineHeight: 30,
  },
  MenuCategoryRowPressedDim: {
    opacity: 0.85,
  },
});
