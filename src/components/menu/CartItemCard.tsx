import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';

import {formatMenuPrice, getMenuItemById} from '../../data/menu';
import type {CartLine} from '../../context/MenuContext';
import {colors, fonts} from '../../constants/theme';

type CartItemCardProps = {
  line: CartLine;
  onDecrement: () => void;
  onIncrement: () => void;
};

export function CartItemCard({line, onDecrement, onIncrement}: CartItemCardProps) {
  const item = getMenuItemById(line.itemId);
  if (!item) {
    return null;
  }

  return (
    <View style={styles.CartItemCardFacetChassis}>
      <View style={styles.CartItemCardImageEnclave}>
        <Image
          source={item.image}
          style={styles.CartItemCardImageSigil}
          resizeMode="cover"
        />
      </View>

      <View style={styles.CartItemCardContentEnclave}>
        <View style={styles.CartItemCardTitleLintel}>
          <Text style={styles.CartItemCardTitleFiligree}>{item.title}</Text>
          <Text style={styles.CartItemCardPriceFiligree}>
            {formatMenuPrice(item.price)}
          </Text>
        </View>

        <Text style={styles.CartItemCardDescriptionFiligree}>
          {item.description}
        </Text>

        <Text style={styles.CartItemCardIngredientsFiligree}>
          {item.ingredients}
        </Text>

        <View style={styles.CartItemCardStepperLintel}>
          <Pressable
            onPress={onDecrement}
            style={({pressed}) => [
              styles.CartItemCardStepperPortico,
              pressed && styles.CartItemCardPressedDim,
            ]}>
            <Text style={styles.CartItemCardStepperFiligree}>−</Text>
          </Pressable>

          <Text style={styles.CartItemCardQuantityFiligree}>
            {line.quantity}
          </Text>

          <Pressable
            onPress={onIncrement}
            style={({pressed}) => [
              styles.CartItemCardStepperPortico,
              pressed && styles.CartItemCardPressedDim,
            ]}>
            <Text style={styles.CartItemCardStepperFiligree}>+</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  CartItemCardFacetChassis: {
    backgroundColor: colors.surface,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
  },
  CartItemCardImageEnclave: {
    backgroundColor: colors.surfaceRaised,
    height: 84,
    overflow: 'hidden',
    width: 84,
  },
  CartItemCardImageSigil: {
    height: '100%',
    width: '100%',
  },
  CartItemCardContentEnclave: {
    flex: 1,
  },
  CartItemCardTitleLintel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  CartItemCardTitleFiligree: {
    color: colors.textPrimary,
    flex: 1,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    marginRight: 8,
  },
  CartItemCardPriceFiligree: {
    color: colors.red,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
  },
  CartItemCardDescriptionFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 16.8,
    marginTop: 4,
  },
  CartItemCardIngredientsFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
    lineHeight: 15.4,
    marginTop: 4,
  },
  CartItemCardStepperLintel: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  CartItemCardStepperPortico: {
    alignItems: 'center',
    backgroundColor: colors.surfaceRaised,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  CartItemCardStepperFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 16,
    lineHeight: 24,
  },
  CartItemCardQuantityFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    minWidth: 18,
    textAlign: 'center',
  },
  CartItemCardPressedDim: {
    opacity: 0.85,
  },
});
