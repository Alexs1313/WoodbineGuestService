import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AttractionListCard} from '../components/locations/AttractionListCard';
import {LOCAL_ATTRACTIONS} from '../data/attractions';

import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts, layout} from '../constants/theme';

export function LocalAttractionsScreen() {
  const insets = useSafeAreaInsets();
  const {openAttractionDetail} = useAppNavigation();

  return (
    <View style={styles.LocalAttractionsScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.LocalAttractionsScreenScrollContent,
          {paddingBottom: insets.bottom + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{paddingTop: insets.top + 16}}>
          <Text style={styles.LocalAttractionsScreenTitleFiligree}>
            Local Attractions
          </Text>
        </View>

        <View style={styles.LocalAttractionsScreenListEnclave}>
          {LOCAL_ATTRACTIONS.map(attraction => (
            <View
              key={attraction.id}
              style={styles.LocalAttractionsScreenCardWrap}>
              <AttractionListCard
                attraction={attraction}
                onOpen={() => openAttractionDetail(attraction.id)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  LocalAttractionsScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  LocalAttractionsScreenScrollContent: {
    flexGrow: 1,
  },

  LocalAttractionsScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    letterSpacing: -0.3,
    lineHeight: 30,
    paddingBottom: 16,
    paddingHorizontal: layout.screenPadding,
  },

  LocalAttractionsScreenListEnclave: {
    paddingHorizontal: 10,
  },
  LocalAttractionsScreenCardWrap: {
    marginBottom: 4,
  },
});
