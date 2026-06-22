import type {ImageSourcePropType} from 'react-native';

import {homeImages} from './assets';

export type GuestReservation = {
  confirmation: string;
  room: string;
  checkIn: string;
  checkOut: string;
  image: ImageSourcePropType;
};

export const GUEST_RESERVATION: GuestReservation = {
  confirmation: 'VLN-4821-J',
  room: '412 — Ocean Suite',
  checkIn: 'Jun 18, 2026',
  checkOut: 'Jun 22, 2026',
  image: homeImages.reservationHero,
};

export const FEATURED_ATTRACTION_ID = 'coastal-viewpoint';

export function getHomeGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good Morning';
  }

  if (hour < 17) {
    return 'Good Afternoon';
  }

  return 'Good Evening';
}
