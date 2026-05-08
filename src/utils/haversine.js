const EARTH_RADIUS_KM = 6371;

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function toMilliseconds(timestamp) {
  return timestamp < 1_000_000_000_000 ? timestamp * 1000 : timestamp;
}

export function getDistanceKm(start, end) {
  const latitudeDistance = toRadians(end.latitude - start.latitude);
  const longitudeDistance = toRadians(end.longitude - start.longitude);
  const startLatitude = toRadians(start.latitude);
  const endLatitude = toRadians(end.latitude);

  const a =
    Math.sin(latitudeDistance / 2) * Math.sin(latitudeDistance / 2) +
    Math.cos(startLatitude) *
      Math.cos(endLatitude) *
      Math.sin(longitudeDistance / 2) *
      Math.sin(longitudeDistance / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

export function calculateSpeedKmh(previousPosition, currentPosition) {
  const timeDifferenceHours =
    (toMilliseconds(currentPosition.timestamp) - toMilliseconds(previousPosition.timestamp)) /
    (1000 * 60 * 60);

  if (timeDifferenceHours <= 0) {
    return 0;
  }

  return getDistanceKm(previousPosition, currentPosition) / timeDifferenceHours;
}
