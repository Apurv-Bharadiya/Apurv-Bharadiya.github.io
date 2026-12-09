import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Radar, ArrowUpRight } from 'lucide-react';
import { STUDY_SITES, type StudySite } from '../data/profile';

type BasemapMode = 'dark' | 'satellite' | 'topo';

interface BasinMapProps {
  onCoordsChange: (coordsText: string) => void;
}

export function BasinMap({ onCoordsChange }: BasinMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<Record<BasemapMode, L.TileLayer> | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  const [basemap, setBasemap] = useState<BasemapMode>('dark');
  const [selected, setSelected] = useState<StudySite>(STUDY_SITES[0]);
  const [cursorCoords, setCursorCoords] = useState('23.0600° N, 72.5900° E');

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [22.65, 73.15],
      zoom: 7,
      zoomControl: true,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    const tileLayers: Record<BasemapMode, L.TileLayer> = {
      dark: L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 16, attribution: 'Tiles © Esri' }
      ),
      satellite: L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 18, attribution: 'Imagery © Esri' }
      ),
      topo: L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 17, attribution: 'Topo © Esri' }
      ),
    };
    layersRef.current = tileLayers;
    tileLayers.dark.addTo(map);

    map.on('mousemove', (e: L.LeafletMouseEvent) => {
      const lat = e.latlng.lat.toFixed(4);
      const lng = e.latlng.lng.toFixed(4);
      setCursorCoords(`${lat}° N, ${lng}° E`);
      onCoordsChange(`${lat}°N, ${lng}°E`);
    });

    STUDY_SITES.forEach((site) => {
      const icon = L.divIcon({
        className: 'custom-hydro-marker',
        html: `<div class="hydro-pin" data-pin-id="${site.id}"><span class="hydro-pin-ring" style="background:${site.color}55;"></span><span class="hydro-pin-core" style="background:${site.color};"></span></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
        popupAnchor: [0, -12],
      });

      const marker = L.marker(site.coords, { icon }).addTo(map);
      marker.bindPopup(
        `<div style="min-width:190px;">
          <div style="font-family:JetBrains Mono,monospace;font-size:10px;color:${site.color};text-transform:uppercase;margin-bottom:3px;">${site.badge}</div>
          <div style="font-weight:700;font-size:13px;color:#F8F9FA;">${site.title}</div>
          <div style="font-size:11px;color:#a1a1aa;margin-top:3px;">${site.coords[0].toFixed(3)}°N, ${site.coords[1].toFixed(3)}°E</div>
        </div>`
      );
      marker.on('click', () => setSelected(site));
      markersRef.current[site.id] = marker;
    });

    markersRef.current[STUDY_SITES[0].id]?.openPopup();

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [onCoordsChange]);

  useEffect(() => {
    const map = mapRef.current;
    const layers = layersRef.current;
    if (!map || !layers) return;
    (Object.keys(layers) as BasemapMode[]).forEach((k) => {
      if (map.hasLayer(layers[k])) map.removeLayer(layers[k]);
    });
    layers[basemap].addTo(map);
  }, [basemap]);

  const handleSelectSite = (site: StudySite) => {
    setSelected(site);
    const map = mapRef.current;
    const marker = markersRef.current[site.id];
    if (map && marker) {
      map.flyTo(site.coords, 8, { duration: 0.75 });
      marker.openPopup();
    }
  };

  return (
    <div>
      {/* Header + Basemap Switcher */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-hydro">
            01 / Interactive Spatial Explorer
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Gujarat River Basin &amp; Engineering Map
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Click any basin marker to inspect sensor datasets, hydraulic methodologies, and verified open-source workflows. Public CWC basin reference coordinates shown.
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-white/10 bg-zinc-950 p-1 text-xs font-medium">
          {(
            [
              ['dark', 'Dark GIS'],
              ['satellite', 'Satellite'],
              ['topo', 'Topographic'],
            ] as [BasemapMode, string][]
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => setBasemap(mode)}
              className={`rounded-lg px-3 py-1.5 transition ${
                basemap === mode
                  ? 'bg-hydro font-semibold text-black'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick-jump basin chips */}
      <div className="mt-5 flex flex-wrap gap-2">
        {STUDY_SITES.map((site) => {
          const active = selected.id === site.id;
          return (
            <button
              key={site.id}
              type="button"
              onClick={() => handleSelectSite(site)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                active
                  ? 'border-hydro bg-hydro/15 text-white'
                  : 'border-white/10 bg-zinc-950 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
              }`}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: site.color }} />
              {site.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Map + Project Inspector */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="amoled-card relative overflow-hidden rounded-2xl p-2 lg:col-span-7">
          <div ref={mapContainerRef} className="h-[440px] w-full rounded-xl sm:h-[500px]" />
          <div className="pointer-events-none absolute bottom-5 left-5 z-[400] flex items-center gap-2 rounded-lg border border-white/10 bg-black/90 px-3 py-1.5 font-mono text-[11px] text-zinc-200 backdrop-blur">
            <span className="text-hydro">EPSG:4326</span>
            <span className="text-zinc-600">|</span>
            <span>{cursorCoords}</span>
          </div>
        </div>

        <aside className="amoled-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-hydro/15 text-hydro">
                  <Radar className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-hydro">
                  Project Inspector
                </span>
              </div>
              <span className="rounded-full border border-ndvi/40 bg-ndvi/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ndvi">
                {selected.badge}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold text-white">{selected.title}</h3>
            <p className="mt-1 font-mono text-xs text-zinc-500">{selected.basin}</p>
            <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">{selected.summary}</p>

            <div className="mt-5 space-y-3">
              <div className="rounded-xl border border-white/8 bg-black/70 p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-hydro">
                  Sensors &amp; Datasets
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">{selected.sensors}</p>
              </div>
              <div className="rounded-xl border border-white/8 bg-black/70 p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-ndvi">
                  Methodology &amp; Models
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">{selected.method}</p>
              </div>
              <div className="rounded-xl border border-white/8 bg-black/70 p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                  Verified Key Findings
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-200">{selected.findings}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selected.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-black px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
            {selected.links.map((lk) => (
              <a
                key={lk.label}
                href={lk.url}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  lk.primary
                    ? 'inline-flex items-center gap-1 rounded-lg bg-hydro px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-cyan-300'
                    : 'inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-hydro hover:text-hydro'
                }
              >
                {lk.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
