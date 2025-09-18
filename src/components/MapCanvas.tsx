'use client';

import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L, { LatLngExpression } from 'leaflet';
import { useMemo, useState } from 'react';

// Fix default marker assets in Next
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import icon2xUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
const DefaultIcon = L.icon({
  iconUrl: '/leaflet/marker-icon.png',
  iconRetinaUrl: '/leaflet/marker-icon-2x.png',
  shadowUrl: '/leaflet/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

type Pin = {
  id: string;
  lat: number;
  lon: number;
  caption?: string;
  photoUrl?: string; // Day 1: local preview URL
};

function ClickCapture({ onClick }: { onClick: (lat: number, lon: number) => void }) {
  useMapEvents({
    click(e) {
      onClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function MapCanvas() {
  const center = useMemo<LatLngExpression>(() => [36.72, -86.58], []); // Franklin, KY-ish
  const [pins, setPins] = useState<Pin[]>([]);
  const [pending, setPending] = useState<{ lat?: number; lon?: number; file?: File; caption?: string }>({});

  const handleMapClick = (lat: number, lon: number) => setPending(p => ({ ...p, lat, lon }));
  const handleFile = (f?: File) => setPending(p => ({ ...p, file: f }));

  const handleSave = () => {
    if (!pending.lat || !pending.lon || !pending.file) return alert('Click the map and choose a photo first.');
    const localUrl = URL.createObjectURL(pending.file);
    setPins(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        lat: pending.lat!,
        lon: pending.lon!,
        caption: pending.caption || '',
        photoUrl: localUrl,
      },
    ]);
    setPending({});
  };

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_360px] p-4">
      <div className="rounded-2xl overflow-hidden border border-neutral-800">
        <MapContainer center={center} zoom={12} style={{ height: 600, width: '100%' }}>
          <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <ClickCapture onClick={handleMapClick} />
          {pins.map(p => (
            <Marker key={p.id} position={[p.lat, p.lon]}>
              <Popup>
                <div className="space-y-2">
                  {p.photoUrl && <img src={p.photoUrl} alt="pin" className="max-w-[220px] rounded" />}
                  {p.caption && <p className="text-sm">{p.caption}</p>}
                  <p className="text-xs text-neutral-400">
                    {p.lat.toFixed(5)}, {p.lon.toFixed(5)}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="rounded-2xl border border-neutral-800 p-4">
        <h2 className="text-lg font-semibold mb-3">Add a photo pin</h2>
        <ol className="list-decimal list-inside text-sm space-y-1 mb-3 text-neutral-300">
          <li>Click the map (sets the location)</li>
          <li>Select a photo</li>
          <li>Optional: add a caption</li>
          <li>Save</li>
        </ol>

        <div className="space-y-3">
          <div>
            <label className="block text-xs mb-1 text-neutral-400">Map Location</label>
            <div className="text-sm">
              {pending.lat && pending.lon ? (
                <span>{pending.lat.toFixed(5)}, {pending.lon.toFixed(5)}</span>
              ) : (
                <span className="text-neutral-500">Click the map…</span>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs mb-1 text-neutral-400">Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={e => handleFile(e.target.files?.[0])}
              className="block w-full text-sm file:mr-3 file:px-3 file:py-1.5 file:rounded file:border-0 file:bg-neutral-200 file:text-neutral-900 file:cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs mb-1 text-neutral-400">Caption</label>
            <input
              type="text"
              placeholder="e.g., Lucky clover!"
              value={pending.caption || ''}
              onChange={e => setPending(p => ({ ...p, caption: e.target.value }))}
              className="w-full rounded border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm"
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full rounded-xl bg-emerald-500/90 hover:bg-emerald-400 text-neutral-900 font-semibold py-2"
          >
            Save Pin (Local)
          </button>

          <p className="text-xs text-neutral-500">
            Day 1 saves locally for demo. Day 2 sends to ArcGIS feature layer with attachments.
          </p>
        </div>
      </div>
    </div>
  );
}
