export function round(value: number, decimals = 1) {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function formatNumber(value: number, decimals = 1) {
  return round(value, decimals).toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatRange(min: number, max: number, decimals = 0) {
  return `${formatNumber(min, decimals)}-${formatNumber(max, decimals)}`;
}
