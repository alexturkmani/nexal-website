/** Thermochemical kilocalorie in kilojoules. Food labels often round this to 4.2 for mental maths. */
export const KJ_PER_KCAL = 4.184;

export const kjToKcal = (kj: number) => kj / KJ_PER_KCAL;
export const kcalToKj = (kcal: number) => kcal * KJ_PER_KCAL;

/** Values people commonly look up, including the 8,700 kJ reference diet used on Australian and New Zealand labels. */
export const commonKj = [100, 250, 500, 1000, 1500, 2000, 2500, 5000, 8700, 10000];
export const commonKcal = [50, 100, 200, 300, 500, 1000, 1500, 1800, 2000, 2500];
