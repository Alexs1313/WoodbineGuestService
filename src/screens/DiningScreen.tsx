import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {MenuCategoryRow} from '../components/menu/MenuCategoryRow';
import {OpeningHoursCard} from '../components/menu/OpeningHoursCard';
import {useMenu} from '../context/MenuContext';

import {MENU_CATEGORIES} from '../data/menu';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts, layout} from '../constants/theme';

export function DiningScreen() {
  const insets = useSafeAreaInsets();
  const {openMenuCategory, openCart} = useAppNavigation();
  const {cartItemCount} = useMenu();

  return (
    <View style={styles.DiningScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.DiningScreenScrollContent,
          {paddingBottom: insets.bottom + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{paddingTop: insets.top + 16}}>
          <View style={styles.DiningScreenTitleLintel}>
            <Text style={styles.DiningScreenTitleFiligree}>Dining</Text>
            {cartItemCount > 0 ? (
              <Pressable
                onPress={() => openCart()}
                style={({pressed}) => [
                  styles.DiningScreenCartPortico,
                  pressed && styles.DiningScreenPressedDim,
                ]}>
                <Text style={styles.DiningScreenCartFiligree}>
                  Cart ({cartItemCount})
                </Text>
              </Pressable>
            ) : null}
          </View>
        </View>

        <Text style={styles.DiningScreenSectionFiligree}>Azul Restaurant</Text>

        <View style={styles.DiningScreenListEnclave}>
          {MENU_CATEGORIES.map(category => (
            <View key={category.id} style={styles.DiningScreenCardWrap}>
              <MenuCategoryRow
                category={category}
                onPress={() => openMenuCategory(category.id)}
              />
            </View>
          ))}
        </View>

        <OpeningHoursCard />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  DiningScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  DiningScreenScrollContent: {
    flexGrow: 1,
  },
  DiningScreenTitleLintel: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 16,
    paddingHorizontal: layout.screenPadding,
  },
  DiningScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    letterSpacing: -0.3,
    lineHeight: 30,
  },
  DiningScreenCartPortico: {
    paddingVertical: 4,
  },
  DiningScreenCartFiligree: {
    color: colors.red,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
  },
  DiningScreenSectionFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 2.5,
    lineHeight: 15,
    paddingBottom: 8,
    paddingHorizontal: layout.screenPadding,
    paddingTop: 16,
    textTransform: 'uppercase',
  },
  DiningScreenListEnclave: {
    paddingHorizontal: 10,
  },
  DiningScreenCardWrap: {
    marginBottom: 4,
  },
  DiningScreenPressedDim: {
    opacity: 0.85,
  },
});
