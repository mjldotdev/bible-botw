import type { HeroPath } from '../types/bible';

/**
 * Web Mercator projection helpers anchored around the Biblical World
 * (Centered near 34°N, 34°E — the Eastern Mediterranean & Fertile Crescent).
 */

export interface MapCamera {
  centerLon: number;
  centerLat: number;
  /** Pixels per Mercator degree-unit scaled by zoom (1.0 = full Biblical world overview) */
  zoom: number;
}

export const DEFAULT_CAMERA: MapCamera = {
  centerLon: 34.8,
  centerLat: 33.6,
  zoom: 1.15,
};

export const MIN_ZOOM = 0.72;
export const MAX_ZOOM = 14.0;

/** Project lat (degrees) into Web Mercator Y (degrees-equivalent scale) */
export function latToMercY(lat: number): number {
  const clamped = Math.max(-80, Math.min(80, lat));
  const rad = (clamped * Math.PI) / 180;
  return (Math.log(Math.tan(Math.PI / 4 + rad / 2)) * 180) / Math.PI;
}

export function mercYToLat(y: number): number {
  const rad = (y * Math.PI) / 180;
  return ((2 * Math.atan(Math.exp(rad)) - Math.PI / 2) * 180) / Math.PI;
}

/** Pixels per longitude degree at zoom = 1 given viewport width */
export function baseScaleForViewport(width: number): number {
  return Math.max(16, width / 44);
}

export function geoToScreen(
  lon: number,
  lat: number,
  camera: MapCamera,
  width: number,
  height: number
): [number, number] {
  const scale = baseScaleForViewport(width) * camera.zoom;
  const dx = (lon - camera.centerLon) * scale;
  const dy = (latToMercY(camera.centerLat) - latToMercY(lat)) * scale;
  return [width / 2 + dx, height / 2 + dy];
}

export function screenToGeo(
  sx: number,
  sy: number,
  camera: MapCamera,
  width: number,
  height: number
): [number, number] {
  const scale = baseScaleForViewport(width) * camera.zoom;
  const lon = camera.centerLon + (sx - width / 2) / scale;
  const mercY = latToMercY(camera.centerLat) - (sy - height / 2) / scale;
  return [lon, mercYToLat(mercY)];
}

/** Haversine distance in kilometers between two geographic coordinates */
export function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatCoord(lat: number, lon: number): string {
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(2)}°${ns}, ${Math.abs(lon).toFixed(2)}°${ew}`;
}

export interface FlattenedHeroRoute {
  points: [number, number][]; // [lon, lat]
  cumLengths: number[];
  totalLength: number;
  /** Index in `points` corresponding to each waypoint */
  waypointPointIndices: number[];
  /** Normalized progress [0..1] for each waypoint */
  waypointProgress: number[];
}

/** Build a smooth, geographically faithful polyline for a Hero's Path */
export function buildHeroRoute(path: HeroPath): FlattenedHeroRoute {
  const points: [number, number][] = [];
  const waypointPointIndices: number[] = [];

  path.waypoints.forEach((wp, idx) => {
    if (idx > 0 && wp.routeCoords && wp.routeCoords.length > 0) {
      for (const c of wp.routeCoords) {
        points.push(c);
      }
    }
    waypointPointIndices.push(points.length);
    points.push([wp.lon, wp.lat]);
  });

  const cumLengths: number[] = [0];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const seg = distanceKm(points[i - 1][1], points[i - 1][0], points[i][1], points[i][0]);
    total += Math.max(seg, 1);
    cumLengths.push(total);
  }

  const waypointProgress = waypointPointIndices.map((ptIdx) =>
    total > 0 ? cumLengths[ptIdx] / total : 0
  );

  return {
    points,
    cumLengths,
    totalLength: total,
    waypointPointIndices,
    waypointProgress,
  };
}

/** Sample exact [lon, lat], heading angle (radians), and nearest passed waypoint index at progress 0..1 */
export function sampleHeroRoute(
  route: FlattenedHeroRoute,
  progress: number
): {
  lon: number;
  lat: number;
  trail: [number, number][];
  activeWaypointIndex: number;
} {
  const clamped = Math.max(0, Math.min(1, progress));
  const targetDist = clamped * route.totalLength;

  if (route.points.length === 0) {
    return { lon: 35.23, lat: 31.78, trail: [], activeWaypointIndex: 0 };
  }

  const trail: [number, number][] = [route.points[0]];
  let lon = route.points[0][0];
  let lat = route.points[0][1];

  for (let i = 1; i < route.points.length; i++) {
    const prevD = route.cumLengths[i - 1];
    const currD = route.cumLengths[i];
    if (currD <= targetDist) {
      trail.push(route.points[i]);
      lon = route.points[i][0];
      lat = route.points[i][1];
    } else {
      const span = Math.max(0.0001, currD - prevD);
      const t = (targetDist - prevD) / span;
      lon = route.points[i - 1][0] + (route.points[i][0] - route.points[i - 1][0]) * t;
      lat = route.points[i - 1][1] + (route.points[i][1] - route.points[i - 1][1]) * t;
      trail.push([lon, lat]);
      break;
    }
  }

  let activeWaypointIndex = 0;
  for (let i = 0; i < route.waypointProgress.length; i++) {
    if (clamped + 0.004 >= route.waypointProgress[i]) {
      activeWaypointIndex = i;
    }
  }

  return { lon, lat, trail, activeWaypointIndex };
}
