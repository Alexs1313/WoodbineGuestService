import type {ImageSourcePropType} from 'react-native';

import {serviceImages} from './assets';

export type ServiceRequestStatus = 'submitted' | 'in_progress' | 'completed';

export type GuestServiceItem = {
  id: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
};

export const GUEST_SERVICES: GuestServiceItem[] = [
  {
    id: 'extra-pillows',
    title: 'Extra Pillows',
    description: 'Additional pillows delivered directly to your room.',
    image: serviceImages.extraPillows,
  },
  {
    id: 'fresh-towels',
    title: 'Fresh Towels',
    description: 'Request clean bath and hand towels.',
    image: serviceImages.freshTowels,
  },
  {
    id: 'bathrobes',
    title: 'Bathrobes',
    description: 'Comfortable resort bathrobes for your stay.',
    image: serviceImages.bathrobes,
  },
  {
    id: 'bottled-water',
    title: 'Bottled Water',
    description: 'Additional bottled drinking water delivered to your room.',
    image: serviceImages.bottledWater,
  },
  {
    id: 'extra-blankets',
    title: 'Extra Blankets',
    description: 'Warm blankets for added comfort and relaxation.',
    image: serviceImages.extraBlankets,
  },
  {
    id: 'toiletry-kit',
    title: 'Toiletry Kit',
    description:
      'Additional toiletries including shampoo, soap, and essentials.',
    image: serviceImages.toiletryKit,
  },
  {
    id: 'room-cleaning',
    title: 'Room Cleaning',
    description: 'Request housekeeping service for your room.',
    image: serviceImages.roomCleaning,
  },
  {
    id: 'ice-bucket-service',
    title: 'Ice Bucket Service',
    description: 'Fresh ice delivered directly to your room.',
    image: serviceImages.iceBucketService,
  },
];

export function getGuestServiceById(id: string) {
  return GUEST_SERVICES.find(service => service.id === id);
}

export function getServiceStatusLabel(status: ServiceRequestStatus): string {
  switch (status) {
    case 'submitted':
      return 'SUBMITTED';
    case 'in_progress':
      return 'IN PROGRESS';
    case 'completed':
      return 'COMPLETED';
  }
}

export function getServiceStatusColor(status: ServiceRequestStatus): string {
  switch (status) {
    case 'submitted':
      return '#a0a0a0';
    case 'in_progress':
      return '#e8a040';
    case 'completed':
      return '#4ade80';
  }
}
