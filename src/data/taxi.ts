export type TaxiTier = {
  id: string;
  title: string;
  description: string;
  ratePerKm: string;
  estimatedWaitMinutes: number;
};

export const TAXI_TIERS: TaxiTier[] = [
  {
    id: 'economy',
    title: 'Economy',
    description: 'Compact sedan · up to 3 passengers',
    ratePerKm: '$1.20 / km',
    estimatedWaitMinutes: 8,
  },
  {
    id: 'standard',
    title: 'Standard',
    description: 'Midsize sedan · up to 4 passengers',
    ratePerKm: '$1.80 / km',
    estimatedWaitMinutes: 5,
  },
  {
    id: 'family',
    title: 'Family',
    description: 'SUV with luggage space · 6 passengers',
    ratePerKm: '$2.20 / km',
    estimatedWaitMinutes: 10,
  },
  {
    id: 'premium',
    title: 'Premium',
    description: 'Luxury vehicle · complimentary water',
    ratePerKm: '$3.50 / km',
    estimatedWaitMinutes: 3,
  },
];

export function getTaxiTierById(id: string) {
  return TAXI_TIERS.find(tier => tier.id === id);
}
