import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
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
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const dragStartRef = useRef<{ x: number; y: number; px: number; py: number } | null>(
    null,
  );
  const didMoveRef = useRef(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  const asset = MAP_ASSETS[zone];

  // Reset zoom/pan and transient hover/focus when switching map panel
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setImgFailed(false);
    setHoveredId(null);
    setFocusedId(null);
  }, [zone]);

  // Clear sticky hover/focus when marker selection is dismissed (e.g. closing mobile popup)
  useEffect(() => {
    if (selectedId === null) {
      setHoveredId(null);
      setFocusedId(null);
    }
  }, [selectedId]);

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
    <div className="bg-[#FFFDF9] rounded-2xl shadow-[0_3px_18px_rgba(44,51,53,0.08)] overflow-hidden flex flex-col">
      {/* Compact toolbar */}
      <div className="px-3 sm:px-4 py-2.5 border-b border-[#A9C7D1]/45 flex flex-wrap items-center justify-between gap-2 bg-[#F8F3E8]/80">
        <p className="text-xs font-medium text-[#3C4446] hidden md:block">
          {UI_TEXT.map.hint[lang]}
        </p>

        <div className="flex flex-wrap items-center justify-between md:justify-end gap-2 w-full md:w-auto md:ml-auto">
          <div className="inline-flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowLabels((v) => !v)}
              aria-pressed={showLabels}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showLabels
                  ? 'bg-[#165B73] text-[#FFFDF9] shadow-sm'
                  : 'bg-[#FFFDF9] text-[#2C3335] shadow-[0_1px_3px_rgba(44,51,53,0.1)] hover:bg-[#EFE8D9]'
              }`}
            >
              <Tag className="w-3.5 h-3.5 shrink-0" strokeWidth={1.85} />
              {UI_TEXT.map.labels[lang]}
            </button>

            {routeStops.length >= 2 && (
              <button
                type="button"
                onClick={() => setShowRouteLine((v) => !v)}
                aria-pressed={showRouteLine}
                className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showRouteLine
                    ? 'bg-[#D9A04B] text-[#2C3335] shadow-sm'
                    : 'bg-[#FFFDF9] text-[#2C3335] shadow-[0_1px_3px_rgba(44,51,53,0.1)] hover:bg-[#EFE8D9]'
                }`}
              >
                <RouteIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.85} />
                {UI_TEXT.map.showRoute[lang]}
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-0.5 p-0.5 bg-[#EFE8D9] rounded-full shrink-0">
            <button
              type="button"
              onClick={() => applyZoom(-0.3)}
              disabled={zoom <= MIN_ZOOM}
              aria-label={UI_TEXT.map.zoomOut[lang]}
              className="p-1.5 sm:p-2 text-[#2C3335] bg-[#FFFDF9] shadow-[0_1px_2px_rgba(44,51,53,0.08)] hover:bg-[#F8F3E8] disabled:opacity-40 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Minus className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>

            <span className="text-[11px] sm:text-xs font-semibold text-[#2C3335] w-9 sm:w-10 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() => applyZoom(0.3)}
              disabled={zoom >= MAX_ZOOM}
              aria-label={UI_TEXT.map.zoomIn[lang]}
              className="p-1.5 sm:p-2 text-[#2C3335] bg-[#FFFDF9] shadow-[0_1px_2px_rgba(44,51,53,0.08)] hover:bg-[#F8F3E8] disabled:opacity-40 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>

            {zoom > 1 && (
              <button
                type="button"
                onClick={resetView}
                aria-label={UI_TEXT.map.resetView[lang]}
                title={UI_TEXT.map.resetView[lang]}
                className="p-1.5 sm:p-2 ml-0.5 text-[#165B73] bg-[#A9C7D1]/45 hover:bg-[#A9C7D1]/65 rounded-full transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.2} />
              </button>
            )}
          </div>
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
          className="relative z-[1] w-full transition-transform duration-150 ease-out"
          style={{
            maxWidth: zone === 'town' ? '660px' : '100%',
            aspectRatio: `${asset.width} / ${asset.height}`,
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transformOrigin: 'center center',
            transitionDuration: isDragging ? '0ms' : '180ms',
          }}
        >
          {imgFailed ? (
            <div className="w-full h-full flex items-center justify-center bg-[#EFE8D9] text-[#3C4446] rounded-xl border border-[#A9C7D1]/60">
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
              width={asset.width}
              height={asset.height}
              decoding="async"
              fetchPriority="high"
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
                stroke="#FFFDF9"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 4.5 }}
                opacity="0.9"
              />
              <polyline
                points={routePathPoints}
                fill="none"
                stroke="#B8512D"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="6 6"
                vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 2.5 }}
              />
            </svg>
          )}

          {/* Clickable porthole hotspots mapped directly over the artwork */}
          {allZoneLandmarks.map((spot) => {
            const isSelected = selectedId === spot.id;
            const isHovered = hoveredId === spot.id;
            const isFocused = focusedId === spot.id;
            const isSaved = savedIds.includes(spot.id);
            const isFilteredMatch =
              activeCategory !== 'all' && spot.category === activeCategory;
            const routeIndex = routeStops.findIndex((s) => s.id === spot.id);

            // Height percentage scales by container aspect ratio to remain a true circle
            const heightPct = (spot.hotspot.diameter * asset.width) / asset.height;

            return (
              <button
                key={spot.id}
                type="button"
                aria-label={`${spot.number}. ${spot.name[lang]}`}
                aria-pressed={isSelected}
                onMouseEnter={() => setHoveredId(spot.id)}
                onMouseLeave={() =>
                  setHoveredId((prev) => (prev === spot.id ? null : prev))
                }
                onFocus={(e) => {
                  if (e.currentTarget.matches(':focus-visible')) {
                    setFocusedId(spot.id);
                  }
                }}
                onBlur={() =>
                  setFocusedId((prev) => (prev === spot.id ? null : prev))
                }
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
                className={`group hotspot-ring absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-transparent cursor-pointer focus-visible:outline-none hover:ring-4 hover:ring-[#D46A43]/80 ${
                  isHovered || isFocused
                    ? 'z-40'
                    : isSelected
                      ? 'z-30'
                      : isFilteredMatch
                        ? 'z-[25]'
                        : 'z-20'
                } ${
                  isSelected
                    ? 'ring-4 ring-[#D46A43] shadow-[0_0_0_7px_rgba(255,253,249,0.95),0_10px_28px_rgba(184,81,45,0.42)] scale-[1.04]'
                    : isFilteredMatch
                      ? 'ring-4 ring-[#4D6A4D] shadow-[0_0_0_6px_rgba(255,253,249,0.95),0_8px_22px_rgba(77,106,77,0.42)] scale-[1.04]'
                      : isSaved
                        ? 'ring-3 ring-[#D9A04B] shadow-[0_0_0_4px_rgba(255,253,249,0.85)]'
                        : ''
                }`}
              >
                {/* Crisp subtle number badge when selected, filtered, saved, or labels active */}
                {(isSelected || isFilteredMatch || isSaved || showLabels) && (
                  <span
                    className={`absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full flex items-center justify-center text-[11px] font-bold tabular-nums shadow-md transition-transform ${
                      isSelected
                        ? 'bg-[#B8512D] text-[#FFFDF9]'
                        : isFilteredMatch
                          ? 'bg-[#4D6A4D] text-[#FFFDF9] ring-2 ring-[#FFFDF9]'
                          : isSaved
                            ? 'bg-[#D9A04B] text-[#2C3335]'
                            : 'bg-[#FFFDF9] text-[#2C3335] border border-[#8C6A48]/50'
                    }`}
                  >
                    {routeIndex >= 0 && showRouteLine
                      ? routeIndex + 1
                      : spot.number}
                  </span>
                )}
              </button>
            );
          })}

          {/* Dedicated top overlay for label pills so tooltips never slip behind neighboring medallions */}
          <div className="pointer-events-none absolute inset-0 z-50">
            {allZoneLandmarks.map((spot) => {
              const isSelected = selectedId === spot.id;
              const isActive = hoveredId === spot.id || focusedId === spot.id;
              const isVisible = showLabels || isSelected || isActive;
              if (!isVisible) return null;

              const heightPct =
                (spot.hotspot.diameter * asset.width) / asset.height;

              return (
                <span
                  key={`label-${spot.id}`}
                  style={{
                    left: `${spot.hotspot.x}%`,
                    top: `${spot.hotspot.y + heightPct / 2}%`,
                  }}
                  className={`pointer-events-none absolute mt-2 px-3 py-1 rounded-full bg-[#2C3335]/95 text-[#F8F3E8] text-[11px] font-medium whitespace-nowrap shadow-lg ring-1 ring-[#FFFDF9]/15 transition-opacity duration-150 ${
                    isActive ? 'z-30' : isSelected ? 'z-20' : 'z-10'
                  } ${
                    spot.hotspot.x < 28
                      ? '-translate-x-2'
                      : spot.hotspot.x > 72
                        ? '-translate-x-[calc(100%-0.5rem)]'
                        : '-translate-x-1/2'
                  }`}
                >
                  {spot.number}. {spot.name[lang]}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clean horizontal index strip below the map */}
      <div className="px-4 sm:px-5 py-4 border-t border-[#A9C7D1]/45 bg-[#FFFDF9] popup-ambient overflow-hidden">
        <div className="relative z-[1] flex items-center justify-between gap-2 mb-2.5">
          <h3 className="text-xs font-semibold tracking-wider uppercase text-[#3C4446]">
            {UI_TEXT.map.legendTitle[lang]} · {UI_TEXT.zones[zone][lang]}
          </h3>
          <span className="text-xs text-[#3C4446] tabular-nums">
            {allZoneLandmarks.length}
          </span>
        </div>
        <div className="relative z-[1] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
          {allZoneLandmarks.map((spot) => {
            const isSelected = selectedId === spot.id;
            const isFilteredMatch =
              activeCategory !== 'all' && spot.category === activeCategory;
            const isSaved = savedIds.includes(spot.id);
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => onSelectLandmark(spot.id)}
                className={`flex items-center gap-2.5 text-left py-2 px-3 -mx-2 rounded-full transition-all duration-200 cursor-pointer text-sm ${
                  isSelected
                    ? 'bg-[#A9C7D1]/30 text-[#165B73] font-semibold'
                    : isFilteredMatch
                      ? 'bg-[#4D6A4D]/14 text-[#2C3335] font-semibold ring-1 ring-inset ring-[#4D6A4D]/35 hover:bg-[#4D6A4D]/22'
                      : 'text-[#2C3335] hover:bg-[#A9C7D1]/20 hover:text-[#165B73]'
                }`}
              >
                <span
                  className={`tabular-nums font-semibold w-5 shrink-0 ${
                    isFilteredMatch && !isSelected
                      ? 'text-[#4D6A4D]'
                      : 'text-[#735538]'
                  }`}
                >
                  {spot.number}.
                </span>
                <span className="truncate">{spot.name[lang]}</span>
                {isSaved && (
                  <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#4D6A4D] text-[#FFFDF9] text-[10px] font-semibold shrink-0 shadow-xs">
                    <Check className="w-3 h-3 shrink-0" strokeWidth={2.4} />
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
