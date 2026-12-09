import data from '../data/vitamin-d-food-profiles.json';

export const FOOD_DIRECTORY = '/vitamin-d-foods/reference/';

interface FoodRecord {
  fdcId: number;
  name: string;
  mcgPer100g: number;
  portion?: string;
  portionGrams?: number;
}

interface FoodProfile {
  slug: string;
  name: string;
  group: string;
  note: string;
  records: FoodRecord[];
}

export const profiles: FoodProfile[] = data;
export const groups = [...new Set(profiles.map(({ group }) => group))];

export function foodReferenceUrl(slug: string) {
  return `${FOOD_DIRECTORY}${slug}/`;
}

export const USDA_DATASET_URL = 'https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip';

export function groupAnchor(group: string) {
  return group.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-');
}

export function vitaminDAmount(value: number) {
  return value > 0 && value < 0.01 ? '<0.01' : new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 2,
  }).format(value);
}
