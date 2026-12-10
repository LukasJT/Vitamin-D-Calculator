import ingredientProfiles from '../data/vitamin-d-food-profiles.json';
import mealProfiles from '../data/vitamin-d-meal-profiles.json';

export const FOOD_DIRECTORY = '/vitamin-d-foods/reference/';

interface Portion {
  portion: string;
  portionGrams: number;
}

interface FoodRecord {
  fdcId: number;
  name: string;
  mcgPer100g: number;
  portion?: string;
  portionGrams?: number;
  foodCode?: string;
  otherPortions?: Portion[];
}

interface FoodProfile {
  slug: string;
  name: string;
  group: string;
  note: string;
  records: FoodRecord[];
  ingredients?: string[];
  source: 'legacy' | 'survey';
}

const rawProfiles = [
  { source: 'legacy', title: 'Ingredients and individual foods', id: 'individual-foods', items: ingredientProfiles },
  { source: 'survey', title: 'Prepared meals and drinks', id: 'prepared-meals', items: mealProfiles },
] as const;

export const catalogs = rawProfiles.map(({ source, title, id, items }) => ({
  title,
  id,
  groups: [...new Set(items.map((food) => food.group))],
  items: items.map((food): FoodProfile => ({ ...food, source })),
}));

export const profiles = catalogs.flatMap(({ items }) => items);

export function foodReferenceUrl(slug: string) {
  return `${FOOD_DIRECTORY}${slug}/`;
}

export const foodSources = {
  legacy: {
    name: 'USDA FoodData Central, Standard Reference Legacy',
    url: 'https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip',
    format: 'CSV archive',
  },
  survey: {
    name: 'USDA Food and Nutrient Database for Dietary Studies, 2021–2023',
    url: 'https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_json_2024-10-31.zip',
    format: 'JSON archive',
  },
};

export function groupAnchor(group: string) {
  return group.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-');
}

export function vitaminDAmount(value: number) {
  return value > 0 && value < 0.01 ? '<0.01' : new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 2,
  }).format(value);
}
