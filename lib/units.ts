export type UnitSystem = "metric" | "imperial";

export const UNIT_STORAGE_KEY = "coachcraft-units";

export function kgToLb(kg: number) {
  return kg * 2.2046226218;
}

export function lbToKg(lb: number) {
  return lb / 2.2046226218;
}

export function cmToIn(cm: number) {
  return cm / 2.54;
}

export function inToCm(inputInches: number) {
  return inputInches * 2.54;
}

export function litersToFlOz(liters: number) {
  return liters * 33.814;
}

export function flOzToLiters(flOz: number) {
  return flOz / 33.814;
}

export function getWeightUnit(units: UnitSystem) {
  return units === "metric" ? "kg" : "lb";
}

export function getHeightUnit(units: UnitSystem) {
  return units === "metric" ? "cm" : "in";
}

export function getFluidUnit(units: UnitSystem) {
  return units === "metric" ? "L" : "fl oz";
}
