import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {ReservationCard} from '../components/home/ReservationCard';
import {AttractionListCard} from '../components/locations/AttractionListCard';
import {getAttractionById} from '../data/attractions';
import {
  FEATURED_ATTRACTION_ID,
  getHomeGreeting,
  GUEST_RESERVATION,
} from '../data/home';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts} from '../constants/theme';

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const {openAttractionDetail} = useAppNavigation();
  const featuredAttraction = getAttractionById(FEATURED_ATTRACTION_ID);

  return (
    <View style={styles.HomeScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.HomeScreenScrollContent,
          {paddingBottom: insets.bottom + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{paddingTop: insets.top + 16}}>
          <Text style={styles.HomeScreenGreetingFiligree}>
            {getHomeGreeting()}
          </Text>
          <Text style={styles.HomeScreenWelcomeFiligree}>Welcome</Text>
        </View>

        <View style={styles.HomeScreenReservationWrap}>
          <ReservationCard reservation={GUEST_RESERVATION} />
        </View>

        <Text style={styles.HomeScreenSectionFiligree}>
          Location of the Day
        </Text>

        {featuredAttraction ? (
          <View style={styles.HomeScreenLocationWrap}>
            <AttractionListCard
              attraction={featuredAttraction}
              onOpen={() => openAttractionDetail(featuredAttraction.id)}
            />
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  HomeScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  HomeScreenScrollContent: {
    flexGrow: 1,
  },

  HomeScreenGreetingFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 3,
    lineHeight: 15,
    paddingHorizontal: 20,
    textTransform: 'uppercase',
  },
  HomeScreenWelcomeFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 22,
    lineHeight: 33,
    marginTop: 6,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  HomeScreenReservationWrap: {
    marginBottom: 4,
    paddingHorizontal: 10,
  },

  HomeScreenSectionFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 2.5,
    lineHeight: 15,
    paddingBottom: 8,
    paddingHorizontal: 30,
    paddingTop: 17,
    textTransform: 'uppercase',
  },

  HomeScreenLocationWrap: {
    paddingHorizontal: 30,
  },
});
