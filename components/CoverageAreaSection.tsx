"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { PhoneCall, X } from "lucide-react";
import {
  CENTRAL_TOWING_INFO,
  SERVICE_AREA_PINS,
  ServiceAreaCommunity,
} from "@/data/centralTowingContent";
import {
  MINNESOTA_COUNTY_PATHS,
  MINNESOTA_MAP_VIEWBOX,
} from "@/data/minnesotaMapData";
import { SectionHeader } from "@/components/SectionHeader";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { useLanguage } from "@/components/LanguageProvider";
import { ES_COPY } from "@/data/translationsEs";

interface MapPinPlacement {
  name: string;
  x: number;
  y: number;
  labelAlign: "left" | "right";
  labelDx: number;
  labelDy: number;
  tooltipAlignClass: string;
}

// Fallback only: used if the automatic pin-to-county detection finds nothing.
// Normally every county that contains a pin is detected and filled automatically.
const FALLBACK_PINNED_COUNTY_IDS = ["27145", "27009", "27141"];

const BRAND_ORANGE = "#F95E17";
const BRAND_ORANGE_HOVER = "#FF7A3D";

// Mobile: crop the canvas to Minnesota so the map fills the phone screen.
// Format: "minX minY width height". Smaller width/height = bigger map.
// Tighter option focused on the St. Cloud area: "300 200 300 330"
const MOBILE_MAP_VIEWBOX = "245 80 495 480";

const MAP_PIN_COORDS: Record<string, MapPinPlacement> = {
  "St. Cloud HQ": {
    name: "St. Cloud HQ",
    x: 452,
    y: 358,
    labelAlign: "right",
    labelDx: 15,
    labelDy: 5,
    tooltipAlignClass: "translate-x-7 -translate-y-1/4",
  },
  Sartell: {
    name: "Sartell",
    x: 446,
    y: 304,
    labelAlign: "right",
    labelDx: 15,
    labelDy: -6,
    tooltipAlignClass: "translate-x-7 -translate-y-1/2",
  },
  "Sauk Rapids": {
    name: "Sauk Rapids",
    x: 502,
    y: 326,
    labelAlign: "right",
    labelDx: 15,
    labelDy: -5,
    tooltipAlignClass: "translate-x-7 -translate-y-1/2",
  },
  "Waite Park": {
    name: "Waite Park",
    x: 406,
    y: 344,
    labelAlign: "left",
    labelDx: -15,
    labelDy: -5,
    tooltipAlignClass: "-translate-x-[calc(100%+24px)] -translate-y-1/2",
  },
  "St. Joseph": {
    name: "St. Joseph",
    x: 388,
    y: 386,
    labelAlign: "left",
    labelDx: -15,
    labelDy: -5,
    tooltipAlignClass: "-translate-x-[calc(100%+24px)] -translate-y-1/2",
  },
};

function getRouteCurvePath(
  origin: MapPinPlacement,
  target: MapPinPlacement
): string {
  const mx = (origin.x + target.x) / 2;
  const my = (origin.y + target.y) / 2;
  const dx = target.x - origin.x;
  const dy = target.y - origin.y;
  // Subtle quadratic arch perpendicular to segment direction
  const ctrlX = +(mx - dy * 0.16).toFixed(1);
  const ctrlY = +(my + dx * 0.16).toFixed(1);
  return `M${origin.x},${origin.y} Q${ctrlX},${ctrlY} ${target.x},${target.y}`;
}

