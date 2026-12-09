import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { RESUME_PLACES, type ResumePlace } from '../data/content';

type BaseLayerMode = 'theme' | 'satellite';

export function GujaratResumeMap({
  dark,
  activePlaceId,
  onSelectPlace,
  heightClass = 'h-[380px]',
}: {
  dark: boolean;
  activePlaceId: string;
  onSelectPlace: (place: ResumePlace) => void;
  heightClass?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);
  const [layerMode, setLayerMode] = useState<BaseLayerMode>('theme');

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [22.65, 72.15],
      zoom: 7,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    RESUME_PLACES.forEach((place) => {
      const icon = L.divIcon({
        className: '',
        html: '<div class="pin-dot"></div>',
        iconSize: [13, 13],
        iconAnchor: [6, 6],
      });
      const marker = L.marker(place.coords, { icon }).addTo(map);
      marker.bindTooltip(place.name, { direction: 'top', offset: [0, -8] });
      marker.on('click', () => {
        onSelectPlace(place);
      });
    });

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileRef.current) {
      map.removeLayer(tileRef.current);
    }

    const url =
      layerMode === 'satellite'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : dark
          ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
          : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';

    tileRef.current = L.tileLayer(url, {
      attribution: 'Tiles © Esri',
      maxZoom: 17,
    }).addTo(map);
  }, [dark, layerMode]);

  useEffect(() => {
    const map = mapRef.current;
    const place = RESUME_PLACES.find((p) => p.id === activePlaceId);
    if (map && place) {
      map.flyTo(place.coords, 9, { duration: 0.7 });
    }
  }, [activePlaceId]);

  return (
    <div className="relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
      <div ref={containerRef} className={`${heightClass} w-full`} />
      <div className="absolute top-3 right-3 z-[400] flex items-center gap-1 rounded-lg border border-zinc-300 bg-white/90 p-1 text-[11px] font-mono shadow-sm backdrop-blur-sm dark:border-zinc-700 dark:bg-black/85">
        <button
          type="button"
          onClick={() => setLayerMode('theme')}
          className={`rounded px-2.5 py-1 transition ${
            layerMode === 'theme'
              ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-black font-semibold'
              : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
          }`}
        >
          Basemap
        </button>
        <button
          type="button"
          onClick={() => setLayerMode('satellite')}
          className={`rounded px-2.5 py-1 transition ${
            layerMode === 'satellite'
              ? 'bg-emerald-600 text-white dark:bg-emerald-400 dark:text-black font-semibold'
              : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
          }`}
        >
          Satellite
        </button>
      </div>
    </div>
  );
}
