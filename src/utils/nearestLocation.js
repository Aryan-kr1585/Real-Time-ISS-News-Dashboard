import { getDistanceKm } from "./haversine.js";

const REFERENCE_LOCATIONS = [
  { name: "New York", country: "United States", latitude: 40.7128, longitude: -74.006 },
  { name: "Los Angeles", country: "United States", latitude: 34.0522, longitude: -118.2437 },
  { name: "Houston", country: "United States", latitude: 29.7604, longitude: -95.3698 },
  { name: "Mexico City", country: "Mexico", latitude: 19.4326, longitude: -99.1332 },
  { name: "Rio de Janeiro", country: "Brazil", latitude: -22.9068, longitude: -43.1729 },
  { name: "Buenos Aires", country: "Argentina", latitude: -34.6037, longitude: -58.3816 },
  { name: "London", country: "United Kingdom", latitude: 51.5072, longitude: -0.1276 },
  { name: "Paris", country: "France", latitude: 48.8566, longitude: 2.3522 },
  { name: "Berlin", country: "Germany", latitude: 52.52, longitude: 13.405 },
  { name: "Cairo", country: "Egypt", latitude: 30.0444, longitude: 31.2357 },
  { name: "Cape Town", country: "South Africa", latitude: -33.9249, longitude: 18.4241 },
  { name: "Lagos", country: "Nigeria", latitude: 6.5244, longitude: 3.3792 },
  { name: "Nairobi", country: "Kenya", latitude: -1.2864, longitude: 36.8172 },
  { name: "Dubai", country: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708 },
  { name: "Mumbai", country: "India", latitude: 19.076, longitude: 72.8777 },
  { name: "New Delhi", country: "India", latitude: 28.6139, longitude: 77.209 },
  { name: "Singapore", country: "Singapore", latitude: 1.3521, longitude: 103.8198 },
  { name: "Hong Kong", country: "China", latitude: 22.3193, longitude: 114.1694 },
  { name: "Tokyo", country: "Japan", latitude: 35.6762, longitude: 139.6503 },
  { name: "Seoul", country: "South Korea", latitude: 37.5665, longitude: 126.978 },
  { name: "Sydney", country: "Australia", latitude: -33.8688, longitude: 151.2093 },
  { name: "Auckland", country: "New Zealand", latitude: -36.8509, longitude: 174.7645 },
  { name: "Honolulu", country: "United States", latitude: 21.3099, longitude: -157.8581 },
  { name: "Anchorage", country: "United States", latitude: 61.2181, longitude: -149.9003 },
  { name: "Reykjavik", country: "Iceland", latitude: 64.1466, longitude: -21.9426 },
  { name: "Moscow", country: "Russia", latitude: 55.7558, longitude: 37.6173 },
  { name: "Beijing", country: "China", latitude: 39.9042, longitude: 116.4074 },
  { name: "Perth", country: "Australia", latitude: -31.9523, longitude: 115.8613 },
  { name: "Santiago", country: "Chile", latitude: -33.4489, longitude: -70.6693 },
  { name: "Jakarta", country: "Indonesia", latitude: -6.2088, longitude: 106.8456 },
];

export function findNearestLocation(latitude, longitude) {
  const currentPoint = { latitude, longitude };

  const nearest = REFERENCE_LOCATIONS.reduce(
    (bestLocation, location) => {
      const distance = getDistanceKm(currentPoint, location);

      if (distance < bestLocation.distance) {
        return {
          ...location,
          distance,
        };
      }

      return bestLocation;
    },
    { distance: Number.POSITIVE_INFINITY },
  );

  const roundedDistance = Math.round(nearest.distance).toLocaleString();

  if (nearest.distance > 1200) {
    return `Open ocean, nearest ${nearest.name}, ${nearest.country} (${roundedDistance} km)`;
  }

  return `${nearest.name}, ${nearest.country} (${roundedDistance} km)`;
}
