import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  getAttractionCoordinatesLabel,
  type LocalAttraction,
} from '../../data/attractions';
import {colors, fonts} from '../../constants/theme';

type AttractionListCardProps = {
  attraction: LocalAttraction;
  onOpen: () => void;
};

export function AttractionListCard({
  attraction,
  onOpen,
}: AttractionListCardProps) {
  return (
    <View style={styles.AttractionListCardFacetChassis}>
      <View style={styles.AttractionListCardImageEnclave}>
        <Image
          source={attraction.image}
          style={styles.AttractionListCardImageSigil}
          resizeMode="cover"
        />
      </View>

      <View style={styles.AttractionListCardBodyEnclave}>
        <Text style={styles.AttractionListCardTitleFiligree}>
          {attraction.title}
        </Text>
        <Text style={styles.AttractionListCardCoordinatesFiligree}>
          {getAttractionCoordinatesLabel(attraction)}
        </Text>
        <Text style={styles.AttractionListCardSummaryFiligree}>
          {attraction.summary}
        </Text>

        <Pressable
          onPress={onOpen}
          style={({pressed}) => [
            styles.AttractionListCardOpenPortico,
            pressed && styles.AttractionListCardPressedDim,
          ]}>
          <Text style={styles.AttractionListCardOpenFiligree}>
            View Details
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  AttractionListCardFacetChassis: {
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  AttractionListCardImageEnclave: {
    backgroundColor: colors.surfaceRaised,
    height: 120,
    overflow: 'hidden',
    width: '100%',
  },
  AttractionListCardImageSigil: {
    height: '100%',
    width: '100%',
  },
  AttractionListCardBodyEnclave: {
    paddingBottom: 16,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  AttractionListCardTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 15,
    lineHeight: 22.5,
  },
  AttractionListCardCoordinatesFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
    lineHeight: 16.5,
    marginTop: 4,
  },
  AttractionListCardSummaryFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 12,
    marginTop: 8,
  },
  AttractionListCardOpenPortico: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceRaised,
    height: 36,
    justifyContent: 'center',
    minWidth: 99,
    paddingHorizontal: 14,
  },
  AttractionListCardOpenFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
  },
  AttractionListCardPressedDim: {
    opacity: 0.85,
  },
});
