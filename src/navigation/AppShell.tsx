import React from 'react';
import {StyleSheet, View} from 'react-native';

import {TabBar} from '../components/nav/TabBar';
import {AttractionDetailScreen} from '../screens/AttractionDetailScreen';
import {CartScreen} from '../screens/CartScreen';
import {DiningScreen} from '../screens/DiningScreen';
import {EventDetailScreen} from '../screens/EventDetailScreen';
import {EventsScreen} from '../screens/EventsScreen';
import {GuestServicesScreen} from '../screens/GuestServicesScreen';
import {LoaderScreen} from '../screens/LoaderScreen';
import {LocalAttractionsScreen} from '../screens/LocalAttractionsScreen';
import {MenuCategoryScreen} from '../screens/MenuCategoryScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {HomeScreen} from '../screens/HomeScreen';
import {TaxiBookingScreen} from '../screens/TaxiBookingScreen';
import {colors} from '../constants/theme';
import {useAppNavigation} from './NavigationContext';

function TabContent() {
  const {activeTab} = useAppNavigation();

  switch (activeTab) {
    case 'HomeTab':
      return <HomeScreen />;
    case 'ServicesTab':
      return <GuestServicesScreen />;
    case 'ScheduleTab':
      return <EventsScreen />;
    case 'DiningTab':
      return <DiningScreen />;
    case 'LocationTab':
      return <LocalAttractionsScreen />;
    case 'TransportTab':
      return <TaxiBookingScreen />;
    default:
      return <GuestServicesScreen />;
  }
}

function OverlayContent() {
  const {overlay} = useAppNavigation();

  switch (overlay.type) {
    case 'EventDetail':
      return <EventDetailScreen eventId={overlay.eventId} />;
    case 'AttractionDetail':
      return <AttractionDetailScreen attractionId={overlay.attractionId} />;
    case 'MenuCategory':
      return <MenuCategoryScreen categoryId={overlay.categoryId} />;
    case 'Cart':
      return <CartScreen />;
    default:
      return null;
  }
}

function MainShell() {
  const {activeTab, selectTab, overlay} = useAppNavigation();

  return (
    <View style={styles.MainShellFacetChassis}>
      <View style={styles.MainShellContent}>
        <TabContent />
      </View>
      {overlay.type !== 'none' && (
        <View style={styles.MainShellOverlay}>
          <OverlayContent />
        </View>
      )}
      <TabBar activeTab={activeTab} onSelectTab={selectTab} />
    </View>
  );
}

export function AppShell() {
  const {phase, finishLoader, finishOnboarding} = useAppNavigation();

  if (phase === 'Loader') {
    return <LoaderScreen onComplete={finishLoader} />;
  }

  if (phase === 'Onboarding') {
    return <OnboardingScreen onComplete={finishOnboarding} />;
  }

  return <MainShell />;
}

const styles = StyleSheet.create({
  MainShellFacetChassis: {
    flex: 1,
  },
  MainShellContent: {
    flex: 1,
  },
  MainShellOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.background,
  },
});
