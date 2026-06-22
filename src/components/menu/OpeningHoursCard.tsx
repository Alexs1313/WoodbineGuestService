import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';

import {menuImages} from '../../data/menuAssets';
import {OPENING_HOURS_TEXT} from '../../data/menu';
import {colors, fonts, layout} from '../../constants/theme';

export function OpeningHoursCard() {
  return (
    <View style={styles.OpeningHoursCardFacetChassis}>
      <View style={styles.OpeningHoursCardImageEnclave}>
        <Image
          source={menuImages.vegetableRisotto}
          style={styles.OpeningHoursCardImageSigil}
          resizeMode="cover"
        />
      </View>
      <View style={styles.OpeningHoursCardBodyEnclave}>
        <Text style={styles.OpeningHoursCardLabelFiligree}>Opening Hours</Text>
        <Text style={styles.OpeningHoursCardTextFiligree}>
          {OPENING_HOURS_TEXT}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  OpeningHoursCardFacetChassis: {
    marginHorizontal: layout.screenPadding,
    marginTop: 17,
    overflow: 'hidden',
  },
  OpeningHoursCardImageEnclave: {
    backgroundColor: colors.surfaceRaised,
    height: 120,
    overflow: 'hidden',
    width: '100%',
  },
  OpeningHoursCardImageSigil: {
    height: '100%',
    width: '100%',
  },
  OpeningHoursCardBodyEnclave: {
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  OpeningHoursCardLabelFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 2,
    lineHeight: 15,
    textTransform: 'uppercase',
  },
  OpeningHoursCardTextFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 20.8,
    marginTop: 6,
  },
});
