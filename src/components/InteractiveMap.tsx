import React, { useEffect, useRef, useState } from 'react';
import {
  Minus,
  Plus,
  RotateCcw,
  Route as RouteIcon,
  Tag,
} from 'lucide-react';
import {
  CategoryKey,
  Landmark,
  Language,
  MAP_ASSETS,
  MapZone,
  UI_TEXT,
} from '../data/landmarks';

interface InteractiveMapProps {
  zone: MapZone;
  allZoneLandmarks: Landmark[];
  selectedId: string | null;
  activeCategory: CategoryKey;
  savedIds: string[];
  lang: Language;
  onSelectLandmark: (id: string) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.6;

export function InteractiveMap({
  zone,
  allZoneLandmarks,
  selectedId,
  activeCategory,
  savedIds,
  lang,
  onSelectLandmark,
}: InteractiveMapProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showLabels, setShowLabels] = useState(false);
  const [showRouteLine, setShowRouteLine] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; px: number; py: number } | null>(
    null,
  );
  const didMoveRef = useRef(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  const asset = MAP_ASSETS[zone];

  // Reset zoom/pan when switching map panel
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setImgFailed(false);
  }, [zone]);

  const clampPan = (nx: number, ny: number, z: number) => {
    if (z <= 1 || !viewportRef.current) return { x: 0, y: 0 };
    const rect = viewportRef.current.getBoundingClientRect();
    const maxX = (rect.width * (z - 1)) / 2 + 40;
    const maxY = (rect.height * (z - 1)) / 2 + 40;
    return {
      x: Math.max(-maxX, Math.min(maxX, nx)),
      y: Math.max(-maxY, Math.min(maxY, ny)),
    };
  };

  const applyZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, +(prev + delta).toFixed(2)));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || zoom <= 1) return;
    didMoveRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      px: pan.x,
      py: pan.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      didMoveRef.current = true;
    }
    setPan(clampPan(dragStartRef.current.px + dx, dragStartRef.current.py + dy, zoom));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      dragStartRef.current = null;
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (didMoveRef.current) {
        window.setTimeout(() => {
          didMoveRef.current = false;
        }, 0);
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey && zoom === 1) return;
    e.preventDefault();
    const step = e.deltaY < 0 ? 0.25 : -0.25;
    applyZoom(step);
  };

  // Ordered saved stops that belong to the active map zone
  const routeStops = savedIds
    .map((id) => allZoneLandmarks.find((l) => l.id === id))
    .filter((l): l is Landmark => Boolean(l));

  const routePathPoints = routeStops
    .map((s) => `${s.hotspot.x},${s.hotspot.y}`)
    .join(' ');

  return (
    <div className="bg-[#FFFFFF] rounded-2xl shadow-[0_2px_14px_rgba(14,77,124,0.07)] overflow-hidden flex flex-col">
      {/* Compact toolbar */}
      <div className="px-4 py-2.5 border-b border-[#E4E0D8]/70 flex flex-wrap items-center justify-between gap-2 bg-[#FAF9F6]/70">
        <p className="text-xs text-[#5F6368] hidden sm:block">
          {UI_TEXT.map.hint[lang]}
        </p>

        <div className="flex flex-wrap items-center justify-end gap-1.5 w-full sm:w-auto sm:ml-auto">
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            aria-pressed={showLabels}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showLabels
                ? 'bg-[#0E4D7C] text-white shadow-sm'
                : 'bg-[#FFFFFF] text-[#4A4E54] shadow-[0_1px_3px_rgba(14,77,124,0.08)] hover:bg-[#EFECE5]'
            }`}
          >
            <Tag className="w-3.5 h-3.5" strokeWidth={1.75} />
            {UI_TEXT.map.labels[lang]}
          </button>

          {routeStops.length >= 2 && (
            <button
              type="button"
              onClick={() => setShowRouteLine((v) => !v)}
              aria-pressed={showRouteLine}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showRouteLine
                  ? 'bg-[#9A6B3B] text-white shadow-sm'
                  : 'bg-[#FFFFFF] text-[#4A4E54] shadow-[0_1px_3px_rgba(14,77,124,0.08)] hover:bg-[#EFECE5]'
              }`}
            >
              <RouteIcon className="w-3.5 h-3.5" strokeWidth={1.75} />
              {UI_TEXT.map.showRoute[lang]}
            </button>
          )}

          <div
            aria-hidden="true"
            className="w-px h-5 bg-[#E4E0D8] mx-1 hidden sm:block"
          />

          <button
            type="button"
            onClick={() => applyZoom(-0.3)}
            disabled={zoom <= MIN_ZOOM}
            aria-label={UI_TEXT.map.zoomOut[lang]}
            className="p-2 text-[#2F3236] bg-[#FFFFFF] shadow-[0_1px_3px_rgba(14,77,124,0.08)] hover:bg-[#EFECE5] disabled:opacity-35 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Minus className="w-3.5 h-3.5" strokeWidth={2} />
          </button>

          <span className="text-xs font-semibold text-[#5F6368] w-10 text-center tabular-nums">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() => applyZoom(0.3)}
            disabled={zoom >= MAX_ZOOM}
            aria-label={UI_TEXT.map.zoomIn[lang]}
            className="p-2 text-[#2F3236] bg-[#FFFFFF] shadow-[0_1px_3px_rgba(14,77,124,0.08)] hover:bg-[#EFECE5] disabled:opacity-35 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
          </button>

          {zoom > 1 && (
            <button
              type="button"
              onClick={resetView}
              aria-label={UI_TEXT.map.resetView[lang]}
              title={UI_TEXT.map.resetView[lang]}
              className="p-2 text-[#0E4D7C] bg-[#0E4D7C]/10 hover:bg-[#0E4D7C]/18 rounded-full transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      {/* Interactive pannable/zoomable map canvas */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        style={{ touchAction: zoom > 1 ? 'none' : 'pan-y' }}
        className={`relative w-full overflow-hidden map-canvas-surface select-none flex items-center justify-center p-2 sm:p-4 ${
          zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
        }`}
      >
        <div
          className="relative w-full transition-transform duration-150 ease-out"
          style={{
            maxWidth: zone === 'town' ? '660px' : '100%',
            aspectRatio: `${asset.width} / ${asset.height}`,
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transformOrigin: 'center center',
            transitionDuration: isDragging ? '0ms' : '180ms',
          }}
        >
          {imgFailed ? (
            <div className="w-full h-full flex items-center justify-center bg-[#EAE6DE] text-[#5F6368] rounded-lg border border-[#D8D2C8]">
              <p className="text-sm font-medium px-6 text-center">
                {lang === 'ru'
                  ? 'Карта временно недоступна. Воспользуйтесь списком мест ниже.'
                  : lang === 'cg'
                    ? 'Mapa trenutno nije dostupna. Koristite listu lokacija ispod.'
                    : 'Map artwork unavailable. Use the landmark index below.'}
              </p>
            </div>
          ) : (
            <img
              src={asset.src}
              alt={
                zone === 'town'
                  ? lang === 'ru'
                    ? 'Туристическая карта Тивата — Центр города'
                    : lang === 'cg'
                      ? 'Turistička mapa Tivta — Centar grada'
                      : 'Tourist Map of Tivat — Town Center'
                  : lang === 'ru'
                    ? 'Туристическая карта Тивата — Залив, острова и Луштица'
                    : lang === 'cg'
                      ? 'Turistička mapa Tivta — Zaliv, ostrva i Luštica'
                      : 'Tourist Map of Tivat — Bay, Islands & Luštica'
              }
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full block rounded-md shadow-md pointer-events-none"
            />
          )}

          {/* Optional dashed nautical route overlay between saved stops */}
          {showRouteLine && routeStops.length >= 2 && (
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
            >
              <polyline
                points={routePathPoints}
                fill="none"
                stroke="#FBF9F5"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 4 }}
                opacity="0.85"
              />
              <polyline
                points={routePathPoints}
                fill="none"
                stroke="#0E4D7C"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="6 6"
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 2.25 }}
              />
            </svg>
          )}

          {/* Clickable porthole hotspots mapped directly over the artwork */}
          {allZoneLandmarks.map((spot) => {
            const isSelected = selectedId === spot.id;
            const isSaved = savedIds.includes(spot.id);
            const isDimmed =
              activeCategory !== 'all' && spot.category !== activeCategory;
            const routeIndex = routeStops.findIndex((s) => s.id === spot.id);

            // Height percentage scales by container aspect ratio to remain a true circle
            const heightPct = (spot.hotspot.diameter * asset.width) / asset.height;

            return (
              <button
                key={spot.id}
                type="button"
                aria-label={`${spot.number}. ${spot.name[lang]}`}
                aria-pressed={isSelected}
                onClick={(e) => {
                  e.stopPropagation();
                  if (didMoveRef.current) return;
                  onSelectLandmark(spot.id);
                }}
                style={{
                  left: `${spot.hotspot.x}%`,
                  top: `${spot.hotspot.y}%`,
                  width: `${spot.hotspot.diameter}%`,
                  height: `${heightPct}%`,
                }}
                className={`group hotspot-ring absolute -translate-x-1/2 -translate-y-1/2 rounded-full z-20 cursor-pointer focus-visible:outline-none ${
                  isDimmed
                    ? 'bg-[#2F3236]/40 opacity-65 hover:opacity-95'
                    : 'bg-transparent hover:ring-4 hover:ring-[#0E4D7C]/75'
                } ${
                  isSelected
                    ? 'ring-4 ring-[#0E4D7C] shadow-[0_0_0_7px_rgba(255,255,255,0.94),0_10px_28px_rgba(14,77,124,0.42)] scale-[1.04] z-30'
                    : isSaved && !isDimmed
                      ? 'ring-2 ring-[#9A6B3B] shadow-[0_0_0_4px_rgba(255,255,255,0.78)]'
                      : ''
                }`}
              >
                {/* Crisp subtle number badge when selected, saved, or route active */}
                {(isSelected || isSaved || showLabels) && (
                  <span
                    className={`absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full flex items-center justify-center text-[11px] font-bold tabular-nums shadow-md transition-transform ${
                      isSelected
                        ? 'bg-[#0E4D7C] text-white'
                        : isSaved
                          ? 'bg-[#9A6B3B] text-white'
                          : 'bg-[#FFFFFF] text-[#2F3236] border border-[#9A6B3B]/60'
                    }`}
                  >
                    {routeIndex >= 0 && showRouteLine
                      ? routeIndex + 1
                      : spot.number}
                  </span>
                )}

                {/* Hover / Always-visible crisp label tag with edge-aware alignment */}
                <span
                  className={`pointer-events-none absolute top-full mt-1.5 px-3 py-1 rounded-full bg-[#2F3236]/92 text-[#FAF9F6] text-[11px] font-medium whitespace-nowrap shadow-md transition-opacity duration-150 ${
                    spot.hotspot.x < 28
                      ? 'left-0'
                      : spot.hotspot.x > 72
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2'
                  } ${
                    showLabels || isSelected
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                  }`}
                >
                  {spot.number}. {spot.name[lang]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean horizontal index strip below the map */}
      <div className="px-4 sm:px-5 py-4 border-t border-[#E4E0D8]/70 bg-[#FFFFFF]">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <h3 className="text-xs font-semibold tracking-wider uppercase text-[#5F6368]">
            {UI_TEXT.map.legendTitle[lang]} · {UI_TEXT.zones[zone][lang]}
          </h3>
          <span className="text-xs text-[#5F6368] tabular-nums">
            {allZoneLandmarks.length}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
          {allZoneLandmarks.map((spot) => {
            const isSelected = selectedId === spot.id;
            const isDimmed =
              activeCategory !== 'all' && spot.category !== activeCategory;
            const isSaved = savedIds.includes(spot.id);
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => onSelectLandmark(spot.id)}
                className={`flex items-baseline gap-2.5 text-left py-2 px-3 -mx-2 rounded-full transition-colors cursor-pointer text-sm ${
                  isSelected
                    ? 'bg-[#0E4D7C]/10 text-[#0E4D7C] font-semibold'
                    : isDimmed
                      ? 'text-[#9AA0A6] hover:bg-[#F1EFEA]/50'
                      : 'text-[#383B40] hover:bg-[#F1EFEA]/70'
                }`}
              >
                <span className="tabular-nums font-serif font-semibold text-[#9A6B3B] w-5 shrink-0">
                  {spot.number}.
                </span>
                <span className="truncate">{spot.name[lang]}</span>
                {isSaved && (
                  <span className="ml-auto text-[11px] text-[#9A6B3B] shrink-0">
                    {UI_TEXT.detail.saved[lang]}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
