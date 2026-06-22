import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {DoNotDisturbRow} from '../components/services/DoNotDisturbRow';
import {ServiceRequestCard} from '../components/services/ServiceRequestCard';
import {useServices} from '../context/ServicesContext';
import {GUEST_SERVICES} from '../data/services';
import {colors, fonts, layout} from '../constants/theme';

export function GuestServicesScreen() {
  const insets = useSafeAreaInsets();
  const {
    doNotDisturb,
    toggleDoNotDisturb,
    getQuantity,
    incrementQuantity,
    decrementQuantity,
    submitRequest,
    getRequestStatus,
  } = useServices();

  return (
    <View style={styles.GuestServicesScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.GuestServicesScreenScrollContent,
          {paddingBottom: insets.bottom + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{paddingTop: insets.top + 16}}>
          <Text style={styles.GuestServicesScreenTitleFiligree}>
            Guest Services
          </Text>
        </View>

        <DoNotDisturbRow
          enabled={doNotDisturb}
          onToggle={toggleDoNotDisturb}
        />

        <View style={styles.GuestServicesScreenEmergencyLintel}>
          <Pressable
            style={({pressed}) => [
              styles.GuestServicesScreenEmergencyPortico,
              pressed && styles.GuestServicesScreenPressedDim,
            ]}>
            <Text style={styles.GuestServicesScreenEmergencyFiligree}>
              Emergency Concierge
            </Text>
          </Pressable>
        </View>

        <Text style={styles.GuestServicesScreenSectionFiligree}>
          Request Services
        </Text>

        <View style={styles.GuestServicesScreenListEnclave}>
          {GUEST_SERVICES.map((service, index) => (
            <View key={service.id}>
              {index > 0 ? (
                <View style={styles.GuestServicesScreenDivider} />
              ) : null}
              <ServiceRequestCard
                service={service}
                quantity={getQuantity(service.id)}
                status={getRequestStatus(service.id)}
                onDecrement={() => decrementQuantity(service.id)}
                onIncrement={() => incrementQuantity(service.id)}
                onRequest={() => submitRequest(service.id)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  GuestServicesScreenFacetChassis: {
    backgroundColor: colors.background,
    flex: 1,
  },
  GuestServicesScreenScrollContent: {
    flexGrow: 1,
  },
  GuestServicesScreenTitleFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 20,
    letterSpacing: -0.3,
    lineHeight: 30,
    paddingBottom: 16,
    paddingHorizontal: layout.screenPadding,
  },
  GuestServicesScreenEmergencyLintel: {
    borderTopColor: colors.divider,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: layout.screenPadding,
    paddingTop: 12,
  },
  GuestServicesScreenEmergencyPortico: {
    alignItems: 'center',
    backgroundColor: colors.emergency,
    height: layout.buttonHeight,
    justifyContent: 'center',
    marginBottom: 12,
  },
  GuestServicesScreenEmergencyFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  GuestServicesScreenSectionFiligree: {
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
  GuestServicesScreenListEnclave: {
    marginHorizontal: layout.screenPadding,
    overflow: 'hidden',
  },
  GuestServicesScreenDivider: {
    backgroundColor: colors.divider,
    height: StyleSheet.hairlineWidth,
  },
  GuestServicesScreenPressedDim: {
    opacity: 0.85,
  },
});
