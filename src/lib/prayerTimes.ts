import { CalculationMethodId, AsrJuristicMethod, LocationInfo, PrayerTime } from '../types';

export interface MethodSettings {
  fajrAngle: number;
  ishaAngle?: number;
  ishaIntervalMinutes?: number;
  name: string;
}

export const CALCULATION_METHODS: Record<CalculationMethodId, MethodSettings> = {
  MWL: { fajrAngle: 18, ishaAngle: 17, name: 'Muslim World League' },
  ISNA: { fajrAngle: 15, ishaAngle: 15, name: 'ISNA (North America)' },
  EGYPT: { fajrAngle: 19.5, ishaAngle: 17.5, name: 'Egyptian General Authority' },
  MAKKAH: { fajrAngle: 18.5, ishaIntervalMinutes: 90, name: 'Umm Al-Qura (Makkah)' },
  KARACHI: { fajrAngle: 18, ishaAngle: 18, name: 'University of Islamic Sciences, Karachi' },
  TEHRAN: { fajrAngle: 17.7, ishaAngle: 14, name: 'Institute of Geophysics, Tehran' },
  GULF: { fajrAngle: 19.5, ishaIntervalMinutes: 90, name: 'Gulf Region' },
};

// Kaaba Coordinates
export const KAABA_LAT = 21.422487;
export const KAABA_LNG = 39.826206;

// Helper degree/radian conversions
const d2r = (d: number) => (d * Math.PI) / 180;
const r2d = (r: number) => (r * 180) / Math.PI;

function normalizeAngle(a: number): number {
  a = a % 360;
  return a < 0 ? a + 360 : a;
}

function normalizeHours(h: number): number {
  h = h % 24;
  return h < 0 ? h + 24 : h;
}

/**
 * Solar position formulas for accurate Prayer Times calculation offline
 */
function calculateSolarPosition(julianDay: number) {
  const D = julianDay - 2451545.0;
  const g = normalizeAngle(357.529 + 0.98560028 * D);
  const q = normalizeAngle(280.459 + 0.98564736 * D);
  const L = normalizeAngle(q + 1.915 * Math.sin(d2r(g)) + 0.02 * Math.sin(d2r(2 * g)));
  const e = 23.439 - 0.00000036 * D;

  const ra = r2d(Math.atan2(Math.cos(d2r(e)) * Math.sin(d2r(L)), Math.cos(d2r(L)))) / 15;
  const declination = r2d(Math.asin(Math.sin(d2r(e)) * Math.sin(d2r(L))));
  const eqOfTime = q / 15 - normalizeHours(ra);

  return { declination, eqOfTime };
}

function getJulianDay(date: Date): number {
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  const day = date.getDate();

  if (month <= 2) {
    year -= 1;
    month += 12;
  }

  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);

  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

function getTimeForAngle(
  angle: number,
  lat: number,
  declination: number,
  isCcw: boolean = false
): number | null {
  const cosH =
    (Math.sin(d2r(-angle)) - Math.sin(d2r(lat)) * Math.sin(d2r(declination))) /
    (Math.cos(d2r(lat)) * Math.cos(d2r(declination)));

  if (cosH > 1 || cosH < -1) return null; // Sun doesn't reach angle (polar region)

  const H = r2d(Math.acos(cosH)) / 15;
  return isCcw ? -H : H;
}

function getAsrHour(
  shadowFactor: number, // 1 for standard, 2 for Hanafi
  lat: number,
  declination: number
): number {
  const phi = Math.abs(lat - declination);
  const angle = -r2d(Math.atan(1 / (shadowFactor + Math.tan(d2r(phi)))));
  const cosH =
    (Math.sin(d2r(angle)) - Math.sin(d2r(lat)) * Math.sin(d2r(declination))) /
    (Math.cos(d2r(lat)) * Math.cos(d2r(declination)));

  const H = r2d(Math.acos(Math.min(1, Math.max(-1, cosH)))) / 15;
  return H;
}

