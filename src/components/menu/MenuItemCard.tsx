import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';

import {formatMenuPrice, type MenuItem} from '../../data/menu';
import {colors, fonts} from '../../constants/theme';

type MenuItemCardProps = {
  item: MenuItem;
  onAdd: () => void;
};

export function MenuItemCard({item, onAdd}: MenuItemCardProps) {
  return (
    <View style={styles.MenuItemCardFacetChassis}>
      <View style={styles.MenuItemCardImageEnclave}>
        <Image
          source={item.image}
          style={styles.MenuItemCardImageSigil}
          resizeMode="cover"
        />
      </View>

      <View style={styles.MenuItemCardContentEnclave}>
        <View style={styles.MenuItemCardTitleLintel}>
          <Text style={styles.MenuItemCardTitleFiligree}>{item.title}</Text>
          <Text style={styles.MenuItemCardPriceFiligree}>
            {formatMenuPrice(item.price)}
          </Text>
        </View>

        <Text style={styles.MenuItemCardDescriptionFiligree}>
          {item.description}
        </Text>

        <Text style={styles.MenuItemCardIngredientsFiligree}>
          {item.ingredients}
        </Text>

        <Pressable
          onPress={onAdd}
          style={({pressed}) => [
            styles.MenuItemCardAddPortico,
            pressed && styles.MenuItemCardPressedDim,
          ]}>
          <Text style={styles.MenuItemCardAddFiligree}>Add to Order</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  MenuItemCardFacetChassis: {
    backgroundColor: colors.surface,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
  },
  MenuItemCardImageEnclave: {
    backgroundColor: colors.surfaceRaised,
    height: 84,
    overflow: 'hidden',
    width: 84,
  },
  MenuItemCardImageSigil: {
    height: '100%',
    width: '100%',
  },
  MenuItemCardContentEnclave: {
    flex: 1,
  },
  MenuItemCardTitleLintel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  MenuItemCardTitleFiligree: {
    color: colors.textPrimary,
    flex: 1,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    marginRight: 8,
  },
  MenuItemCardPriceFiligree: {
    color: colors.red,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
  },
  MenuItemCardDescriptionFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 16.8,
    marginTop: 4,
  },
  MenuItemCardIngredientsFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
    lineHeight: 15.4,
    marginBottom: 10,
    marginTop: 4,
  },
  MenuItemCardAddPortico: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceRaised,
    height: 32,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  MenuItemCardAddFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
  },
  MenuItemCardPressedDim: {
    opacity: 0.85,
  },
});
