import { useCallback, useEffect, useRef, useState } from "react";
import { fetchISSLocation, fetchPeopleInSpace } from "../services/issService.js";
import { calculateSpeedKmh } from "../utils/haversine.js";
import { formatTime } from "../utils/date.js";
import { findNearestLocation } from "../utils/nearestLocation.js";
import useInterval from "./useInterval.js";

export default function useISS() {
  const previousPositionRef = useRef(null);
  const [currentPosition, setCurrentPosition] = useState(null);
  const [positionHistory, setPositionHistory] = useState([]);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [astronauts, setAstronauts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [astronautLoading, setAstronautLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [astronautError, setAstronautError] = useState("");
  const [warning, setWarning] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);

  const loadISSLocation = useCallback(async ({ silent = false } = {}) => {
    if (!silent) {
      setIsRefreshing(true);
    }

    try {
      const nextPosition = await fetchISSLocation();
      const previousPosition = previousPositionRef.current;
      const speed = previousPosition ? calculateSpeedKmh(previousPosition, nextPosition) : null;

      const enrichedPosition = {
        ...nextPosition,
        speed,
        nearestLocation: findNearestLocation(nextPosition.latitude, nextPosition.longitude),
      };

      previousPositionRef.current = enrichedPosition;
      setCurrentPosition(enrichedPosition);
      setPositionHistory((currentHistory) => [...currentHistory, enrichedPosition].slice(-30));

      if (speed !== null) {
        setSpeedHistory((currentHistory) =>
          [
            ...currentHistory,
            {
              timestamp: enrichedPosition.timestamp,
              time: formatTime(enrichedPosition.timestamp),
              speed: Math.round(speed),
            },
          ].slice(-30),
        );
      }

      setUpdatedAt(Date.now());
      setWarning(enrichedPosition.warning || "");
      setError("");
      return true;
    } catch (requestError) {
      setError(requestError.message || "Unable to refresh ISS data.");
      return false;
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  const loadAstronauts = useCallback(async () => {
    setAstronautLoading(true);

    try {
      const people = await fetchPeopleInSpace();
      setAstronauts(people);
      setAstronautError("");
      return true;
    } catch (requestError) {
      setAstronautError(requestError.message || "Unable to refresh astronaut data.");
      return false;
    } finally {
      setAstronautLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    const [issResult, astronautResult] = await Promise.all([
      loadISSLocation({ silent: false }),
      loadAstronauts(),
    ]);

    return issResult && astronautResult;
  }, [loadAstronauts, loadISSLocation]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useInterval(() => {
    loadISSLocation({ silent: true });
  }, 15000);

  return {
    astronauts,
    astronautError,
    astronautLoading,
    error,
    currentPosition,
    isRefreshing,
    loading,
    position: currentPosition,
    positionCount: positionHistory.length,
    positionHistory,
    refresh,
    speedHistory,
    trajectory: positionHistory.slice(-15),
    updatedAt,
    warning,
  };
}
