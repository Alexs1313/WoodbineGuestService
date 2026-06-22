import type {MenuCategoryId} from '../data/menu';

export type AppPhase = 'Loader' | 'Onboarding' | 'Main';

export type GuestTab =
  | 'HomeTab'
  | 'ServicesTab'
  | 'ScheduleTab'
  | 'DiningTab'
  | 'LocationTab'
  | 'TransportTab';

export type GuestOverlay =
  | {type: 'none'}
  | {type: 'EventDetail'; eventId: string}
  | {type: 'AttractionDetail'; attractionId: string}
  | {type: 'MenuCategory'; categoryId: MenuCategoryId}
  | {type: 'Cart'; returnToCategoryId?: MenuCategoryId};
