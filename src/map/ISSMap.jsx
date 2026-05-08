import L from "leaflet";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap } from "react-leaflet";

function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.setView([position.latitude, position.longitude], map.getZoom(), {
        animate: true,
        duration: 0.8,
      });
    }
  }, [map, position]);

  return null;
}

export default function ISSMap({ position, trajectory }) {
  const issIcon = useMemo(
    () =>
      L.divIcon({
        className: "",
        html: '<div class="iss-marker"><span>ISS</span></div>',
        iconAnchor: [21, 21],
        popupAnchor: [0, -20],
      }),
    [],
  );

  const path = trajectory.slice(-15).map((point) => [point.latitude, point.longitude]);
  const center = position ? [position.latitude, position.longitude] : [20, 0];

  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-1 border-b border-slate-200 p-4 dark:border-slate-800">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Orbital map
        </p>
        <h2 className="text-xl font-semibold text-slate-950 dark:text-white">ISS live position</h2>
      </div>

      <div className="h-[420px]">
        <MapContainer center={center} zoom={3} minZoom={2} scrollWheelZoom className="h-full">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {path.length > 1 ? (
            <Polyline
              positions={path}
              pathOptions={{
                color: "#06b6d4",
                opacity: 0.85,
                weight: 3,
              }}
            />
          ) : null}
          {position ? (
            <>
              <RecenterMap position={position} />
              <Marker icon={issIcon} position={[position.latitude, position.longitude]}>
                <Popup>
                  <strong>International Space Station</strong>
                  <br />
                  Lat: {position.latitude.toFixed(4)}
                  <br />
                  Lon: {position.longitude.toFixed(4)}
                </Popup>
              </Marker>
            </>
          ) : null}
        </MapContainer>
      </div>
    </section>
  );
}
