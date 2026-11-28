import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_BOOKS, ALL_HERO_PATHS, BOOKS_BY_ID, HERO_PATHS_BY_ID } from './data';
import { REGIONAL_TOWERS } from './data/geography';
import { MapCanvas } from './components/MapCanvas';
import { ScriptureDrawer } from './components/ScriptureDrawer';
import { BooksLogView, CompendiumView, JournalView } from './components/SlateViews';
import {
  AtlasMapIcon,
  CenterCompassIcon,
  CompendiumIcon,
  HerosPathIcon,
  JournalIcon,
  ModernOverlayIcon,
  PauseIcon,
  PilgrimWalkIcon,
  PlayIcon,
  RelicEyeIcon,
  ScrollBooksIcon,
  SensorRadarIcon,
  SoundOffIcon,
  SoundOnIcon,
  StampPinIcon,
  StepBackIcon,
  StepForwardIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from './components/Icons';
import type { BibleBookEntry, PlayerProgress, ReadingMode, RegionalTower, SlateTab, StampType } from './types/bible';
import {
  DEFAULT_CAMERA,
  MAX_ZOOM,
  MIN_ZOOM,
  baseScaleForViewport,
  buildHeroRoute,
  distanceKm,
  formatCoord,
  sampleHeroRoute,
  type MapCamera,
} from './utils/geoProjection';
import { soundscape } from './utils/soundscape';

const STORAGE_KEY = 'breath-of-the-word-progress-v1';

const INITIAL_PROGRESS: PlayerProgress = {
  synchronizedTowers: ['tower-zion', 'tower-galilee'],
  illuminatedBooks: [],
  discoveredLexemes: [],
  completedPaths: [],
  stamps: [],
  explorerFog: false,
  soundEnabled: false,
  readingMode: 'original-first',
};

function loadProgress(): PlayerProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return { ...INITIAL_PROGRESS, ...parsed };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export const App: React.FC = () => {
  const [progress, setProgress] = useState<PlayerProgress>(loadProgress);
  const [activeTab, setActiveTab] = useState<SlateTab>('atlas');
  const [camera, setCamera] = useState<MapCamera>(DEFAULT_CAMERA);
  const [modernOverlayOpacity, setModernOverlayOpacity] = useState<number>(0);

  // Selection & Drawer
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [activeScanWave, setActiveScanWave] = useState<{ lon: number; lat: number; startedAt: number } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // BOTW Hero's Path Mode
  const [heroPathMode, setHeroPathMode] = useState<boolean>(false);
  const [activeHeroPathId, setActiveHeroPathId] = useState<string>('abraham');
  const [compareHeroPathId, setCompareHeroPathId] = useState<string>('');
  const [heroProgress, setHeroProgress] = useState<number>(0);
  const [heroPlaying, setHeroPlaying] = useState<boolean>(false);
  const [heroSpeed, setHeroSpeed] = useState<number>(1);
  const [followHero, setFollowHero] = useState<boolean>(true);

  // Pilgrim Walk Mode & Sheikah Scroll Sensor
  const [pilgrimMode, setPilgrimMode] = useState<boolean>(false);
  const [pilgrimPos, setPilgrimPos] = useState<{ lat: number; lon: number }>({ lat: 31.78, lon: 35.23 });
  const [sensorActive, setSensorActive] = useState<boolean>(false);

  // Custom Stamp Placement
  const [stampPaletteOpen, setStampPaletteOpen] = useState<boolean>(false);
  const [placingStamp, setPlacingStamp] = useState<StampType | null>(null);
  const [stampNoteDraft, setStampNoteDraft] = useState<string>('');

  // Cursor Geographic Info
  const [hoverGeo, setHoverGeo] = useState<{ lat: number; lon: number; label: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore private-browsing quota errors
    }
    soundscape.setEnabled(progress.soundEnabled);
  }, [progress]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const illuminatedSet = useMemo(() => new Set(progress.illuminatedBooks), [progress.illuminatedBooks]);
  const syncedTowersSet = useMemo(() => new Set(progress.synchronizedTowers), [progress.synchronizedTowers]);
  const lexemeSet = useMemo(() => new Set(progress.discoveredLexemes), [progress.discoveredLexemes]);

  const activeHeroPath = useMemo(() => HERO_PATHS_BY_ID[activeHeroPathId] ?? ALL_HERO_PATHS[0], [activeHeroPathId]);
  const compareHeroPath = useMemo(
    () => (compareHeroPathId && compareHeroPathId !== activeHeroPathId ? HERO_PATHS_BY_ID[compareHeroPathId] ?? null : null),
    [compareHeroPathId, activeHeroPathId]
  );

  const activeHeroRoute = useMemo(() => (activeHeroPath ? buildHeroRoute(activeHeroPath) : null), [activeHeroPath]);
  const sampledHero = useMemo(
    () => (activeHeroRoute ? sampleHeroRoute(activeHeroRoute, heroProgress) : null),
    [activeHeroRoute, heroProgress]
  );

  const currentHeroWaypoint = useMemo(() => {
    if (!heroPathMode || !activeHeroPath || !sampledHero) return null;
    const idx = sampledHero.activeWaypointIndex;
    const wp = activeHeroPath.waypoints[idx];
    return wp ? { path: activeHeroPath, waypoint: wp, index: idx } : null;
  }, [heroPathMode, activeHeroPath, sampledHero]);

  const heroProgressRef = useRef(heroProgress);
  heroProgressRef.current = heroProgress;

  // Smooth Hero's Path Playback Loop (pure sibling state updates — zero cascading useEffect renders)
  useEffect(() => {
    if (!heroPathMode || !heroPlaying || !activeHeroRoute) return;
    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.008, (now - last) / 1000));
      last = now;
      const next = Math.min(1, heroProgressRef.current + dt * 0.045 * heroSpeed);
      heroProgressRef.current = next;
      setHeroProgress(next);

      if (followHero) {
        const pos = sampleHeroRoute(activeHeroRoute, next);
        setCamera((cam) => {
          const dLon = pos.lon - cam.centerLon;
          const dLat = pos.lat - cam.centerLat;
          if (Math.abs(dLon) < 0.002 && Math.abs(dLat) < 0.002) return cam;
          return {
            ...cam,
            centerLon: cam.centerLon + dLon * 0.14,
            centerLat: cam.centerLat + dLat * 0.14,
          };
        });
      }

      if (next >= 1) {
        setHeroPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [heroPathMode, heroPlaying, heroSpeed, followHero, activeHeroRoute]);

  // Keyboard Shortcuts: X = Hero's Path, M = Modern Overlay, Esc = Close Drawer, WASD/Arrows = Pilgrim Walk
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'Escape') {
        setSelectedBookId(null);
        setPlacingStamp(null);
        setStampPaletteOpen(false);
        return;
      }
      if (e.key.toLowerCase() === 'x') {
        setActiveTab('atlas');
        setHeroPathMode((v) => !v);
        return;
      }
      if (e.key.toLowerCase() === 'm') {
        setModernOverlayOpacity((v) => (v > 0.1 ? 0 : 0.85));
        return;
      }
      if (pilgrimMode && activeTab === 'atlas') {
        const step = 0.28 / Math.max(1, camera.zoom * 0.45);
        let dLat = 0;
        let dLon = 0;
        if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') dLat = step;
        if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') dLat = -step;
        if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') dLon = -step;
        if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') dLon = step;
        if (dLat !== 0 || dLon !== 0) {
          e.preventDefault();
          setPilgrimPos((pos) => ({
            lat: Math.max(22, Math.min(44, pos.lat + dLat)),
            lon: Math.max(8, Math.min(55, pos.lon + dLon)),
          }));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pilgrimMode, activeTab, camera.zoom]);

  // Nearest undiscovered scroll for Pilgrim Sensor HUD & Shrine Proximity Encounter
  const nearestScroll = useMemo(() => {
    if (!pilgrimMode && !sensorActive) return null;
    let best: { book: BibleBookEntry; km: number } | null = null;
    for (const b of ALL_BOOKS) {
      if (illuminatedSet.has(b.id)) continue;
      const km = distanceKm(pilgrimPos.lat, pilgrimPos.lon, b.lat, b.lon);
      if (!best || km < best.km) best = { book: b, km };
    }
    return best;
  }, [illuminatedSet, pilgrimMode, pilgrimPos, sensorActive]);

  // Dynamic Cartographic Scale Bar (real km & ancient biblical walking days for ~90px bar)
  const scaleReadout = useMemo(() => {
    const pxPerDegLon = baseScaleForViewport(typeof window !== 'undefined' ? window.innerWidth : 1280) * camera.zoom;
    const kmPerDegLon = 111.32 * Math.cos((camera.centerLat * Math.PI) / 180);
    const kmFor90Px = (90 / Math.max(1, pxPerDegLon)) * kmPerDegLon;
    const niceSteps = [5, 10, 25, 50, 100, 250, 500, 1000];
    const km = niceSteps.reduce((prev, curr) => (Math.abs(curr - kmFor90Px) < Math.abs(prev - kmFor90Px) ? curr : prev));
    const daysWalk = km / 30;
    const daysLabel = daysWalk < 1 ? `${Math.max(1, Math.round(km / 4))} hr walk` : `${daysWalk < 10 ? daysWalk.toFixed(1) : Math.round(daysWalk)} days' walk`;
    return { km, daysLabel };
  }, [camera.centerLat, camera.zoom]);

  const handleSelectBook = useCallback(
    (book: BibleBookEntry) => {
      setActiveTab('atlas');
      setSelectedBookId(book.id);
      setCamera((c) => ({
        centerLon: book.lon,
        centerLat: book.lat,
        zoom: Math.max(c.zoom, 2.4),
      }));
      soundscape.playStep(false);
    },
    []
  );

  const handleSelectTower = useCallback(
    (tower: RegionalTower) => {
      const alreadySynced = syncedTowersSet.has(tower.id);
      setActiveScanWave({ lon: tower.lon, lat: tower.lat, startedAt: performance.now() });
      setCamera({ centerLon: tower.lon, centerLat: tower.lat, zoom: Math.max(camera.zoom, 2.1) });

      if (!alreadySynced) {
        setProgress((p) => ({
          ...p,
          synchronizedTowers: [...p.synchronizedTowers, tower.id],
        }));
        soundscape.playTowerSync();
        showToast(`${tower.name} synchronized — ${tower.ancientRegion} illuminated!`);
      } else {
        soundscape.playStep(false);
        showToast(`${tower.name}: ${tower.bookRangeLabel}`);
      }
    },
    [camera.zoom, showToast, syncedTowersSet]
  );

  const handleLaunchHeroPath = useCallback(
    (pathId: string) => {
      const path = HERO_PATHS_BY_ID[pathId];
      if (!path) return;
      setActiveTab('atlas');
      setHeroPathMode(true);
      setActiveHeroPathId(path.id);
      setHeroProgress(0);
      setHeroPlaying(true);
      const first = path.waypoints[0];
      if (first) {
        setSelectedBookId(first.bookId);
        setCamera({ centerLon: first.lon, centerLat: first.lat, zoom: 2.3 });
      }
      soundscape.playTowerSync();
    },
    []
  );

  const handleStepHeroWaypoint = (delta: number) => {
    if (!activeHeroRoute || !activeHeroPath || !sampledHero) return;
    const nextIdx = Math.max(0, Math.min(activeHeroPath.waypoints.length - 1, sampledHero.activeWaypointIndex + delta));
    const targetProg = activeHeroRoute.waypointProgress[nextIdx] ?? 0;
    setHeroPlaying(false);
    setHeroProgress(targetProg);
    const wp = activeHeroPath.waypoints[nextIdx];
    if (wp) {
      setSelectedBookId(wp.bookId);
      setCamera((c) => ({ centerLon: wp.lon, centerLat: wp.lat, zoom: Math.max(c.zoom, 2.6) }));
      soundscape.playStep(wp.eventType === 'trial');
    }
  };

  const handleSelectHeroWaypoint = (index: number) => {
    if (!activeHeroRoute || !activeHeroPath) return;
    const wp = activeHeroPath.waypoints[index];
    if (!wp) return;
    setHeroPlaying(false);
    setHeroProgress(activeHeroRoute.waypointProgress[index] ?? 0);
    setSelectedBookId(wp.bookId);
    setCamera((c) => ({ centerLon: wp.lon, centerLat: wp.lat, zoom: Math.max(c.zoom, 2.8) }));
    soundscape.playStep(wp.eventType === 'trial');
  };

  const handleIlluminateBook = (bookId: string) => {
    setProgress((p) =>
      p.illuminatedBooks.includes(bookId)
        ? p
        : { ...p, illuminatedBooks: [...p.illuminatedBooks, bookId] }
    );
    soundscape.playIllumination();
    showToast(`${BOOKS_BY_ID[bookId]?.name ?? 'Scroll'} illuminated!`);
  };

  const handleDiscoverLexeme = (lexemeKey: string) => {
    setProgress((p) =>
      p.discoveredLexemes.includes(lexemeKey)
        ? p
        : { ...p, discoveredLexemes: [...p.discoveredLexemes, lexemeKey] }
    );
    soundscape.playStep(false);
  };

  const handlePlaceStamp = (lat: number, lon: number) => {
    if (!placingStamp) return;
    const nextStamp = {
      id: `stamp-${Date.now()}`,
      type: placingStamp,
      lat,
      lon,
      note: stampNoteDraft.trim() || 'Pilgrim Note',
      createdAt: Date.now(),
    };
    setProgress((p) => ({ ...p, stamps: [...p.stamps, nextStamp] }));
    setPlacingStamp(null);
    setStampPaletteOpen(false);
    setStampNoteDraft('');
    soundscape.playIllumination();
    showToast('Atlas stamp placed and saved to Pilgrim Journal.');
  };

  const selectedBook = selectedBookId ? BOOKS_BY_ID[selectedBookId] ?? null : null;

  return (
    <div className="app-shell">
      {/* FULL-VIEWPORT LIVING BIBLICAL ATLAS CANVAS */}
      <MapCanvas
        camera={camera}
        onCameraChange={setCamera}
        books={ALL_BOOKS}
        selectedBookId={selectedBookId}
        illuminatedBooks={illuminatedSet}
        synchronizedTowers={syncedTowersSet}
        explorerFog={progress.explorerFog}
        modernOverlayOpacity={modernOverlayOpacity}
        heroPathMode={heroPathMode}
        activeHeroPath={activeHeroPath}
        heroProgress={heroProgress}
        compareHeroPath={compareHeroPath}
        pilgrimMode={pilgrimMode}
        pilgrimPos={pilgrimPos}
        sensorActive={sensorActive}
        stamps={progress.stamps}
        placingStamp={placingStamp}
        activeScanWave={activeScanWave}
        onSelectBook={handleSelectBook}
        onSelectTower={handleSelectTower}
        onSelectHeroWaypoint={handleSelectHeroWaypoint}
        onPlaceStamp={handlePlaceStamp}
        onMovePilgrim={(lat, lon) => {
          setPilgrimPos({ lat, lon });
          if (sensorActive && nearestScroll) {
            const nextKm = distanceKm(lat, lon, nearestScroll.book.lat, nearestScroll.book.lon);
            soundscape.playSensorPing(Math.max(0, 1 - nextKm / 600));
          } else {
            soundscape.playStep(false);
          }
        }}
        onHoverGeo={setHoverGeo}
      />

      {/* TOP DIEGETIC SHEIKAH SLATE BAR */}
      <header className="slate-topbar">
        <div className="brand-cluster">
          <RelicEyeIcon size={28} className="brand-mark" />
          <div>
            <h1 className="brand-title">Breath of the Word</h1>
            <div className="brand-meta tabular-nums">
              <span>{progress.synchronizedTowers.length}/{REGIONAL_TOWERS.length} Towers</span>
              <span>•</span>
              <span>{progress.illuminatedBooks.length}/{ALL_BOOKS.length} Scrolls</span>
            </div>
          </div>
        </div>

        <nav className="slate-tabs" role="tablist" aria-label="Sheikah Slate sections">
          {(
            [
              { id: 'atlas', label: 'Atlas', icon: AtlasMapIcon },
              { id: 'books', label: 'Books', icon: ScrollBooksIcon },
              { id: 'compendium', label: 'Compendium', icon: CompendiumIcon },
              { id: 'journal', label: 'Journal', icon: JournalIcon },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className="slate-tab"
              onClick={() => setActiveTab(id)}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="hud-actions">
          {/* Modern Map Overlay Toggle + Opacity Blend */}
          <div className="overlay-control" title="Overlay modern political borders and cities (Shortcut: M)">
            <button
              type="button"
              style={{
                background: 'none',
                border: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: 0,
                color: modernOverlayOpacity > 0.05 ? 'var(--cyan-relic)' : 'var(--ink-sand)',
                fontSize: '0.82rem',
                fontWeight: 500,
              }}
              onClick={() => setModernOverlayOpacity((v) => (v > 0.05 ? 0 : 0.85))}
            >
              <ModernOverlayIcon size={16} />
              <span>Modern Map</span>
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(modernOverlayOpacity * 100)}
              onChange={(e) => setModernOverlayOpacity(Number(e.target.value) / 100)}
              className="overlay-slider"
              aria-label="Modern map overlay opacity"
            />
          </div>

          {/* Hero's Path Mode Quick Toggle */}
          <button
            type="button"
            className={`hud-pill ${heroPathMode ? 'active-emerald' : ''}`}
            onClick={() => {
              setActiveTab('atlas');
              setHeroPathMode((v) => !v);
            }}
            title="Toggle Breath of the Wild Hero's Path Mode (Shortcut: X)"
          >
            <HerosPathIcon size={16} />
            <span>Hero&apos;s Path</span>
          </button>

          <button
            type="button"
            className="rail-btn"
            style={{ width: 38, height: 38 }}
            aria-label={progress.soundEnabled ? 'Mute slate audio' : 'Enable slate audio'}
            onClick={() => setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
          >
            {progress.soundEnabled ? <SoundOnIcon size={17} /> : <SoundOffIcon size={17} />}
          </button>
        </div>
      </header>

      {/* TOAST / SENSOR / SHRINE PROXIMITY BANNER */}
      {(toastMessage || ((sensorActive || (pilgrimMode && nearestScroll && nearestScroll.km <= 65)) && nearestScroll && activeTab === 'atlas')) && (
        <div className="sensor-banner" role="status" aria-live="polite">
          <SensorRadarIcon size={16} />
          <span>
            {toastMessage ??
              (nearestScroll!.km <= 65
                ? `Scroll Shrine Within Reach: ${nearestScroll!.book.name} (${Math.round(nearestScroll!.km)} km)`
                : `Scroll Sensor: ${nearestScroll!.book.name} (${Math.round(nearestScroll!.km)} km · ${Math.max(1, Math.round(nearestScroll!.km / 30))} days' walk)`)}
          </span>
          {!toastMessage && nearestScroll && nearestScroll.km <= 65 && (
            <button
              type="button"
              className="control-btn primary-emerald"
              style={{ padding: '3px 9px', fontSize: '0.76rem' }}
              onClick={() => handleSelectBook(nearestScroll.book)}
            >
              Enter Shrine
            </button>
          )}
        </div>
      )}

      {/* LEFT VERTICAL ATLAS TOOL RAIL */}
      {activeTab === 'atlas' && (
        <div className="map-tool-rail" aria-label="Atlas controls">
          <button
            type="button"
            className="rail-btn"
            aria-label="Zoom in"
            onClick={() => setCamera((c) => ({ ...c, zoom: Math.min(MAX_ZOOM, c.zoom * 1.35) }))}
          >
            <ZoomInIcon size={18} />
          </button>
          <button
            type="button"
            className="rail-btn"
            aria-label="Zoom out"
            onClick={() => setCamera((c) => ({ ...c, zoom: Math.max(MIN_ZOOM, c.zoom / 1.35) }))}
          >
            <ZoomOutIcon size={18} />
          </button>
          <button
            type="button"
            className="rail-btn"
            aria-label="Reset map view"
            onClick={() => setCamera(DEFAULT_CAMERA)}
          >
            <CenterCompassIcon size={18} />
          </button>

          <div className="rail-divider" />

          <button
            type="button"
            className={`rail-btn ${pilgrimMode ? 'active' : ''}`}
            aria-label="Toggle Pilgrim Walk Mode (WASD or click to travel)"
            title="Pilgrim Walk Mode (WASD / click map)"
            onClick={() => {
              setPilgrimMode((v) => !v);
              if (!pilgrimMode) showToast('Pilgrim Mode active — walk with WASD/Arrows or click the land.');
            }}
          >
            <PilgrimWalkIcon size={18} />
          </button>
          <button
            type="button"
            className={`rail-btn ${sensorActive ? 'active' : ''}`}
            aria-label="Toggle Scroll Proximity Sensor"
            title="Scroll Sensor — detects nearest undiscovered book"
            onClick={() => {
              setPilgrimMode(true);
              setSensorActive((v) => !v);
            }}
          >
            <SensorRadarIcon size={18} />
          </button>
          <button
            type="button"
            className={`rail-btn ${stampPaletteOpen || placingStamp ? 'active-amber' : ''}`}
            aria-label="Place custom stamp on map"
            title="Drop personal map stamp"
            onClick={() => setStampPaletteOpen((v) => !v)}
          >
            <StampPinIcon size={18} />
          </button>
        </div>
      )}

      {/* STAMP WHEEL POPOVER */}
      {activeTab === 'atlas' && stampPaletteOpen && (
        <div className="stamp-palette" role="dialog" aria-label="Choose a map stamp">
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.92rem', color: 'var(--amber-covenant)' }}>
            Place Atlas Stamp
          </strong>
          <p style={{ margin: '4px 0 8px', fontSize: '0.78rem', color: 'var(--ink-sand)' }}>
            Add an optional note, choose a symbol, then click anywhere on the map.
          </p>
          <input
            type="text"
            className="search-input"
            style={{ width: '100%', minWidth: 0, padding: '6px 8px', fontSize: '0.8rem', marginBottom: 8 }}
            placeholder="Reflection note…"
            value={stampNoteDraft}
            onChange={(e) => setStampNoteDraft(e.target.value)}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {(['covenant', 'trial', 'well', 'temple', 'scroll', 'voyage'] as const).map((type) => (
              <button
                key={type}
                type="button"
                className={`control-btn ${placingStamp === type ? 'primary-emerald' : ''}`}
                onClick={() => {
                  setPlacingStamp(type);
                  showToast('Click anywhere on the map to drop your stamp.');
                }}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* RIGHT SCRIPTURE & ORIGINAL-TEXT DRAWER */}
      {activeTab === 'atlas' && selectedBook && (
        <ScriptureDrawer
          book={selectedBook}
          activeHero={currentHeroWaypoint}
          readingMode={progress.readingMode}
          onChangeReadingMode={(mode: ReadingMode) => setProgress((p) => ({ ...p, readingMode: mode }))}
          isIlluminated={illuminatedSet.has(selectedBook.id)}
          onIlluminateBook={handleIlluminateBook}
          onDiscoverLexeme={handleDiscoverLexeme}
          onLaunchHeroPath={handleLaunchHeroPath}
          onStepHero={currentHeroWaypoint ? handleStepHeroWaypoint : undefined}
          onClose={() => setSelectedBookId(null)}
        />
      )}

      {/* BOTTOM HUD — COORDINATES + HERO'S PATH MODE TIMELINE PLAYER */}
      {activeTab === 'atlas' && (
        <div className="bottom-hud">
          <div className="coord-readout tabular-nums">
            <div className="coord-region">{hoverGeo?.label ?? 'Eastern Mediterranean & Levant'}</div>
            <div>
              {hoverGeo ? formatCoord(hoverGeo.lat, hoverGeo.lon) : formatCoord(camera.centerLat, camera.centerLon)}
              {' · '}
              {modernOverlayOpacity > 0.05 ? `Modern ${Math.round(modernOverlayOpacity * 100)}%` : 'Ancient Layer'}
            </div>
          </div>

          {heroPathMode && activeHeroPath && currentHeroWaypoint ? (
            <section className="hero-path-dock" aria-label="Hero's Path Mode Timeline">
              <div className="hero-dock-top">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <select
                    className="hero-select"
                    aria-label="Choose Biblical Hero's Path"
                    value={activeHeroPathId}
                    onChange={(e) => {
                      setActiveHeroPathId(e.target.value);
                      setHeroProgress(0);
                      setHeroPlaying(false);
                      const first = HERO_PATHS_BY_ID[e.target.value]?.waypoints[0];
                      if (first) {
                        setSelectedBookId(first.bookId);
                        setCamera({ centerLon: first.lon, centerLat: first.lat, zoom: 2.3 });
                      }
                    }}
                  >
                    {ALL_HERO_PATHS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.heroName} ({p.waypoints.length} stops)
                      </option>
                    ))}
                  </select>

                  <select
                    className="hero-select"
                    aria-label="Compare with another Hero's Path"
                    value={compareHeroPathId}
                    onChange={(e) => setCompareHeroPathId(e.target.value)}
                    style={{ maxWidth: 165, fontSize: '0.8rem' }}
                  >
                    <option value="">Compare path: None</option>
                    {ALL_HERO_PATHS.filter((p) => p.id !== activeHeroPathId).map((p) => (
                      <option key={p.id} value={p.id}>
                        vs. {p.heroName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="hero-controls">
                  <button type="button" className="control-btn" aria-label="Previous stop" onClick={() => handleStepHeroWaypoint(-1)}>
                    <StepBackIcon size={15} />
                  </button>
                  <button
                    type="button"
                    className="control-btn primary-emerald"
                    onClick={() => {
                      if (heroProgress >= 0.99) setHeroProgress(0);
                      setHeroPlaying((p) => !p);
                    }}
                  >
                    {heroPlaying ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
                    <span>{heroPlaying ? 'Pause' : 'Play Path'}</span>
                  </button>
                  <button type="button" className="control-btn" aria-label="Next stop" onClick={() => handleStepHeroWaypoint(1)}>
                    <StepForwardIcon size={15} />
                  </button>
                  <button
                    type="button"
                    className="control-btn tabular-nums"
                    onClick={() => setHeroSpeed((s) => (s === 1 ? 2 : s === 2 ? 4 : 1))}
                  >
                    {heroSpeed}x
                  </button>
                  <button
                    type="button"
                    className={`control-btn ${followHero ? 'primary-emerald' : ''}`}
                    onClick={() => setFollowHero((f) => !f)}
                  >
                    Follow
                  </button>
                </div>
              </div>

              <div className="timeline-track">
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }} className="tabular-nums">
                  {activeHeroPath.waypoints[0]?.yearLabel}
                </span>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  value={Math.round(heroProgress * 1000)}
                  onChange={(e) => {
                    setHeroPlaying(false);
                    const next = Number(e.target.value) / 1000;
                    setHeroProgress(next);
                  }}
                  className="timeline-slider"
                  aria-label="Scrub Hero's Path timeline"
                />
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }} className="tabular-nums">
                  {activeHeroPath.waypoints[activeHeroPath.waypoints.length - 1]?.yearLabel}
                </span>
              </div>

              <div className="timeline-stop-meta">
                <span>
                  <strong style={{ color: 'var(--emerald-path)' }}>
                    Stop {currentHeroWaypoint.index + 1}/{activeHeroPath.waypoints.length}:
                  </strong>{' '}
                  {currentHeroWaypoint.waypoint.title} — {currentHeroWaypoint.waypoint.ancientPlace} ({currentHeroWaypoint.waypoint.modernPlace})
                </span>
                <button
                  type="button"
                  className="control-btn"
                  onClick={() => setSelectedBookId(currentHeroWaypoint.waypoint.bookId)}
                >
                  Open Original Scroll
                </button>
              </div>
            </section>
          ) : (
            <div className="explorer-dock">
              <button
                type="button"
                className="control-btn primary-emerald"
                onClick={() => handleLaunchHeroPath('jesus')}
              >
                <HerosPathIcon size={15} />
                Jesus
              </button>
              <button
                type="button"
                className="control-btn"
                onClick={() => handleLaunchHeroPath('abraham')}
              >
                Abraham
              </button>
              <button
                type="button"
                className="control-btn"
                onClick={() => handleLaunchHeroPath('moses')}
              >
                Exodus
              </button>
              <button
                type="button"
                className="control-btn"
                onClick={() => handleLaunchHeroPath('paul')}
              >
                Paul
              </button>
              <span className="dock-sep" aria-hidden="true" />
              <button
                type="button"
                className="control-btn"
                onClick={() => setCamera({ centerLon: 35.25, centerLat: 32.15, zoom: 5.2 })}
              >
                Holy Land
              </button>
              <button
                type="button"
                className="control-btn"
                onClick={() => setCamera({ centerLon: 26.5, centerLat: 37.8, zoom: 1.55 })}
              >
                Mediterranean
              </button>
            </div>
          )}

          <div className="scale-readout tabular-nums" aria-label="Map scale">
            <div className="scale-bar-line" />
            <div style={{ fontSize: '0.75rem', color: 'var(--ink-parchment)', fontWeight: 500 }}>
              {scaleReadout.km} km
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--ink-sand)' }}>
              ≈ {scaleReadout.daysLabel}
            </div>
          </div>
        </div>
      )}

      {/* FULL SLATE OVERLAY TABS */}
      {activeTab === 'books' && (
        <BooksLogView
          books={ALL_BOOKS}
          illuminatedBooks={illuminatedSet}
          onOpenBookOnMap={handleSelectBook}
          onLaunchHeroPath={handleLaunchHeroPath}
        />
      )}

      {activeTab === 'compendium' && (
        <CompendiumView
          books={ALL_BOOKS}
          heroPaths={ALL_HERO_PATHS}
          discoveredLexemes={lexemeSet}
          onJumpToBook={handleSelectBook}
          onLaunchHeroPath={handleLaunchHeroPath}
        />
      )}

      {activeTab === 'journal' && (
        <JournalView
          progress={progress}
          totalBooks={ALL_BOOKS.length}
          onToggleFog={() => setProgress((p) => ({ ...p, explorerFog: !p.explorerFog }))}
          onToggleSound={() => setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
          onDeleteStamp={(id) => setProgress((p) => ({ ...p, stamps: p.stamps.filter((s) => s.id !== id) }))}
          onResetProgress={() => {
            setProgress(INITIAL_PROGRESS);
            showToast('Pilgrim journey reset.');
          }}
          onSyncAllTowers={() => {
            setProgress((p) => ({ ...p, synchronizedTowers: REGIONAL_TOWERS.map((t) => t.id) }));
            soundscape.playTowerSync();
            showToast('All 8 Regional Towers synchronized.');
          }}
        />
      )}
    </div>
  );
};
