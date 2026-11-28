import React, { useEffect, useMemo, useRef, useState } from 'react';
import worldGeoData from '../data/biblicalWorldGeo.json';
import {
  ANCIENT_HIGHWAYS,
  ANCIENT_REGION_LABELS,
  BIBLICAL_RIVERS,
  INLAND_WATERS,
  MODERN_CITIES,
  REGIONAL_TOWERS,
  SACRED_MOUNTAINS,
} from '../data/geography';
import type { BibleBookEntry, HeroPath, RegionalTower, StampType, UserStamp } from '../types/bible';
import {
  MAX_ZOOM,
  MIN_ZOOM,
  baseScaleForViewport,
  buildHeroRoute,
  distanceKm,
  geoToScreen,
  sampleHeroRoute,
  screenToGeo,
  type MapCamera,
} from '../utils/geoProjection';

interface GeoCountry {
  id: string;
  name: string;
  showModernLabel: boolean;
  labelPoint: [number, number] | null;
  polygons: [number, number][][][];
}

const WORLD_GEO = worldGeoData as {
  land: [number, number][][][];
  countries: GeoCountry[];
};
const WORLD_LAND = WORLD_GEO.land;
const WORLD_COUNTRIES = WORLD_GEO.countries;

interface TowerScanWave {
  lon: number;
  lat: number;
  startedAt: number;
}

export interface MapCanvasProps {
  camera: MapCamera;
  onCameraChange: (next: MapCamera) => void;
  books: BibleBookEntry[];
  selectedBookId: string | null;
  illuminatedBooks: Set<string>;
  synchronizedTowers: Set<string>;
  explorerFog: boolean;
  modernOverlayOpacity: number; // 0..1
  heroPathMode: boolean;
  activeHeroPath: HeroPath | null;
  heroProgress: number; // 0..1
  compareHeroPath: HeroPath | null;
  pilgrimMode: boolean;
  pilgrimPos: { lat: number; lon: number };
  sensorActive: boolean;
  stamps: UserStamp[];
  placingStamp: StampType | null;
  activeScanWave: TowerScanWave | null;
  onSelectBook: (book: BibleBookEntry) => void;
  onSelectTower: (tower: RegionalTower) => void;
  onSelectHeroWaypoint: (waypointIndex: number) => void;
  onPlaceStamp: (lat: number, lon: number) => void;
  onMovePilgrim: (lat: number, lon: number) => void;
  onHoverGeo: (info: { lat: number; lon: number; label: string } | null) => void;
}

interface AmbientMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

