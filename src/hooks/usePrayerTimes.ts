import { useState, useEffect } from 'react';
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
import { DHAKA_COORDINATES } from '../lib/adhan-utils';

export const usePrayerTimes = () => {
  const [coords, setCoords] = useState<Coordinates>(DHAKA_COORDINATES);
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [locationName, setLocationName] = useState<string>('Dhaka, Bangladesh');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const newCoords = new Coordinates(latitude, longitude);
          setCoords(newCoords);
          setLocationName('Current Location');
        },
        (error) => {
          console.error("Geolocation error:", error);
          // Fallback handled by default state (Dhaka)
        }
      );
    }
  }, []);

  useEffect(() => {
    const date = new Date();
    // Defaulting to Muslim World League, can be configurable later
    const times = new PrayerTimes(coords, date, CalculationMethod.MuslimWorldLeague());
    setPrayerTimes(times);
    setLoading(false);
  }, [coords]);

  return { prayerTimes, locationName, loading };
};
