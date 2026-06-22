import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {EventListCard} from '../components/events/EventListCard';
import {RESORT_EVENTS} from '../data/events';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts, layout} from '../constants/theme';

export function EventsScreen() {
  const insets = useSafeAreaInsets();
  const {openEventDetail} = useAppNavigation();

  return (
    <View style={styles.EventsScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.EventsScreenScrollContent,
          {paddingBottom: insets.bottom + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{paddingTop: insets.top + 16}}>
          <Text style={styles.EventsScreenTitleFiligree}>Events</Text>
        </View>

        <View style={styles.EventsScreenListEnclave}>
          {RESORT_EVENTS.map(event => (
            <View key={event.id} style={styles.EventsScreenCardWrap}>
              <EventListCard
                event={event}
                onOpen={() => openEventDetail(event.id)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  EventsScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  EventsScreenScrollContent: {
    flexGrow: 1,
  },
  EventsScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    letterSpacing: -0.3,
    lineHeight: 30,
    paddingBottom: 16,
    paddingHorizontal: layout.screenPadding,
  },
  EventsScreenListEnclave: {
    paddingHorizontal: 10,
  },
  EventsScreenCardWrap: {
    marginBottom: 3,
  },
});