function drawPolygonPath(
  ctx: CanvasRenderingContext2D,
  ring: [number, number][],
  camera: MapCamera,
  width: number,
  height: number
) {
  if (ring.length < 2) return;
  const [x0, y0] = geoToScreen(ring[0][0], ring[0][1], camera, width, height);
  ctx.moveTo(x0, y0);
  for (let i = 1; i < ring.length; i++) {
    const [x, y] = geoToScreen(ring[i][0], ring[i][1], camera, width, height);
    ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export const MapCanvas: React.FC<MapCanvasProps> = ({
  camera,
  onCameraChange,
  books,
  selectedBookId,
  illuminatedBooks,
  synchronizedTowers,
  explorerFog,
  modernOverlayOpacity,
  heroPathMode,
  activeHeroPath,
  heroProgress,
  compareHeroPath,
  pilgrimMode,
  pilgrimPos,
  sensorActive,
  stamps,
  placingStamp,
  activeScanWave,
  onSelectBook,
  onSelectTower,
  onSelectHeroWaypoint,
  onPlaceStamp,
  onMovePilgrim,
  onHoverGeo,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [viewport, setViewport] = useState({ width: 1280, height: 800 });
  const dragState = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    startCam: MapCamera;
  }>({ active: false, moved: false, startX: 0, startY: 0, startCam: camera });

  const [hoveredEntity, setHoveredEntity] = useState<{
    x: number;
    y: number;
    title: string;
    subtitle: string;
  } | null>(null);

  const motesRef = useRef<AmbientMote[]>([]);

  useEffect(() => {
    // Seed gentle Sheikah dust motes once deterministically
    const seeded: AmbientMote[] = [];
    for (let i = 0; i < 34; i++) {
      const s = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s - Math.floor(s);
      const s2 = Math.sin((i + 71) * 78.233) * 43758.5453;
      const r2 = s2 - Math.floor(s2);
      seeded.push({
        x: r1,
        y: r2,
        vx: 0.00018 + (i % 5) * 0.00005,
        vy: -0.00008 + ((i % 3) - 1) * 0.00005,
        size: 1 + (i % 3) * 0.6,
        alpha: 0.14 + (i % 4) * 0.06,
      });
    }
    motesRef.current = seeded;
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      setViewport({ width: Math.max(320, rect.width), height: Math.max(320, rect.height) });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const heroRoute = useMemo(() => (activeHeroPath ? buildHeroRoute(activeHeroPath) : null), [activeHeroPath]);
  const compareRoute = useMemo(() => (compareHeroPath ? buildHeroRoute(compareHeroPath) : null), [compareHeroPath]);

  // Nearest undiscovered book for Scroll Sensor visual pulse
  const nearestUndiscovered = useMemo(() => {
    if (!sensorActive) return null;
    let best: { book: BibleBookEntry; km: number } | null = null;
    for (const b of books) {
      if (illuminatedBooks.has(b.id)) continue;
      const km = distanceKm(pilgrimPos.lat, pilgrimPos.lon, b.lat, b.lon);
      if (!best || km < best.km) best = { book: b, km };
    }
    return best;
  }, [books, illuminatedBooks, pilgrimPos, sensorActive]);

  // Render frame function
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = viewport;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    let rafId = 0;
    const prefersReducedMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (now: number) => {
      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Deep Obsidian-Slate Sea Backdrop
      const seaGrad = ctx.createRadialGradient(
        width * 0.52,
        height * 0.46,
        width * 0.05,
        width * 0.5,
        height * 0.5,
        width * 0.85
      );
      seaGrad.addColorStop(0, '#13202a');
      seaGrad.addColorStop(0.65, '#0d151d');
      seaGrad.addColorStop(1, '#080d12');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle Cartographic Graticule (Lat/Lon grid every 5°)
      ctx.save();
      ctx.strokeStyle = 'rgba(202, 191, 167, 0.055)';
      ctx.lineWidth = 1;
      for (let lon = 5; lon <= 60; lon += 5) {
        const [x] = geoToScreen(lon, camera.centerLat, camera, width, height);
        if (x >= -10 && x <= width + 10) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
      }
      for (let lat = 20; lat <= 46; lat += 4) {
        const [, y] = geoToScreen(camera.centerLon, lat, camera, width, height);
        if (y >= -10 && y <= height + 10) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
      }
      ctx.restore();

      // 2. Pure Borderless Ancient Landmass Base + Sheikah Topographic Rim Glow
      ctx.save();
      ctx.beginPath();
      for (const poly of WORLD_LAND) {
        drawPolygonPath(ctx, poly[0], camera, width, height);
      }

      // Coastal bathymetry halo
      ctx.strokeStyle = 'rgba(77, 225, 255, 0.14)';
      ctx.lineWidth = 5;
      ctx.stroke();

      // Ancient relief fill (warm obsidian-slate stone — zero modern political lines!)
      ctx.fillStyle = '#1b2429';
      ctx.fill();

      // Crisp etched natural coastline only
      ctx.strokeStyle = 'rgba(224, 210, 182, 0.36)';
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.restore();

      // 3. Topographic Contour Rings around Sacred Mountains & Highlands
      ctx.save();
      for (const peak of SACRED_MOUNTAINS) {
        const [px, py] = geoToScreen(peak.lon, peak.lat, camera, width, height);
        if (px < -120 || px > width + 120 || py < -120 || py > height + 120) continue;
        const baseR = (10 + peak.elevationM / 180) * Math.sqrt(camera.zoom);
        for (let ring = 1; ring <= 3; ring++) {
          ctx.beginPath();
          ctx.ellipse(px, py, baseR * ring * 0.72, baseR * ring * 0.54, -0.25, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(214, 189, 146, ${0.15 - ring * 0.035})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        if (camera.zoom >= peak.minZoom) {
          // Small triangular peak glyph
          ctx.fillStyle = 'rgba(240, 231, 214, 0.65)';
          ctx.beginPath();
          ctx.moveTo(px, py - 5);
          ctx.lineTo(px + 4.5, py + 3);
          ctx.lineTo(px - 4.5, py + 3);
          ctx.closePath();
          ctx.fill();

          ctx.font = '500 10.5px Outfit, sans-serif';
          ctx.fillStyle = 'rgba(220, 206, 179, 0.78)';
          ctx.textAlign = 'center';
          ctx.fillText(peak.name, px, py + 15);
        }
      }
      ctx.restore();

      // 4. Biblical Rivers & Inland Waters
      ctx.save();
      for (const river of BIBLICAL_RIVERS) {
        ctx.beginPath();
        river.coords.forEach(([lon, lat], i) => {
          const [x, y] = geoToScreen(lon, lat, camera, width, height);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = 'rgba(77, 225, 255, 0.42)';
        ctx.lineWidth = river.id === 'euphrates' || river.id === 'nile' || river.id === 'tigris' ? 2.1 : 1.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      for (const water of INLAND_WATERS) {
        ctx.beginPath();
        drawPolygonPath(ctx, water.polygon, camera, width, height);
        ctx.fillStyle = '#0e1d29';
        ctx.fill();
        ctx.strokeStyle = 'rgba(77, 225, 255, 0.5)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        if (camera.zoom >= 2.2) {
          const [lx, ly] = geoToScreen(water.labelPos[0], water.labelPos[1], camera, width, height);
          ctx.font = 'italic 11px "EB Garamond", serif';
          ctx.fillStyle = 'rgba(135, 226, 248, 0.85)';
          ctx.textAlign = 'center';
          ctx.fillText(water.ancientName, lx, ly + 4);
        }
      }
      ctx.restore();

      // 5. Ancient Trade Highways (Via Maris, King's Highway, Patriarchal Ridge, Via Egnatia)
      if (camera.zoom >= 1.1) {
        ctx.save();
        ctx.setLineDash([5, 6]);
        ctx.strokeStyle = 'rgba(240, 179, 66, 0.24)';
        ctx.lineWidth = 1.3;
        for (const road of ANCIENT_HIGHWAYS) {
          ctx.beginPath();
          road.coords.forEach(([lon, lat], i) => {
            const [x, y] = geoToScreen(lon, lat, camera, width, height);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.stroke();
        }
        ctx.restore();
      }

      // 6. MODERN MAP OVERLAY (Real 1:50m Political Borders, Tinted Countries & Modern Cities)
      if (modernOverlayOpacity > 0.01) {
        ctx.save();
        ctx.globalAlpha = modernOverlayOpacity;

        for (const country of WORLD_COUNTRIES) {
          ctx.beginPath();
          for (const poly of country.polygons) {
            drawPolygonPath(ctx, poly[0], camera, width, height);
          }
          // Subtle modern political wash & crisp dashed national boundaries
          ctx.fillStyle = 'rgba(72, 149, 198, 0.09)';
          ctx.fill();
          ctx.setLineDash([4, 3]);
          ctx.strokeStyle = 'rgba(142, 202, 230, 0.82)';
          ctx.lineWidth = 1.25;
          ctx.stroke();

          // Modern country name
          if (country.showModernLabel && country.labelPoint && camera.zoom >= 0.8) {
            const [cx, cy] = geoToScreen(country.labelPoint[0], country.labelPoint[1], camera, width, height);
            if (cx > 16 && cx < width - 16 && cy > 16 && cy < height - 16) {
              ctx.setLineDash([]);
              ctx.font = '600 10.5px Outfit, sans-serif';
              ctx.fillStyle = 'rgba(162, 220, 248, 0.92)';
              ctx.textAlign = 'center';
              ctx.fillText(country.name.toUpperCase(), cx, cy);
            }
          }
        }

        // Modern Cities
        ctx.setLineDash([]);
        for (const city of MODERN_CITIES) {
          if (camera.zoom < city.minZoom) continue;
          const [cx, cy] = geoToScreen(city.lon, city.lat, camera, width, height);
          if (cx < -30 || cx > width + 30 || cy < -30 || cy > height + 30) continue;

          ctx.beginPath();
          ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#0c1116';
          ctx.fill();
          ctx.strokeStyle = '#8ecae6';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.font = '500 10.5px Outfit, sans-serif';
          ctx.fillStyle = '#bfe6f8';
          ctx.textAlign = 'left';
          ctx.fillText(`${city.name} (modern)`, cx + 7, cy + 3);
        }

        ctx.restore();
      }

      // 7. Ancient Region Cartographic Labels (Fade politely as Modern Overlay approaches 100%)
      ctx.save();
      const ancientAlpha = Math.max(0.22, 1 - modernOverlayOpacity * 0.62);
      ctx.globalAlpha = ancientAlpha;
      for (const region of ANCIENT_REGION_LABELS) {
        if (camera.zoom < region.minZoom || camera.zoom > region.maxZoom) continue;
        const [rx, ry] = geoToScreen(region.lon, region.lat, camera, width, height);
        if (rx < -100 || rx > width + 100 || ry < -50 || ry > height + 50) continue;

        ctx.font = region.id === 'r-med' ? 'italic 600 13px Cinzel, serif' : '600 11.5px Cinzel, serif';
        ctx.fillStyle = region.id === 'r-med' ? 'rgba(126, 189, 214, 0.62)' : 'rgba(232, 217, 187, 0.56)';
        ctx.textAlign = 'center';
        ctx.fillText(region.ancientName, rx, ry);
      }
      ctx.restore();

      // 8. Explorer Fog Overlay (dims unsynchronized tower territories when Explorer Fog is active)
      if (explorerFog) {
        ctx.save();
        for (const tower of REGIONAL_TOWERS) {
          if (synchronizedTowers.has(tower.id)) continue;
          const [tx, ty] = geoToScreen(tower.lon, tower.lat, camera, width, height);
          const radPx = tower.radiusDeg * baseScaleForViewport(width) * camera.zoom;
          const fogGrad = ctx.createRadialGradient(tx, ty, radPx * 0.15, tx, ty, radPx);
          fogGrad.addColorStop(0, 'rgba(9, 13, 18, 0.64)');
          fogGrad.addColorStop(0.7, 'rgba(9, 13, 18, 0.42)');
          fogGrad.addColorStop(1, 'rgba(9, 13, 18, 0)');
          ctx.fillStyle = fogGrad;
          ctx.beginPath();
          ctx.arc(tx, ty, radPx, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 9. Active Tower Synchronization Radial Scan Wave
      if (activeScanWave) {
        const elapsed = (now - activeScanWave.startedAt) / 1400;
        if (elapsed >= 0 && elapsed <= 1.2) {
          const [wx, wy] = geoToScreen(activeScanWave.lon, activeScanWave.lat, camera, width, height);
          const r = elapsed * Math.max(width, height) * 0.55;
          ctx.save();
          ctx.beginPath();
          ctx.arc(wx, wy, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(77, 225, 255, ${Math.max(0, 0.85 - elapsed * 0.72)})`;
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(wx, wy, r * 0.82, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(77, 225, 255, ${Math.max(0, 0.45 - elapsed * 0.4)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();
        }
      }

      // 10. HERO'S PATH MODE — Iconic BOTW Luminous Emerald Trail + Comparison Trail
      if (heroPathMode && compareRoute && compareHeroPath) {
        ctx.save();
        ctx.beginPath();
        compareRoute.points.forEach(([lon, lat], idx) => {
          const [x, y] = geoToScreen(lon, lat, camera, width, height);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.setLineDash([6, 5]);
        ctx.strokeStyle = 'rgba(240, 179, 66, 0.55)';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.restore();
      }

      if (heroPathMode && heroRoute && activeHeroPath) {
        const sampled = sampleHeroRoute(heroRoute, heroProgress);

        // Faint full future route guide
        ctx.save();
        ctx.beginPath();
        heroRoute.points.forEach(([lon, lat], idx) => {
          const [x, y] = geoToScreen(lon, lat, camera, width, height);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = 'rgba(77, 242, 150, 0.16)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Active glowing Emerald Trail up to current timeline progress
        if (sampled.trail.length > 1) {
          ctx.beginPath();
          sampled.trail.forEach(([lon, lat], idx) => {
            const [x, y] = geoToScreen(lon, lat, camera, width, height);
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          // Soft outer luminescence
          ctx.shadowColor = 'rgba(77, 242, 150, 0.72)';
          ctx.shadowBlur = 14;
          ctx.strokeStyle = '#4df296';
          ctx.lineWidth = 3.8;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();

          // Bright core thread
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#d4ffea';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // Waypoint Event Markers along the Hero's Path
        activeHeroPath.waypoints.forEach((wp, idx) => {
          const [wx, wy] = geoToScreen(wp.lon, wp.lat, camera, width, height);
          const reached = idx <= sampled.activeWaypointIndex;
          const isCurrent = idx === sampled.activeWaypointIndex;

          if (wp.eventType === 'trial') {
            // Iconic BOTW Crimson X marker for trials, crises, exile, passion
            const s = isCurrent ? 7.5 : 5.5;
            ctx.strokeStyle = reached ? '#f06c5b' : 'rgba(240, 108, 91, 0.4)';
            ctx.lineWidth = isCurrent ? 3 : 2.2;
            ctx.beginPath();
            ctx.moveTo(wx - s, wy - s);
            ctx.lineTo(wx + s, wy + s);
            ctx.moveTo(wx + s, wy - s);
            ctx.lineTo(wx - s, wy + s);
            ctx.stroke();
          } else if (wp.eventType === 'covenant' || wp.eventType === 'miracle') {
            // Luminous Covenant Amber diamond
            const r = isCurrent ? 7.5 : 5.2;
            ctx.beginPath();
            ctx.moveTo(wx, wy - r);
            ctx.lineTo(wx + r, wy);
            ctx.lineTo(wx, wy + r);
            ctx.lineTo(wx - r, wy);
            ctx.closePath();
            ctx.fillStyle = reached ? '#f0b342' : 'rgba(240, 179, 66, 0.32)';
            ctx.fill();
            ctx.strokeStyle = '#0c1116';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(wx, wy, isCurrent ? 6 : 4.2, 0, Math.PI * 2);
            ctx.fillStyle = reached ? '#4df296' : 'rgba(77, 242, 150, 0.3)';
            ctx.fill();
            ctx.strokeStyle = '#0c1116';
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }

          if (isCurrent || camera.zoom >= 2.2) {
            ctx.font = isCurrent ? '600 12px Outfit, sans-serif' : '500 10.5px Outfit, sans-serif';
            ctx.textAlign = 'center';
            const label = `${idx + 1}. ${wp.ancientPlace}`;
            const metrics = ctx.measureText(label);
            const padX = 6;
            ctx.fillStyle = 'rgba(12, 17, 22, 0.84)';
            ctx.fillRect(wx - metrics.width / 2 - padX, wy - 25, metrics.width + padX * 2, 16);
            ctx.fillStyle = isCurrent ? '#4df296' : '#f0e7d6';
            ctx.fillText(label, wx, wy - 13);
          }
        });

        // Hero's Live Travelling Beacon
        const [hx, hy] = geoToScreen(sampled.lon, sampled.lat, camera, width, height);
        const pulse = prefersReducedMotion ? 0 : (Math.sin(now / 260) + 1) * 0.5;
        ctx.beginPath();
        ctx.arc(hx, hy, 11 + pulse * 6, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(77, 242, 150, ${0.65 - pulse * 0.35})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(hx, hy, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = '#4df296';
        ctx.fill();
        ctx.strokeStyle = '#0c1116';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();
      }

      // 11. Regional Sheikah Towers
      ctx.save();
      for (const tower of REGIONAL_TOWERS) {
        const [tx, ty] = geoToScreen(tower.lon, tower.lat, camera, width, height);
        if (tx < -40 || tx > width + 40 || ty < -40 || ty > height + 40) continue;
        const synced = synchronizedTowers.has(tower.id);

        // Subtle outer octagon halo
        ctx.beginPath();
        ctx.arc(tx, ty, 12, 0, Math.PI * 2);
        ctx.fillStyle = synced ? 'rgba(77, 225, 255, 0.16)' : 'rgba(240, 179, 66, 0.16)';
        ctx.fill();
        ctx.strokeStyle = synced ? '#4de1ff' : '#f0b342';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Tower Spire silhouette
        ctx.beginPath();
        ctx.moveTo(tx, ty - 7);
        ctx.lineTo(tx + 4.5, ty + 6);
        ctx.lineTo(tx - 4.5, ty + 6);
        ctx.closePath();
        ctx.fillStyle = synced ? '#4de1ff' : '#f0b342';
        ctx.fill();

        if (camera.zoom >= 1.25 || (tower.id !== 'tower-zion' && tower.id !== 'tower-galilee' && camera.zoom >= 1.0)) {
          ctx.font = '600 9.5px Cinzel, serif';
          const tw = ctx.measureText(tower.name).width + 8;
          ctx.fillStyle = 'rgba(10, 15, 20, 0.72)';
          ctx.fillRect(tx - tw / 2, ty + 13, tw, 13);
          ctx.fillStyle = synced ? '#a8f0ff' : '#f7d288';
          ctx.textAlign = 'center';
          ctx.fillText(tower.name, tx, ty + 23);
        }
      }
      ctx.restore();

      // 12. Bible Book Waypoints (66 Books — smart de-cluttered labels & BOTW Cyan/Amber shrine markers)
      ctx.save();
      const placedLabels: Array<{ x: number; y: number; w: number; h: number }> = [];

      // Prioritize selected book first, then spread across the map
      const sortedBooks = [...books].sort((a, b) => {
        if (a.id === selectedBookId) return -1;
        if (b.id === selectedBookId) return 1;
        return a.order - b.order;
      });

      for (const book of sortedBooks) {
        const [bx, by] = geoToScreen(book.lon, book.lat, camera, width, height);
        if (bx < -24 || bx > width + 24 || by < -24 || by > height + 24) continue;

        const isSelected = book.id === selectedBookId;
        const isIlluminated = illuminatedBooks.has(book.id);
        const radius = isSelected ? 7.5 : heroPathMode ? 4.2 : 5.2;

        // Diamond Shrine Marker
        ctx.beginPath();
        ctx.moveTo(bx, by - radius);
        ctx.lineTo(bx + radius, by);
        ctx.lineTo(bx, by + radius);
        ctx.lineTo(bx - radius, by);
        ctx.closePath();

        if (isSelected) {
          ctx.shadowColor = '#4de1ff';
          ctx.shadowBlur = 12;
          ctx.fillStyle = '#4de1ff';
        } else if (isIlluminated) {
          ctx.shadowBlur = 0;
          ctx.fillStyle = heroPathMode ? 'rgba(77, 225, 255, 0.55)' : '#4de1ff';
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = heroPathMode ? 'rgba(240, 179, 66, 0.45)' : '#f0b342';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#0c1116';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Smart non-overlapping book label
        if (isSelected || (!heroPathMode && camera.zoom >= 1.2)) {
          const text = book.name;
          ctx.font = isSelected ? '600 12px Outfit, sans-serif' : '500 10.5px Outfit, sans-serif';
          const tw = ctx.measureText(text).width + 8;
          const th = 16;
          const lx = bx + 9;
          const ly = by - 8;

          const overlaps =
            !isSelected &&
            placedLabels.some((r) => lx < r.x + r.w && lx + tw > r.x && ly < r.y + r.h && ly + th > r.y);

          if (!overlaps) {
            placedLabels.push({ x: lx, y: ly, w: tw, h: th });
            ctx.fillStyle = isSelected ? 'rgba(12, 26, 36, 0.92)' : 'rgba(12, 17, 22, 0.72)';
            ctx.fillRect(lx - 3, ly, tw, th);
            ctx.fillStyle = isSelected ? '#4de1ff' : isIlluminated ? '#cdeff8' : '#efe6d5';
            ctx.textAlign = 'left';
            ctx.fillText(text, lx + 1, ly + 12);
          }
        }
      }
      ctx.restore();

      // 13. Custom User Stamps
      ctx.save();
      for (const stamp of stamps) {
        const [sx, sy] = geoToScreen(stamp.lon, stamp.lat, camera, width, height);
        ctx.beginPath();
        ctx.arc(sx, sy, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(240, 179, 66, 0.25)';
        ctx.fill();
        ctx.strokeStyle = '#f0b342';
        ctx.lineWidth = 1.7;
        ctx.stroke();

        ctx.fillStyle = '#f0b342';
        ctx.beginPath();
        ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
        ctx.fill();

        if (stamp.note && camera.zoom >= 1.5) {
          ctx.font = '500 10px Outfit, sans-serif';
          ctx.fillStyle = '#f8dea0';
          ctx.textAlign = 'center';
          ctx.fillText(stamp.note, sx, sy - 12);
        }
      }
      ctx.restore();

      // 14. Pilgrim Avatar & Sheikah Scroll Sensor Rings
      if (pilgrimMode) {
        ctx.save();
        const [px, py] = geoToScreen(pilgrimPos.lon, pilgrimPos.lat, camera, width, height);

        if (sensorActive && nearestUndiscovered) {
          const proximity = Math.max(0, 1 - nearestUndiscovered.km / 900);
          const waveSpeed = 900 - proximity * 550;
          const phase = prefersReducedMotion ? 0.5 : (now % waveSpeed) / waveSpeed;
          ctx.beginPath();
          ctx.arc(px, py, 10 + phase * (34 + proximity * 24), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(77, 225, 255, ${(1 - phase) * (0.4 + proximity * 0.45)})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();

          // Subtle bearing tick toward nearest undiscovered scroll
          const [tx, ty] = geoToScreen(nearestUndiscovered.book.lon, nearestUndiscovered.book.lat, camera, width, height);
          const angle = Math.atan2(ty - py, tx - px);
          ctx.beginPath();
          ctx.moveTo(px + Math.cos(angle) * 14, py + Math.sin(angle) * 14);
          ctx.lineTo(px + Math.cos(angle) * 24, py + Math.sin(angle) * 24);
          ctx.strokeStyle = '#4de1ff';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }

        // Pilgrim Cloak/Compass Pin
        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#f0e7d6';
        ctx.fill();
        ctx.strokeStyle = '#4de1ff';
        ctx.lineWidth = 2.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#0c1116';
        ctx.fill();
        ctx.restore();
      }

      // 15. Subtle Drifting Atmospheric Dust Motes (paused under reduced-motion)
      if (!prefersReducedMotion) {
        ctx.save();
        for (const m of motesRef.current) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          ctx.beginPath();
          ctx.arc(m.x * width, m.y * height, m.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(240, 231, 214, ${m.alpha})`;
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [
    activeHeroPath,
    activeScanWave,
    books,
    camera,
    compareHeroPath,
    compareRoute,
    explorerFog,
    heroPathMode,
    heroProgress,
    heroRoute,
    illuminatedBooks,
    modernOverlayOpacity,
    nearestUndiscovered,
    pilgrimMode,
    pilgrimPos,
    selectedBookId,
    sensorActive,
    stamps,
    synchronizedTowers,
    viewport,
  ]);

  // Hit-testing helper for clicks & hovers
  const findHitAt = (sx: number, sy: number) => {
    const { width, height } = viewport;

    // 1. Hero's Path waypoints (highest priority when Hero's Path Mode is active)
    if (heroPathMode && activeHeroPath) {
      for (let i = 0; i < activeHeroPath.waypoints.length; i++) {
        const wp = activeHeroPath.waypoints[i];
        const [wx, wy] = geoToScreen(wp.lon, wp.lat, camera, width, height);
        if (Math.hypot(sx - wx, sy - wy) <= 15) {
          return {
            kind: 'hero-waypoint' as const,
            index: i,
            title: `${activeHeroPath.heroName}: ${wp.title}`,
            subtitle: `${wp.ancientPlace} (${wp.modernPlace}) · ${wp.yearLabel}`,
          };
        }
      }
    }

    // 2. Regional Sheikah Towers
    for (const tower of REGIONAL_TOWERS) {
      const [tx, ty] = geoToScreen(tower.lon, tower.lat, camera, width, height);
      if (Math.hypot(sx - tx, sy - ty) <= 16) {
        return {
          kind: 'tower' as const,
          tower,
          title: tower.name,
          subtitle: `${tower.ancientRegion} · ${synchronizedTowers.has(tower.id) ? 'Synchronized' : 'Click to Synchronize'}`,
        };
      }
    }

    // 3. Bible Book Waypoints
    let bestBook: { book: BibleBookEntry; dist: number } | null = null;
    for (const book of books) {
      const [bx, by] = geoToScreen(book.lon, book.lat, camera, width, height);
      const dist = Math.hypot(sx - bx, sy - by);
      if (dist <= 14 && (!bestBook || dist < bestBook.dist)) {
        bestBook = { book, dist };
      }
    }
    if (bestBook) {
      return {
        kind: 'book' as const,
        book: bestBook.book,
        title: `${bestBook.book.name} (${bestBook.book.originalTitle})`,
        subtitle: `${bestBook.book.primaryLocation} · ${bestBook.book.modernLocation}`,
      };
    }

    return null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragState.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startCam: camera,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (dragState.current.active) {
      const dx = e.clientX - dragState.current.startX;
      const dy = e.clientY - dragState.current.startY;
      if (Math.hypot(dx, dy) > 4) dragState.current.moved = true;

      const scale = baseScaleForViewport(viewport.width) * dragState.current.startCam.zoom;
      const nextLon = Math.max(5, Math.min(58, dragState.current.startCam.centerLon - dx / scale));
      const [_, startLatFromOffset] = screenToGeo(
        viewport.width / 2,
        viewport.height / 2 - dy,
        dragState.current.startCam,
        viewport.width,
        viewport.height
      );
      const nextLat = Math.max(21, Math.min(45, startLatFromOffset));
      onCameraChange({ ...dragState.current.startCam, centerLon: nextLon, centerLat: nextLat });
      setHoveredEntity(null);
      return;
    }

    const [lon, lat] = screenToGeo(sx, sy, camera, viewport.width, viewport.height);
    const hit = findHitAt(sx, sy);
    if (hit) {
      setHoveredEntity({ x: sx, y: sy, title: hit.title, subtitle: hit.subtitle });
      onHoverGeo({ lat, lon, label: hit.title });
    } else {
      setHoveredEntity(null);
      onHoverGeo({ lat, lon, label: 'Biblical Atlas' });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const wasMoved = dragState.current.moved;
    dragState.current.active = false;

    if (wasMoved) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const [lon, lat] = screenToGeo(sx, sy, camera, viewport.width, viewport.height);

    if (placingStamp) {
      onPlaceStamp(lat, lon);
      return;
    }

    const hit = findHitAt(sx, sy);
    if (hit?.kind === 'hero-waypoint') {
      onSelectHeroWaypoint(hit.index);
      return;
    }
    if (hit?.kind === 'tower') {
      onSelectTower(hit.tower);
      return;
    }
    if (hit?.kind === 'book') {
      onSelectBook(hit.book);
      return;
    }

    if (pilgrimMode) {
      onMovePilgrim(lat, lon);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, camera.zoom * factor));
    if (Math.abs(nextZoom - camera.zoom) < 0.001) return;

    // Keep cursor geographic point anchored while zooming
    const [geoLon, geoLat] = screenToGeo(sx, sy, camera, viewport.width, viewport.height);
    const nextCamPreview = { ...camera, zoom: nextZoom };
    const [newSx, newSy] = geoToScreen(geoLon, geoLat, nextCamPreview, viewport.width, viewport.height);
    const scale = baseScaleForViewport(viewport.width) * nextZoom;
    const adjustedLon = Math.max(5, Math.min(58, camera.centerLon + (newSx - sx) / scale));
    const [, adjustedLat] = screenToGeo(
      viewport.width / 2,
      viewport.height / 2 + (newSy - sy),
      nextCamPreview,
      viewport.width,
      viewport.height
    );
    onCameraChange({
      centerLon: adjustedLon,
      centerLat: Math.max(21, Math.min(45, adjustedLat)),
      zoom: nextZoom,
    });
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        cursor: placingStamp ? 'crosshair' : dragState.current.active ? 'grabbing' : hoveredEntity ? 'pointer' : 'grab',
      }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive Biblical World Map with Ancient Geography, Modern Overlay, Regional Towers, and Hero's Path Mode"
        style={{ width: '100%', height: '100%', display: 'block', touchAction: 'none' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          dragState.current.active = false;
          setHoveredEntity(null);
          onHoverGeo(null);
        }}
        onWheel={handleWheel}
      />

      {hoveredEntity && (
        <div
          style={{
            position: 'absolute',
            left: Math.min(viewport.width - 240, Math.max(12, hoveredEntity.x + 14)),
            top: Math.max(76, hoveredEntity.y - 44),
            pointerEvents: 'none',
            zIndex: 27,
            background: 'rgba(14, 21, 28, 0.94)',
            border: '1px solid rgba(77, 225, 255, 0.45)',
            borderRadius: '6px',
            padding: '6px 10px',
            maxWidth: '240px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#f0e7d6' }}>{hoveredEntity.title}</div>
          <div style={{ fontSize: '0.74rem', color: '#cabfa7', marginTop: '2px' }}>{hoveredEntity.subtitle}</div>
        </div>
      )}
    </div>
  );
};
