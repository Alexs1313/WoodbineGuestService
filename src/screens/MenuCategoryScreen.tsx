import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {EventDetailHeader} from '../components/events/EventDetailHeader';
import {MenuItemCard} from '../components/menu/MenuItemCard';
import {useMenu} from '../context/MenuContext';
import {getMenuCategoryById, type MenuCategoryId} from '../data/menu';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts} from '../constants/theme';

type MenuCategoryScreenProps = {
  categoryId: MenuCategoryId;
};

export function MenuCategoryScreen({categoryId}: MenuCategoryScreenProps) {
  const insets = useSafeAreaInsets();
  const {openCart} = useAppNavigation();
  const {addToCart, cartItemCount} = useMenu();
  const category = getMenuCategoryById(categoryId);

  if (!category) {
    return null;
  }

  return (
    <View style={styles.MenuCategoryScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.MenuCategoryScreenScrollContent,
          {paddingBottom: insets.bottom + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <EventDetailHeader />

        <View style={styles.MenuCategoryScreenTitleLintel}>
          <Text style={styles.MenuCategoryScreenTitleFiligree}>
            {category.title}
          </Text>
          {cartItemCount > 0 ? (
            <Pressable
              onPress={() => openCart(categoryId)}
              style={({pressed}) => [
                styles.MenuCategoryScreenCartPortico,
                pressed && styles.MenuCategoryScreenPressedDim,
              ]}>
              <Text style={styles.MenuCategoryScreenCartFiligree}>
                Cart ({cartItemCount})
              </Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.MenuCategoryScreenListEnclave}>
          {category.items.map(item => (
            <View key={item.id} style={styles.MenuCategoryScreenCardWrap}>
              <MenuItemCard item={item} onAdd={() => addToCart(item.id)} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  MenuCategoryScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  MenuCategoryScreenScrollContent: {
    flexGrow: 1,
  },
  MenuCategoryScreenTitleLintel: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 16,
    paddingHorizontal: 20,
  },

  MenuCategoryScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    letterSpacing: -0.3,
    lineHeight: 30,
  },

  MenuCategoryScreenCartPortico: {
    paddingVertical: 4,
  },
  MenuCategoryScreenCartFiligree: {
    color: colors.red,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
  },

  MenuCategoryScreenListEnclave: {
    paddingHorizontal: 10,
  },
  MenuCategoryScreenCardWrap: {
    marginBottom: 4,
  },
  MenuCategoryScreenPressedDim: {
    opacity: 0.85,
  },
});
