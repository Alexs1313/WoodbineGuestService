import React from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {EventDetailHeader} from '../components/events/EventDetailHeader';
import {getEventById, getEventMetaLine} from '../data/events';

import {colors, fonts, layout} from '../constants/theme';

type EventDetailScreenProps = {
  eventId: string;
};

export function EventDetailScreen({eventId}: EventDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const event = getEventById(eventId);

  if (!event) {
    return null;
  }

  return (
    <View style={styles.EventDetailScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.EventDetailScreenScrollContent,
          {paddingBottom: insets.bottom + 94},
        ]}
        showsVerticalScrollIndicator={false}>
        <EventDetailHeader />

        <View style={styles.EventDetailScreenHeroEnclave}>
          <Image
            source={event.image}
            style={styles.EventDetailScreenHeroSigil}
            resizeMode="cover"
          />
        </View>

        <View style={styles.EventDetailScreenBodyEnclave}>
          <Text style={styles.EventDetailScreenMetaFiligree}>
            {getEventMetaLine(event)}
          </Text>

          <Text style={styles.EventDetailScreenTitleFiligree}>
            {event.title}
          </Text>

          {event.description.map((paragraph, index) => (
            <Text
              key={index}
              style={[
                styles.EventDetailScreenParagraphFiligree,
                index === 0 && styles.EventDetailScreenParagraphFirst,
              ]}>
              {paragraph}
            </Text>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  EventDetailScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  EventDetailScreenScrollContent: {
    flexGrow: 1,
  },
  EventDetailScreenHeroEnclave: {
    backgroundColor: colors.surfaceRaised,
    height: 220,
    overflow: 'hidden',
    width: '100%',
  },
  EventDetailScreenHeroSigil: {
    height: '100%',
    width: '100%',
  },
  EventDetailScreenBodyEnclave: {
    paddingHorizontal: layout.screenPadding,
    paddingTop: 20,
  },
  EventDetailScreenMetaFiligree: {
    color: colors.red,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
    letterSpacing: 0.5,
    lineHeight: 16.5,
  },
  EventDetailScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 22,
    lineHeight: 33,
    marginTop: 8,
  },
  EventDetailScreenParagraphFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 23.8,
    marginTop: 12,
  },
  EventDetailScreenParagraphFirst: {
    marginTop: 16,
  },
});
