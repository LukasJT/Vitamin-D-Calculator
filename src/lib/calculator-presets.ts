import { LOCATIONS_BY_ID, type LocationRecord } from '../data/locations';
import type { AgeGroup, FitzpatrickType, SurfaceType } from './types';

export const CLOTHING_PRESETS = {
  winter: 0.10,
  'long-sleeves': 0.15,
  't-shirt': 0.25,
  shorts: 0.40,
  'tank-top': 0.55,
  swimwear: 0.80,
} as const;

export interface CalculatorPreset {
  location?: LocationRecord;
  skinType: FitzpatrickType;
  ageGroup: AgeGroup;
  exposedSkin: number;
  month: number;
  warning?: string;
}

const DEFAULTS: Omit<CalculatorPreset, 'location' | 'warning'> = {
  skinType: 2,
  ageGroup: 'adult',
  exposedSkin: CLOTHING_PRESETS['long-sleeves'],
  month: new Date().getMonth() + 1,
};

export function parseCalculatorPreset(search: string): CalculatorPreset {
  const params = new URLSearchParams(search);
  const locationId = params.get('location');
  const location = locationId ? LOCATIONS_BY_ID.get(locationId) : undefined;

  const skinValue = Number(params.get('skin'));
  const skinType = Number.isInteger(skinValue) && skinValue >= 1 && skinValue <= 6
    ? skinValue as FitzpatrickType
    : DEFAULTS.skinType;

  const clothingKey = params.get('clothing') as keyof typeof CLOTHING_PRESETS | null;
  const exposedSkin = clothingKey && clothingKey in CLOTHING_PRESETS
    ? CLOTHING_PRESETS[clothingKey]
    : DEFAULTS.exposedSkin;

  const monthValue = Number(params.get('month'));
  const month = Number.isInteger(monthValue) && monthValue >= 1 && monthValue <= 12
    ? monthValue
    : DEFAULTS.month;

  return {
    location,
    skinType,
    ageGroup: 'adult',
    exposedSkin,
    month,
    warning: locationId && !location ? 'That location preset was not found. Showing the default location instead.' : undefined,
  };
}

export function calculatorPresetUrl(location: LocationRecord, month = 1): string {
  const params = new URLSearchParams({
    location: location.id,
    skin: '2',
    clothing: 'long-sleeves',
    month: String(month),
  });
  return `/?${params.toString()}#calculator`;
}
