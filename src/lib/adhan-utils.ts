import { Coordinates, CalculationMethod, PrayerTimes, SunnahTimes } from 'adhan';
import { format } from 'date-fns';

export interface LocationData {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

export const DHAKA_COORDINATES = new Coordinates(23.8103, 90.4125);

export function getPrayerTimes(date: Date, coords: Coordinates, method = CalculationMethod.MuslimWorldLeague()) {
  const prayerTimes = new PrayerTimes(coords, date, method);
  return prayerTimes;
}

export function formatPrayerTime(time: Date, locale = 'en-US') {
  return format(time, 'hh:mm a');
}

export function getNextPrayer(prayerTimes: PrayerTimes) {
  const next = prayerTimes.nextPrayer();
  if (next === 'none') {
    // If no next prayer today, it's either Fajr tomorrow or something went wrong
    return 'fajr';
  }
  return next;
}
