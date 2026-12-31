import { NORTH_NORTHEAST_DISHES } from "./must-eat/north-northeast";
import { EAST_CHINA_DISHES } from "./must-eat/east";
import { SOUTHWEST_CENTRAL_DISHES } from "./must-eat/southwest-central";
import { SOUTH_NORTHWEST_DISHES } from "./must-eat/south-northwest";
import { PROVINCE_FOOD_META, type MustEatDish, type ProvinceId } from "./must-eat/types";

export * from "./must-eat/types";

export const MUST_EAT_DISHES: MustEatDish[] = [
  ...NORTH_NORTHEAST_DISHES,
  ...EAST_CHINA_DISHES,
  ...SOUTHWEST_CENTRAL_DISHES,
  ...SOUTH_NORTHWEST_DISHES,
];

export function getDishesByProvince(provinceId: ProvinceId): MustEatDish[] {
  return MUST_EAT_DISHES.filter((dish) => dish.provinceId === provinceId);
}

export const PROVINCE_DISH_COUNTS: Record<ProvinceId, number> = Object.fromEntries(
  PROVINCE_FOOD_META.map((province) => [province.id, getDishesByProvince(province.id).length])
) as Record<ProvinceId, number>;
