import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {CartItemCard} from '../components/menu/CartItemCard';
import {EventDetailHeader} from '../components/events/EventDetailHeader';
import {useMenu} from '../context/MenuContext';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts, layout} from '../constants/theme';

export function CartScreen() {
  const insets = useSafeAreaInsets();
  const {goBack} = useAppNavigation();
  const {cart, incrementCartItem, decrementCartItem, clearCart} = useMenu();

  const handleOrder = () => {
    clearCart();
    goBack();
  };

  return (
    <View style={styles.CartScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.CartScreenScrollContent,
          {paddingBottom: insets.bottom + 94},
        ]}
        showsVerticalScrollIndicator={false}>
        <EventDetailHeader />

        <Text style={styles.CartScreenTitleFiligree}>Cart</Text>

        <View style={styles.CartScreenListEnclave}>
          {cart.map(line => (
            <View key={line.itemId} style={styles.CartScreenCardWrap}>
              <CartItemCard
                line={line}
                onDecrement={() => decrementCartItem(line.itemId)}
                onIncrement={() => incrementCartItem(line.itemId)}
              />
            </View>
          ))}
        </View>

        {cart.length > 0 ? (
          <Pressable
            onPress={handleOrder}
            style={({pressed}) => [
              styles.CartScreenOrderPortico,
              pressed && styles.CartScreenPressedDim,
            ]}>
            <Text style={styles.CartScreenOrderFiligree}>Order</Text>
          </Pressable>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  CartScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },

  CartScreenScrollContent: {
    flexGrow: 1,
  },
  CartScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    letterSpacing: -0.3,
    lineHeight: 30,
    paddingBottom: 16,
    paddingHorizontal: layout.screenPadding,
  },

  CartScreenListEnclave: {
    paddingHorizontal: 10,
  },
  CartScreenCardWrap: {
    marginBottom: 4,
  },

  CartScreenOrderPortico: {
    alignItems: 'center',
    width: '85%',
    alignSelf: 'center',
    backgroundColor: colors.red,
    height: layout.buttonHeight,
    justifyContent: 'center',
    marginHorizontal: 10,
    marginTop: 30,
  },
  CartScreenOrderFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  CartScreenPressedDim: {
    opacity: 0.85,
  },
});