export function computePrayerTimes(
  location: LocationInfo,
  date: Date = new Date(),
  methodKey: CalculationMethodId = 'MAKKAH',
  asrJuristic: AsrJuristicMethod = 'Standard'
): {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
} {
  const method = CALCULATION_METHODS[methodKey] || CALCULATION_METHODS.MAKKAH;
  const julianDay = getJulianDay(date);
  const { declination, eqOfTime } = calculateSolarPosition(julianDay);

  // Timezone offset in hours
  const tzOffsetHours = -date.getTimezoneOffset() / 60;

  // Dhuhr solar noon
  const dhuhrHours = 12 + tzOffsetHours - location.longitude / 15 - eqOfTime;

  // Fajr
  const fajrDiff = getTimeForAngle(method.fajrAngle, location.latitude, declination, true);
  const fajrHours = dhuhrHours + (fajrDiff ?? -1.5);

  // Sunrise
  const sunriseDiff = getTimeForAngle(0.833, location.latitude, declination, true);
  const sunriseHours = dhuhrHours + (sunriseDiff ?? -1.0);

  // Sunset / Maghrib
  const sunsetDiff = getTimeForAngle(0.833, location.latitude, declination, false);
  const maghribHours = dhuhrHours + (sunsetDiff ?? 1.0);

  // Asr
  const shadowFactor = asrJuristic === 'Hanafi' ? 2 : 1;
  const asrDiff = getAsrHour(shadowFactor, location.latitude, declination);
  const asrHours = dhuhrHours + asrDiff;

  // Isha
  let ishaHours: number;
  if (method.ishaIntervalMinutes) {
    ishaHours = maghribHours + method.ishaIntervalMinutes / 60;
  } else {
    const ishaDiff = getTimeForAngle(method.ishaAngle || 17, location.latitude, declination, false);
    ishaHours = dhuhrHours + (ishaDiff ?? 1.5);
  }

  const baseDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  const createDate = (decimalHours: number): Date => {
    const hours = Math.floor(decimalHours);
    const minutes = Math.floor((decimalHours - hours) * 60);
    const seconds = Math.floor(((decimalHours - hours) * 60 - minutes) * 60);
    const result = new Date(baseDate);
    result.setHours(hours, minutes, seconds, 0);
    return result;
  };

  return {
    fajr: createDate(fajrHours),
    sunrise: createDate(sunriseHours),
    dhuhr: createDate(dhuhrHours + 2 / 60), // +2 mins for safety buffer
    asr: createDate(asrHours),
    maghrib: createDate(maghribHours + 2 / 60),
    isha: createDate(ishaHours),
  };
}

/**
 * Format Date to 12h time string e.g. "05:14 AM"
 */
export function formatPrayerTime(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 hour is 12
  const strHours = hours < 10 ? `0${hours}` : `${hours}`;
  const strMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
  return `${strHours}:${strMinutes} ${ampm}`;
}

/**
 * Calculate Qibla Bearing angle in degrees from North
 */
export function calculateQiblaAngle(latitude: number, longitude: number): number {
  const phi1 = d2r(latitude);
  const phi2 = d2r(KAABA_LAT);
  const deltaLambda = d2r(KAABA_LNG - longitude);

  const y = Math.sin(deltaLambda);
  const x =
    Math.cos(phi1) * Math.tan(phi2) -
    Math.sin(phi1) * Math.cos(deltaLambda);

  let qibla = r2d(Math.atan2(y, x));
  return normalizeAngle(qibla);
}

/**
 * Distance to Makkah in Kilometers
 */
export function calculateDistanceToKaaba(latitude: number, longitude: number): number {
  const R = 6371; // Earth radius in km
  const dLat = d2r(KAABA_LAT - latitude);
  const dLon = d2r(KAABA_LNG - longitude);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(d2r(latitude)) * Math.cos(d2r(KAABA_LAT)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

/**
 * Hijri Date Converter
 */
export interface HijriDateInfo {
  day: number;
  monthNameEn: string;
  monthNameAr: string;
  monthNameUr: string;
  year: number;
  formattedEn: string;
  formattedAr: string;
  formattedUr: string;
}

const HIJRI_MONTHS_EN = [
  'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
  'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Sha\'ban',
  'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
];

const HIJRI_MONTHS_AR = [
  'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
  'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان',
  'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
];

const HIJRI_MONTHS_UR = [
  'محرم الحرام', 'صفر المظفر', 'ربیع الاول', 'ربیع الثانی',
  'جمادی الاول', 'جمادی الثانی', 'رجب المرجب', 'شعبان المعظم',
  'رمضان المبارک', 'شوال المکرم', 'ذی القعدہ', 'ذی الحجہ'
];

export function getHijriDate(gregorianDate: Date = new Date(), adjustmentDays: number = 0): HijriDateInfo {
  const adjusted = new Date(gregorianDate);
  adjusted.setDate(adjusted.getDate() + adjustmentDays);

  const day = adjusted.getDate();
  const month = adjusted.getMonth();
  const year = adjusted.getFullYear();

  let m = month + 1;
  let y = year;
  if (m < 3) {
    y -= 1;
    m += 12;
  }

  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;

  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l1 = l - 10631 * n + 354;
  const j = Math.floor((10985 - l1) / 5316) * Math.floor((50 * l1) / 17719) + Math.floor(l1 / 5670) * Math.floor((43 * l1) / 15238);
  const l2 = l1 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  
  const hMonth = Math.floor((24 * l2) / 709);
  const hDay = l2 - Math.floor((709 * hMonth) / 24);
  const hYear = 30 * n + j - 30;

  const monthIdx = Math.max(0, Math.min(11, hMonth - 1));

  return {
    day: hDay,
    monthNameEn: HIJRI_MONTHS_EN[monthIdx],
    monthNameAr: HIJRI_MONTHS_AR[monthIdx],
    monthNameUr: HIJRI_MONTHS_UR[monthIdx],
    year: hYear,
    formattedEn: `${hDay} ${HIJRI_MONTHS_EN[monthIdx]} ${hYear} AH`,
    formattedAr: `${hDay} ${HIJRI_MONTHS_AR[monthIdx]} ${hYear} هـ`,
    formattedUr: `${hDay} ${HIJRI_MONTHS_UR[monthIdx]} ${hYear} ہجری`,
  };
}
