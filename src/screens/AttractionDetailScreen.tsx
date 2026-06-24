import React, {useCallback} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {EventDetailHeader} from '../components/events/EventDetailHeader';
import {
  getAttractionById,
  getAttractionCoordinatesLabel,
  getAttractionShareMessage,
} from '../data/attractions';
import {colors, fonts, layout} from '../constants/theme';

type AttractionDetailScreenProps = {
  attractionId: string;
};

export function AttractionDetailScreen({
  attractionId,
}: AttractionDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const attraction = getAttractionById(attractionId);

  const handleShare = useCallback(async () => {
    if (!attraction) {
      return;
    }

    await Share.share({
      message: getAttractionShareMessage(attraction),
      title: attraction.title,
    });
  }, [attraction]);

  if (!attraction) {
    return null;
  }

  return (
    <View style={styles.AttractionDetailScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.AttractionDetailScreenScrollContent,
          {paddingBottom: insets.bottom + 94},
        ]}
        showsVerticalScrollIndicator={false}>
        <EventDetailHeader />

        <View style={styles.AttractionDetailScreenHeroEnclave}>
          <Image
            source={attraction.image}
            style={styles.AttractionDetailScreenHeroSigil}
            resizeMode="cover"
          />
        </View>

        <View style={styles.AttractionDetailScreenBodyEnclave}>
          <Text style={styles.AttractionDetailScreenTitleFiligree}>
            {attraction.title}
          </Text>

          <Text style={styles.AttractionDetailScreenCoordinatesFiligree}>
            {getAttractionCoordinatesLabel(attraction)}
          </Text>

          {attraction.description.map((paragraph, index) => (
            <Text
              key={index}
              style={[
                styles.AttractionDetailScreenParagraphFiligree,
                index === 0 && styles.AttractionDetailScreenParagraphFirst,
              ]}>
              {paragraph}
            </Text>
          ))}

          <Pressable
            onPress={handleShare}
            style={({pressed}) => [
              styles.AttractionDetailScreenSharePortico,
              pressed && styles.AttractionDetailScreenPressedDim,
            ]}>
            <Text style={styles.AttractionDetailScreenShareFiligree}>
              Share
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  AttractionDetailScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  AttractionDetailScreenScrollContent: {
    flexGrow: 1,
  },

  AttractionDetailScreenHeroEnclave: {
    backgroundColor: colors.surfaceRaised,
    height: 240,
    overflow: 'hidden',
    width: '100%',
  },
  AttractionDetailScreenHeroSigil: {
    height: '100%',
    width: '100%',
  },
  AttractionDetailScreenBodyEnclave: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: 20,
  },
  AttractionDetailScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 22,
    lineHeight: 33,
  },
  AttractionDetailScreenCoordinatesFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    letterSpacing: 0.5,
    lineHeight: 18,
    marginTop: 5,
  },

  AttractionDetailScreenParagraphFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 23.8,
    marginTop: 12,
  },
  AttractionDetailScreenParagraphFirst: {
    marginTop: 18,
  },
  AttractionDetailScreenSharePortico: {
    alignItems: 'center',
    backgroundColor: colors.red,
    height: layout.buttonHeight,
    justifyContent: 'center',
    marginTop: 24,
  },
  AttractionDetailScreenShareFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
  },

  AttractionDetailScreenPressedDim: {
    opacity: 0.85,
  },
});
