import type {ImageSourcePropType} from 'react-native';

import {eventImages} from './eventAssets';

export type ResortEvent = {
  id: string;
  title: string;
  dateLabel: string;
  time: string;
  location: string;
  summary: string;
  description: string[];
  image: ImageSourcePropType;
};

export const RESORT_EVENTS: ResortEvent[] = [
  {
    id: 'sunset-wine-tasting',
    title: 'Sunset Wine Tasting',
    dateLabel: 'Jun 21 · 6:00 PM',
    time: '6:00 PM',
    location: 'Sky Lounge',
    summary: 'Premium wines and tasting experience.',
    description: [
      'Enjoy an evening of carefully selected regional and international wines while overlooking breathtaking sunset views. Professional sommeliers will guide guests through tasting notes and pairing recommendations.',
      'The event includes a curated selection of premium wines and light appetizers. Perfect for both experienced wine enthusiasts and casual guests looking for a memorable evening experience.',
    ],
    image: eventImages.sunsetWineTasting,
  },
  {
    id: 'poolside-live-music',
    title: 'Poolside Live Music',
    dateLabel: 'Jun 22 · 7:30 PM',
    time: '7:30 PM',
    location: 'Main Pool',
    summary: 'Live acoustic performance by the pool.',
    description: [
      'Relax beside the resort pool while talented musicians perform a selection of contemporary and classic acoustic favorites. Comfortable seating and refreshments are available throughout the evening.',
      'Guests can enjoy a laid-back atmosphere under the stars while socializing with fellow travelers. A perfect way to unwind after a day of exploration.',
    ],
    image: eventImages.poolsideLiveMusic,
  },
  {
    id: 'morning-yoga-session',
    title: 'Morning Yoga Session',
    dateLabel: 'Jun 23 · 8:00 AM',
    time: '8:00 AM',
    location: 'Garden Terrace',
    summary: 'Guided wellness and stretching class.',
    description: [
      'Start your day with a rejuvenating yoga session led by a certified instructor. Suitable for all experience levels, the class focuses on relaxation, flexibility, and mindful breathing.',
      'Surrounded by peaceful resort gardens, guests can reconnect with nature and begin the morning feeling refreshed and energized.',
    ],
    image: eventImages.morningYogaSession,
  },
  {
    id: 'chef-cooking-workshop',
    title: 'Chef Cooking Workshop',
    dateLabel: 'Jun 24 · 2:00 PM',
    time: '2:00 PM',
    location: 'Culinary Studio',
    summary: 'Learn signature resort recipes.',
    description: [
      'Join our executive chef for an interactive cooking experience featuring some of the resort’s most popular dishes. Guests will learn preparation techniques and presentation tips.',
      'Participants will have the opportunity to sample their creations and receive recipe cards to recreate the dishes at home.',
    ],
    image: eventImages.chefCookingWorkshop,
  },
  {
    id: 'beach-sunset-walk',
    title: 'Beach Sunset Walk',
    dateLabel: 'Jun 24 · 7:00 PM',
    time: '7:00 PM',
    location: 'Resort Beach',
    summary: 'Scenic guided coastal walk.',
    description: [
      'Discover the beauty of the coastline during a relaxing sunset walk led by a local guide. Learn interesting facts about the area while enjoying spectacular ocean views.',
      'The experience is designed for guests seeking a peaceful outdoor activity and unforgettable sunset photography opportunities.',
    ],
    image: eventImages.beachSunsetWalk,
  },
  {
    id: 'cocktail-masterclass',
    title: 'Cocktail Masterclass',
    dateLabel: 'Jun 25 · 5:00 PM',
    time: '5:00 PM',
    location: 'Signature Bar',
    summary: 'Craft premium cocktails with experts.',
    description: [
      'Learn how to prepare a selection of signature cocktails alongside experienced bartenders. Guests will explore ingredients, mixing techniques, and presentation methods.',
      'The session includes tastings and practical demonstrations. No previous experience is required.',
    ],
    image: eventImages.cocktailMasterclass,
  },
  {
    id: 'local-culture-night',
    title: 'Local Culture Night',
    dateLabel: 'Jun 25 · 8:00 PM',
    time: '8:00 PM',
    location: 'Event Pavilion',
    summary: 'Traditional music and performances.',
    description: [
      'Experience authentic local culture through live music, dance performances, and storytelling. The event celebrates regional traditions and artistic heritage.',
      'Guests can enjoy a vibrant evening while learning more about the destination and its unique cultural identity.',
    ],
    image: eventImages.localCultureNight,
  },
  {
    id: 'family-game-evening',
    title: 'Family Game Evening',
    dateLabel: 'Jun 26 · 6:30 PM',
    time: '6:30 PM',
    location: 'Family Lounge',
    summary: 'Fun activities for all ages.',
    description: [
      'Bring the entire family together for an evening of games, challenges, and friendly competition. Activities are designed for both children and adults.',
      'Prizes and surprises await participants throughout the event. A great opportunity to create lasting vacation memories.',
    ],
    image: eventImages.familyGameEvening,
  },
  {
    id: 'coffee-tasting-experience',
    title: 'Coffee Tasting Experience',
    dateLabel: 'Jun 27 · 10:00 AM',
    time: '10:00 AM',
    location: 'Coffee Bar',
    summary: 'Explore premium coffee flavors.',
    description: [
      'Discover a variety of specialty coffees sourced from renowned growing regions around the world. Expert baristas will explain roasting methods and tasting techniques.',
      'Guests will sample multiple coffee varieties and learn how different brewing methods influence flavor profiles.',
    ],
    image: eventImages.coffeeTastingExperience,
  },
  {
    id: 'stargazing-night',
    title: 'Stargazing Night',
    dateLabel: 'Jun 27 · 9:00 PM',
    time: '9:00 PM',
    location: 'Observation Point',
    summary: 'Guided astronomy experience outdoors.',
    description: [
      'Join local astronomy enthusiasts for an unforgettable evening under the stars. Telescopes and guidance will be provided throughout the session.',
      'Learn about constellations, planets, and seasonal celestial events while enjoying a peaceful nighttime atmosphere.',
    ],
    image: eventImages.stargazingNight,
  },
  {
    id: 'seafood-dinner-event',
    title: 'Seafood Dinner Event',
    dateLabel: 'Jun 28 · 7:00 PM',
    time: '7:00 PM',
    location: 'Ocean Restaurant',
    summary: 'Fresh seafood tasting menu.',
    description: [
      'Enjoy a specially prepared multi-course seafood dining experience featuring locally sourced ingredients. Each course has been carefully designed by our culinary team.',
      'Guests can expect exceptional flavors, elegant presentation, and a memorable fine dining atmosphere overlooking the water.',
    ],
    image: eventImages.seafoodDinnerEvent,
  },
  {
    id: 'wellness-meditation-hour',
    title: 'Wellness Meditation Hour',
    dateLabel: 'Jun 29 · 9:00 AM',
    time: '9:00 AM',
    location: 'Zen Garden',
    summary: 'Mindfulness and relaxation session.',
    description: [
      'Take a break from everyday routines and enjoy a guided meditation experience focused on mindfulness and inner balance. The session promotes relaxation and mental clarity.',
      'Held in the resort’s tranquil garden setting, this activity provides the perfect opportunity to recharge and reconnect with yourself.',
    ],
    image: eventImages.wellnessMeditationHour,
  },
];

export function getEventById(id: string) {
  return RESORT_EVENTS.find(event => event.id === id);
}

export function getEventMetaLine(event: ResortEvent) {
  return `${event.dateLabel} · ${event.location}`;
}
