import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  getServiceStatusColor,
  getServiceStatusLabel,
  type GuestServiceItem,
  type ServiceRequestStatus,
} from '../../data/services';
import {colors, fonts} from '../../constants/theme';

type ServiceRequestCardProps = {
  service: GuestServiceItem;
  quantity: number;
  status?: ServiceRequestStatus;
  onDecrement: () => void;
  onIncrement: () => void;
  onRequest: () => void;
};

export function ServiceRequestCard({
  service,
  quantity,
  status,
  onDecrement,
  onIncrement,
  onRequest,
}: ServiceRequestCardProps) {
  return (
    <View style={styles.ServiceRequestCardFacetChassis}>
      <Image
        source={service.image}
        style={styles.ServiceRequestCardImageSigil}
        resizeMode="contain"
      />

      <View style={styles.ServiceRequestCardContentEnclave}>
        <View style={styles.ServiceRequestCardTitleLintel}>
          <Text style={styles.ServiceRequestCardTitleFiligree}>
            {service.title}
          </Text>
          {status ? (
            <Text
              style={[
                styles.ServiceRequestCardStatusFiligree,
                {color: getServiceStatusColor(status)},
              ]}>
              {getServiceStatusLabel(status)}
            </Text>
          ) : null}
        </View>

        <Text style={styles.ServiceRequestCardDescriptionFiligree}>
          {service.description}
        </Text>

        <View style={styles.ServiceRequestCardActionsLintel}>
          <Pressable
            onPress={onDecrement}
            style={({pressed}) => [
              styles.ServiceRequestCardStepperPortico,
              pressed && styles.ServiceRequestCardPressedDim,
            ]}>
            <Text style={styles.ServiceRequestCardStepperFiligree}>−</Text>
          </Pressable>

          <Text style={styles.ServiceRequestCardQuantityFiligree}>
            {quantity}
          </Text>

          <Pressable
            onPress={onIncrement}
            style={({pressed}) => [
              styles.ServiceRequestCardStepperPortico,
              pressed && styles.ServiceRequestCardPressedDim,
            ]}>
            <Text style={styles.ServiceRequestCardStepperFiligree}>+</Text>
          </Pressable>

          <Pressable
            onPress={onRequest}
            style={({pressed}) => [
              styles.ServiceRequestCardRequestPortico,
              pressed && styles.ServiceRequestCardPressedDim,
            ]}>
            <Text style={styles.ServiceRequestCardRequestFiligree}>Request</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ServiceRequestCardFacetChassis: {
    backgroundColor: colors.surface,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
  },
  ServiceRequestCardImageSigil: {
    height: 60,
    width: 60,
  },
  ServiceRequestCardContentEnclave: {
    flex: 1,
  },
  ServiceRequestCardTitleLintel: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ServiceRequestCardTitleFiligree: {
    color: colors.textPrimary,
    flex: 1,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19.5,
  },
  ServiceRequestCardStatusFiligree: {
    fontFamily: fonts.sansRegular,
    fontSize: 10,
    letterSpacing: 1,
    lineHeight: 15,
    marginLeft: 8,
  },
  ServiceRequestCardDescriptionFiligree: {
    color: colors.textMuted,
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 16.8,
    marginTop: 3,
  },
  ServiceRequestCardActionsLintel: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  ServiceRequestCardStepperPortico: {
    alignItems: 'center',
    backgroundColor: colors.surfaceRaised,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  ServiceRequestCardStepperFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 16,
    lineHeight: 24,
  },
  ServiceRequestCardQuantityFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    minWidth: 18,
    textAlign: 'center',
  },
  ServiceRequestCardRequestPortico: {
    alignItems: 'center',
    backgroundColor: colors.red,
    justifyContent: 'center',
    marginLeft: 'auto',
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  ServiceRequestCardRequestFiligree: {
    color: colors.textPrimary,
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    lineHeight: 18,
  },
  ServiceRequestCardPressedDim: {
    opacity: 0.85,
  },
});
