import type {ImageSourcePropType} from 'react-native';

import {attractionImages} from './attractionAssets';

export type LocalAttraction = {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  summary: string;
  description: string[];
  image: ImageSourcePropType;
};

export const LOCAL_ATTRACTIONS: LocalAttraction[] = [
  {
    id: 'old-town-square',
    title: 'Old Town Square',
    latitude: 41.3275,
    longitude: 19.8187,
    summary: 'Historic architecture and local culture.',
    description: [
      'Explore charming cobblestone streets surrounded by beautifully preserved historic buildings and traditional architecture. The square is home to local cafes, boutique shops, and cultural landmarks that showcase the character of the region. Visitors can enjoy a vibrant atmosphere throughout the day while discovering unique corners of the city.',
      'The area regularly hosts community events, artisan markets, and seasonal celebrations. Numerous restaurants nearby offer authentic local cuisine and regional specialties. It is an ideal destination for guests interested in culture, history, and photography.',
    ],
    image: attractionImages.oldTownSquare,
  },
  {
    id: 'coastal-viewpoint',
    title: 'Coastal Viewpoint',
    latitude: 41.3124,
    longitude: 19.4381,
    summary: 'Panoramic sea and sunset views.',
    description: [
      'This elevated viewpoint offers breathtaking panoramic views of the coastline, crystal-clear waters, and surrounding landscapes. The location is especially popular during sunset when the sky transforms into vibrant shades of orange and red. Comfortable walking paths make the area easily accessible for visitors of all ages.',
      'Guests can relax while enjoying the fresh sea breeze and tranquil surroundings. Several scenic observation points provide excellent opportunities for memorable photographs. It is one of the most recommended attractions for first-time visitors.',
    ],
    image: attractionImages.coastalViewpoint,
  },
  {
    id: 'marina-promenade',
    title: 'Marina Promenade',
    latitude: 41.3158,
    longitude: 19.4542,
    summary: 'Luxury yachts and waterfront walks.',
    description: [
      'The marina promenade features elegant waterfront pathways lined with luxury yachts, stylish cafes, and upscale restaurants. Visitors can enjoy a relaxing stroll while admiring impressive boats and beautiful harbor views. The atmosphere becomes particularly lively during the evening hours.',
      'The promenade offers a variety of dining options ranging from casual cafes to fine dining venues. Live music and seasonal entertainment are often available throughout the year. It is a perfect destination for a sophisticated evening outing.',
    ],
    image: attractionImages.marinaPromenade,
  },
  {
    id: 'historic-fortress',
    title: 'Historic Fortress',
    latitude: 41.3297,
    longitude: 19.8214,
    summary: 'Ancient walls and city views.',
    description: [
      "Step back in time while exploring this historic fortress that has stood as a symbol of the region for centuries. The impressive stone walls and defensive structures provide insight into the area's rich heritage. Elevated positions throughout the site offer spectacular panoramic views.",
      "Visitors can walk through preserved sections of the fortress while learning about important historical events. Informational displays help bring the site's fascinating past to life. The attraction combines history, architecture, and scenic beauty in one location.",
    ],
    image: attractionImages.historicFortress,
  },
  {
    id: 'botanical-gardens',
    title: 'Botanical Gardens',
    latitude: 41.3345,
    longitude: 19.8471,
    summary: 'Exotic plants and peaceful paths.',
    description: [
      'Discover beautifully landscaped gardens featuring a diverse collection of plants, flowers, and trees from around the world. Shaded pathways and peaceful seating areas create a relaxing environment for guests seeking a quiet escape. Seasonal blooms provide changing scenery throughout the year.',
      'The gardens are popular among nature enthusiasts, photographers, and families. Educational displays offer information about rare and exotic plant species. It is an ideal place to enjoy a calm afternoon surrounded by natural beauty.',
    ],
    image: attractionImages.botanicalGardens,
  },
  {
    id: 'lighthouse-point',
    title: 'Lighthouse Point',
    latitude: 41.3012,
    longitude: 19.4206,
    summary: 'Scenic landmark by the sea.',
    description: [
      "Located along the rugged coastline, this picturesque lighthouse has become one of the area's most recognizable landmarks. Visitors can enjoy stunning ocean views while exploring the surrounding pathways and viewing platforms. The location provides a unique combination of maritime history and natural scenery.",
      'The nearby cliffs and shoreline create excellent opportunities for photography. The peaceful atmosphere makes it a favorite destination for couples and solo travelers alike. Many guests visit during sunrise or sunset for the most spectacular views.',
    ],
    image: attractionImages.lighthousePoint,
  },
  {
    id: 'artisan-market',
    title: 'Artisan Market',
    latitude: 41.3239,
    longitude: 19.8098,
    summary: 'Local crafts and handmade goods.',
    description: [
      'Experience local culture through a vibrant marketplace filled with handmade crafts, artwork, and traditional products. Friendly vendors showcase unique items created by regional artisans and small businesses. Visitors can browse a wide variety of souvenirs and specialty goods.',
      'The market offers an authentic glimpse into local traditions and creative craftsmanship. Seasonal food stalls provide opportunities to sample regional delicacies and treats. It is a great place to find memorable gifts and support local creators.',
    ],
    image: attractionImages.artisanMarket,
  },
  {
    id: 'ocean-cliff-trail',
    title: 'Ocean Cliff Trail',
    latitude: 41.2965,
    longitude: 19.4027,
    summary: 'Nature walks with ocean views.',
    description: [
      'Follow a scenic trail that winds along dramatic coastal cliffs overlooking the sparkling sea. The trail offers breathtaking viewpoints, fresh ocean air, and a peaceful natural environment. Well-maintained pathways make the experience enjoyable for casual walkers and active hikers alike.',
      "Throughout the journey, guests can discover personal viewpoints and unique coastal landscapes. The trail is particularly popular among photographers and outdoor enthusiasts. It provides a memorable opportunity to experience the region's natural beauty up close.",
    ],
    image: attractionImages.oceanCliffTrail,
  },
];

export function getAttractionById(id: string) {
  return LOCAL_ATTRACTIONS.find(attraction => attraction.id === id);
}

export function getAttractionCoordinatesLabel(attraction: LocalAttraction) {
  return `${attraction.latitude}, ${attraction.longitude}`;
}

export function getAttractionShareMessage(attraction: LocalAttraction) {
  const mapsUrl = `https://maps.google.com/?q=${attraction.latitude},${attraction.longitude}`;

  return [
    attraction.title,
    getAttractionCoordinatesLabel(attraction),
    '',
    attraction.summary,
    '',
    mapsUrl,
  ].join('\n');
}
