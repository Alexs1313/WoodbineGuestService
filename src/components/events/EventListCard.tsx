import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type {ResortEvent} from '../../data/events';
import {colors, fonts} from '../../constants/theme';

type EventListCardProps = {
  event: ResortEvent;
  onOpen: () => void;
};

export function EventListCard({event, onOpen}: EventListCardProps) {
  return (
    <View style={styles.EventListCardFacetChassis}>
      <Image
        source={event.image}
        style={styles.EventListCardImageSigil}
        resizeMode="cover"
      />

      <View style={styles.EventListCardContentEnclave}>
        <Text style={styles.EventListCardDateFiligree}>{event.dateLabel}</Text>
        <Text style={styles.EventListCardTitleFiligree}>{event.title}</Text>
        <Text style={styles.EventListCardLocationFiligree}>
          {event.location}
        </Text>
        <Text style={styles.EventListCardSummaryFiligree}>{event.summary}</Text>

        <View style={styles.EventListCardActionsLintel}>
          <Pressable
            onPress={onOpen}
            style={({pressed}) => [
              styles.EventListCardOpenPortico,
              pressed && styles.EventListCardPressedDim,
            ]}>
            <Text style={styles.EventListCardOpenFiligree}>Open Event</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  EventListCardFacetChassis: {
    backgroundColor: colors.surface,
    flexDirection: 'row',
    gap: 12,
    minHeight: 197,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  EventListCardImageSigil: {
    height: 131,
    width: 131,
  },
  EventListCardContentEnclave: {
    flex: 1,
    paddingTop: 1,
  },
  EventListCardDateFiligree: {
    color: colors.red,
    fontFamily: fonts.sansRegular,
    fontSize: 11,
    letterSpacing: 0.5,
    lineHeight: 16.5,
  },
  EventListCardTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 15,
    lineHeight: 22.5,
    marginTop: 5,
  },
  EventListCardLocationFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  EventListCardSummaryFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 8,
  },
  EventListCardActionsLintel: {
    alignItems: 'flex-end',
    marginTop: 12,
  },
  EventListCardOpenPortico: {
    alignItems: 'center',
    backgroundColor: colors.surfaceRaised,
    height: 36,
    justifyContent: 'center',
    minWidth: 95,
    paddingHorizontal: 14,
  },
  EventListCardOpenFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 18,
  },
  EventListCardPressedDim: {
    opacity: 0.85,
  },
});