function TooltipCardContent({
  pin,
  isLocked,
  onClear,
}: {
  pin: ServiceAreaCommunity;
  isLocked: boolean;
  onClear: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-white/95 shadow-[0_12px_30px_rgba(15,23,42,0.10)] backdrop-blur-sm">
      <div
        className={`h-[3px] w-full ${
          pin.isPrimary ? "bg-[#F95E17]" : "bg-[#1E293B]"
        }`}
      />
      <div className="p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span
              className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                pin.isPrimary
                  ? "bg-[#FFF3EC] text-[#C2410C]"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {pin.isPrimary ? "Primary Dispatch HQ" : "Service Coverage Area"}
            </span>
            <h3 className="font-heading mt-1.5 text-[15px] font-bold leading-snug text-[#1C272B]">
              {pin.name}
            </h3>
          </div>

          {isLocked && (
            <button
              type="button"
              onClick={onClear}
              aria-label={`Close ${pin.name} details`}
              className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#1C272B]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
          {pin.note}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
          <span className="text-[11px] font-semibold text-slate-500">
            {pin.corridor}
          </span>
          <a
            href={CENTRAL_TOWING_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#1C272B] transition-colors hover:text-[#F95E17]"
          >
            <PhoneCall className="h-3 w-3 text-[#F95E17]" />
            <span>{CENTRAL_TOWING_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export function CoverageAreaSection() {
  const { lang } = useLanguage();
  const isEs = lang === "es";
  const { ref: headerRef, isVisible: headerVisible } =
    useScrollReveal<HTMLDivElement>(0.12);
  const { ref: mapRef, isVisible: mapVisible } =
    useScrollReveal<HTMLDivElement>(0.16);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const [pinnedIds, setPinnedIds] = useState<Set<string>>(new Set());

  // Phones get a cropped, zoomed-in map so Minnesota fills the screen.
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Find the county under every pin tip, so ALL pinned areas get filled orange.
  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const found = new Set<string>();
    const probe = svg.createSVGPoint();
    // tip first, then tiny offsets in case a tip sits exactly on a county border
    const offsets: Array<[number, number]> = [[0, 0], [0, -3], [3, 0], [-3, 0], [0, 3]];

    Object.values(MAP_PIN_COORDS).forEach((pin) => {
      for (const [ox, oy] of offsets) {
        probe.x = pin.x + ox;
        probe.y = pin.y + oy;
        const hit = MINNESOTA_COUNTY_PATHS.find((county) =>
          pathRefs.current[county.id]?.isPointInFill(probe)
        );
        if (hit) {
          found.add(hit.id);
          break;
        }
      }
    });

    setPinnedIds(found.size ? found : new Set(FALLBACK_PINNED_COUNTY_IDS));
  }, []);

  const [selectedPinName, setSelectedPinName] = useState<string>("");
  const [hoveredPinName, setHoveredPinName] = useState<string>("");
  const [elevatedState, setElevatedState] = useState<{
    id: string;
    active: boolean;
  } | null>(null);

  const hqCoord = MAP_PIN_COORDS["St. Cloud HQ"];
  const selectedPin =
    SERVICE_AREA_PINS.find((p) => p.name === selectedPinName) ?? null;
  const selectedCoord = selectedPin
    ? MAP_PIN_COORDS[selectedPin.name] ?? null
    : null;

  const activeTooltipPinName = hoveredPinName || selectedPinName;
  const tooltipPin =
    SERVICE_AREA_PINS.find((p) => p.name === activeTooltipPinName) ?? null;
  const tooltipCoord = tooltipPin
    ? MAP_PIN_COORDS[tooltipPin.name] ?? null
    : null;
  const isTooltipLocked =
    Boolean(selectedPin) &&
    (!hoveredPinName || hoveredPinName === selectedPinName);

  const elevatedShape = elevatedState
    ? MINNESOTA_COUNTY_PATHS.find((c) => c.id === elevatedState.id) ?? null
    : null;
  const elevatedIsCore = elevatedShape
    ? pinnedIds.has(elevatedShape.id)
    : false;

  const selectedRoutePath =
    selectedPin && selectedPin.name !== "St. Cloud HQ" && selectedCoord
      ? getRouteCurvePath(hqCoord, selectedCoord)
      : null;

  const handleClearSelection = () => {
    setSelectedPinName("");
    setHoveredPinName("");
  };

  return (
    <section
      id="coverage"
      className="w-full overflow-hidden border-t border-slate-200 bg-[#EAECEB] pt-14 sm:pt-16"
    >
      <div className="w-full">
        <div
          ref={headerRef}
          className={`mx-auto max-w-6xl px-4 sm:px-6 transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            headerVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <SectionHeader
            headingLight={isEs ? ES_COPY.coverage.headingLight : "COVERAGE"}
            headingBold={isEs ? ES_COPY.coverage.headingBold : "AREA"}
            subCaption={isEs ? ES_COPY.coverage.subCaption : "Built for Minnesota roads."}
            align="left"
            theme="light"
            accent="blue"
          />
        </div>

        {/* Full-Width Interactive Map Canvas (Locked to the 5 areas) */}
        <div
          ref={mapRef}
          className={`relative mt-6 w-full select-none bg-[#EAECEB] pb-8 sm:pb-12 transform-gpu transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mapVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-14 opacity-0"
          }`}
        >
          <div className="relative mx-auto w-full max-w-[1440px]">
            <svg
              ref={svgRef}
              viewBox={isMobile ? MOBILE_MAP_VIEWBOX : MINNESOTA_MAP_VIEWBOX}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={
                selectedPin
                  ? `Central Towing coverage map highlighting ${selectedPin.name}`
                  : "Central Towing coverage map featuring 5 Central Minnesota service areas"
              }
              onMouseLeave={() => {
                setElevatedState((prev) =>
                  prev ? { ...prev, active: false } : null
                );
                setHoveredPinName("");
              }}
              className="block h-[350px] w-full sm:h-[430px] lg:h-[540px]"
            >
              <defs>
                <radialGradient id="activeAreaHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F95E17" stopOpacity="0.22" />
                  <stop offset="60%" stopColor="#F95E17" stopOpacity="0.07" />
                  <stop offset="100%" stopColor="#F95E17" stopOpacity="0" />
                </radialGradient>
                <filter
                  id="pinDropShadow"
                  x="-35%"
                  y="-35%"
                  width="170%"
                  height="170%"
                >
                  <feDropShadow
                    dx="0"
                    dy="2.5"
                    stdDeviation="2"
                    floodColor="#0F172A"
                    floodOpacity="0.2"
                  />
                </filter>
              </defs>

              {/* Soft Map Paper Background (Click empty canvas deselects) */}
              <rect
                width="1000"
                height="560"
                fill="#EAECEB"
                onClick={handleClearSelection}
                onMouseEnter={() =>
                  setElevatedState((prev) =>
                    prev ? { ...prev, active: false } : null
                  )
                }
              />

              {/* Minnesota County Polygons: pinned (core) counties are filled brand orange */}
              <g>
                {MINNESOTA_COUNTY_PATHS.map((county) => {
                  const isLifted =
                    elevatedState?.active && elevatedState.id === county.id;
                  const isCore = pinnedIds.has(county.id);
                  const baseFill = isCore ? BRAND_ORANGE : "#E1E3E2";
                  const liftedFill = isCore ? BRAND_ORANGE_HOVER : "#D6DADA";
                  return (
                    <path
                      key={county.id}
                      ref={(el) => {
                        pathRefs.current[county.id] = el;
                      }}
                      d={county.d}
                      fill={isLifted ? liftedFill : baseFill}
                      stroke="#FFFFFF"
                      strokeOpacity={0.95}
                      strokeWidth={1}
                      onClick={() => {
                        if (selectedPinName) setSelectedPinName("");
                      }}
                      className="cursor-pointer transition-colors duration-200"
                      onMouseEnter={() =>
                        setElevatedState({ id: county.id, active: true })
                      }
                      onMouseLeave={() =>
                        setElevatedState((prev) =>
                          prev && prev.id === county.id
                            ? { ...prev, active: false }
                            : prev
                        )
                      }
                    />
                  );
                })}
              </g>

              {/* Top Paint Layer: Subtle Smooth County Highlight & Elevation on Hover */}
              {elevatedShape && (
                <g
                  key={elevatedShape.id}
                  pointerEvents="none"
                  className={
                    elevatedState?.active
                      ? "animate-state-elevate-in"
                      : "animate-state-elevate-out"
                  }
                >
                  <path
                    d={elevatedShape.d}
                    fill={elevatedIsCore ? BRAND_ORANGE_HOVER : "#EAECEC"}
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                  {elevatedShape.name && (
                    <text
                      x={elevatedShape.cx}
                      y={elevatedShape.cy}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontWeight="700"
                      letterSpacing="0.06em"
                      fill={elevatedIsCore ? "#FFFFFF" : "#64748B"}
                    >
                      {elevatedShape.name.toUpperCase()}
                    </text>
                  )}
                </g>
              )}

              {/* Animated Dispatch Connection Line (St. Cloud HQ -> Selected Area) */}
              {selectedRoutePath && (
                <g pointerEvents="none">
                  <path
                    d={selectedRoutePath}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.6"
                    strokeOpacity="0.7"
                  />
                  <path
                    d={selectedRoutePath}
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="1.9"
                    strokeOpacity="0.85"
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                    className="animate-route-flow"
                  />
                  <circle
                    cx={hqCoord.x}
                    cy={hqCoord.y}
                    r="3.5"
                    fill="#1E293B"
                    stroke="#FFFFFF"
                    strokeWidth="1.3"
                  />
                </g>
              )}

              {/* Restrained Halo Under the Selected Service Area */}
              {selectedCoord && (
                <g pointerEvents="none">
                  <circle
                    cx={selectedCoord.x}
                    cy={selectedCoord.y}
                    r="42"
                    fill="url(#activeAreaHalo)"
                  />
                  <circle
                    cx={selectedCoord.x}
                    cy={selectedCoord.y}
                    r="16"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeOpacity="0.7"
                  >
                    <animate
                      attributeName="r"
                      values="12;21;12"
                      dur="2.8s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="stroke-opacity"
                      values="0.8;0.1;0.8"
                      dur="2.8s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </g>
              )}

              {/* 5 Selectable Service Area Teardrop Pins (Staggered Bottom-to-Top Reveal) */}
              <g>
                {SERVICE_AREA_PINS.map((pin, idx) => {
                  const c = MAP_PIN_COORDS[pin.name];
                  if (!c) return null;
                  const isSelected = pin.name === selectedPinName;
                  const isHovered = pin.name === hoveredPinName;
                  // Pins stay dark so they stand out on the orange counties
                  const pinFill = "#1E293B";
                  const markerScale = isSelected
                    ? 1.22
                    : isHovered
                    ? 1.13
                    : 1;
                  const textAnchor = c.labelAlign === "left" ? "end" : "start";

                  return (
                    <g
                      key={pin.name}
                      transform={`translate(${c.x}, ${c.y})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPinName(isSelected ? "" : pin.name);
                      }}
                      onMouseEnter={() => setHoveredPinName(pin.name)}
                      onMouseLeave={() =>
                        setHoveredPinName((prev) =>
                          prev === pin.name ? "" : prev
                        )
                      }
                      onFocus={() => setHoveredPinName(pin.name)}
                      onBlur={() =>
                        setHoveredPinName((prev) =>
                          prev === pin.name ? "" : prev
                        )
                      }
                      role="button"
                      tabIndex={0}
                      aria-label={`Highlight ${pin.name} on coverage map`}
                      aria-pressed={isSelected}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedPinName(isSelected ? "" : pin.name);
                        }
                      }}
                      className="cursor-pointer touch-manipulation outline-none"
                    >
                      <g
                        style={{
                          transform: mapVisible
                            ? "translateY(0px)"
                            : "translateY(22px)",
                          opacity: mapVisible ? 1 : 0,
                          transition:
                            "transform 650ms cubic-bezier(0.22,1,0.36,1), opacity 550ms ease",
                          transitionDelay: mapVisible
                            ? `${180 + idx * 80}ms`
                            : "0ms",
                        }}
                      >
                        {/* Large invisible hit target for easy desktop hover & mobile tap */}
                        <circle r="26" cy="-12" fill="transparent" />

                        {/* White Pulse Ring on Marker Hover (visible on orange) */}
                        {isHovered && (
                          <circle
                            cx="0"
                            cy="-19.8"
                            r="12.5"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="1.8"
                            pointerEvents="none"
                            className="animate-pin-hover-pulse"
                          />
                        )}

                        {/* Map Teardrop Marker */}
                        <g
                          filter="url(#pinDropShadow)"
                          style={{
                            transform: `scale(${markerScale})`,
                            transformOrigin: "0px 0px",
                            transition:
                              "transform 240ms cubic-bezier(0.22,1,0.36,1)",
                          }}
                        >
                          <path
                            d="M0,0 C-7.5,-8.2 -12,-14.2 -12,-19.8 A12,12 0 1,1 12,-19.8 C12,-14.2 7.5,-8.2 0,0 Z"
                            fill={pinFill}
                            stroke="#FFFFFF"
                            strokeWidth="1.6"
                            style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                          />
                          <circle
                            cx="0"
                            cy="-19.8"
                            r="6.2"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="1.6"
                          />
                          <circle cx="0" cy="-19.8" r="2.7" fill="#FFFFFF" />
                        </g>

                        {/* Crisp Area Label (dark text with a light outline, readable on orange) */}
                        <text
                          x={c.labelDx}
                          y={c.labelDy}
                          textAnchor={textAnchor}
                          fontSize={isSelected || isHovered ? "13" : "12"}
                          fontWeight="800"
                          fill="#1E293B"
                          stroke="#FFFFFF"
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                          paintOrder="stroke"
                          style={{ transition: "font-size 200ms ease" }}
                        >
                          {pin.name}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Desktop: Floating Information Tooltip Anchored Next to Pin */}
            {tooltipPin && tooltipCoord && (
              <div
                style={{
                  left: `${(tooltipCoord.x / 1000) * 100}%`,
                  top: `${(tooltipCoord.y / 560) * 100}%`,
                }}
                className={`absolute z-30 hidden w-[290px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
                  isTooltipLocked
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                } ${tooltipCoord.tooltipAlignClass}`}
              >
                <TooltipCardContent
                  pin={tooltipPin}
                  isLocked={isTooltipLocked}
                  onClear={handleClearSelection}
                />
              </div>
            )}

            {/* Mobile/Tablet: Quick-Select City Pills + Responsive Detail Card */}
            <div className="px-4 pt-3 md:hidden">
              <div className="flex flex-wrap gap-2">
                {SERVICE_AREA_PINS.map((pin) => {
                  const active = selectedPinName === pin.name;
                  return (
                    <button
                      key={pin.name}
                      type="button"
                      onClick={() =>
                        setSelectedPinName(active ? "" : pin.name)
                      }
                      aria-pressed={active}
                      className={`cursor-pointer rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                        active
                          ? "border-[#F95E17] bg-[#F95E17] text-white"
                          : "border-slate-300 bg-white text-[#1C272B] hover:border-[#F95E17]"
                      }`}
                    >
                      {pin.name}
                    </button>
                  );
                })}
              </div>

              {tooltipPin && (
                <div className="mt-3">
                  <TooltipCardContent
                    pin={tooltipPin}
                    isLocked={Boolean(selectedPin)}
                    onClear={handleClearSelection}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}