import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CONSTELLATION_MAP, ZODIAC_CONSTELLATIONS, getConstellationName } from '../data/constellations';
import { UI_TRANSLATIONS } from '../i18n/translations';
import {
  CelestialBodyId,
  CelestialBodyPosition,
  ConstellationId,
  Language,
  ObservatorySnapshot
} from '../types/astronomy';
import { norm360 } from '../utils/astronomy';
import { ConstellationIcon } from './ConstellationIcon';
import { ConstellationModal } from './ConstellationModal';

export type SkyViewMode = 'horizon' | 'ecliptic';

export interface ObserverPreset {
  id: string;
  labelRo: string;
  labelEn: string;
  lat: number;
  lon: number;
}

export const OBSERVER_PRESETS: ObserverPreset[] = [
  { id: 'bucharest', labelRo: 'București (44,4°N)', labelEn: 'Bucharest (44.4°N)', lat: 44.4268, lon: 26.1025 },
  { id: 'london', labelRo: 'Londra (51,5°N)', labelEn: 'London (51.5°N)', lat: 51.5074, lon: -0.1278 },
  { id: 'newyork', labelRo: 'New York (40,7°N)', labelEn: 'New York (40.7°N)', lat: 40.7128, lon: -74.006 },
  { id: 'tokyo', labelRo: 'Tokyo (35,7°N)', labelEn: 'Tokyo (35.7°N)', lat: 35.6762, lon: 139.6503 }
];

interface SkyObservatoryCanvasProps {
  snapshot: ObservatorySnapshot;
  observedDate: Date;
  isLiveMode: boolean;
  lang: Language;
  selectedConstellationId: ConstellationId;
  observerPresetId: string;
  onChangeObserverPreset: (id: string) => void;
  onSelectConstellation: (id: ConstellationId) => void;
  onSelectBody?: (body: CelestialBodyPosition) => void;
}

interface BackgroundStar {
  angle: number;
  radiusNorm: number;
  size: number;
  alpha: number;
  tint: string;
}

interface HitTarget {
  type: 'body' | 'constellation';
  x: number;
  y: number;
  radius: number;
  bodyId?: CelestialBodyId;
  constellationId: ConstellationId;
}

function createSeededStars(count: number): BackgroundStar[] {
  const stars: BackgroundStar[] = [];
  let seed = 42197;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const r = nextRand();
    stars.push({
      angle: nextRand() * Math.PI * 2,
      radiusNorm: 0.08 + Math.sqrt(nextRand()) * 0.9,
      size: r > 0.9 ? 1.7 : r > 0.65 ? 1.15 : 0.75,
      alpha: 0.22 + nextRand() * 0.55,
      tint: r > 0.85 ? '#F3E5AB' : r > 0.6 ? '#BAE6FD' : '#E2E8F0'
    });
  }
  return stars;
}

function getConstellationMidLon(start: number, end: number): number {
  if (start > end) {
    const span = 360 - start + end;
    return norm360(start + span / 2);
  }
  return (start + end) / 2;
}

export const SkyObservatoryCanvas: React.FC<SkyObservatoryCanvasProps> = ({
  snapshot,
  observedDate,
  isLiveMode,
  lang,
  selectedConstellationId,
  observerPresetId,
  onChangeObserverPreset,
  onSelectConstellation,
  onSelectBody
}) => {
  const t = UI_TRANSLATIONS[lang];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hitTargetsRef = useRef<HitTarget[]>([]);

  const [skyMode, setSkyMode] = useState<SkyViewMode>('horizon');
  const [showEclipticOverlay, setShowEclipticOverlay] = useState<boolean>(true);
  const [selectedBodyId, setSelectedBodyId] = useState<CelestialBodyId | null>('sun');
  const [modalConstellationId, setModalConstellationId] = useState<ConstellationId | null>(null);
  const [hoveredTarget, setHoveredTarget] = useState<{
    title: string;
    subtitle: string;
    x: number;
    y: number;
  } | null>(null);

  const bgStars = useMemo(() => createSeededStars(220), []);

  const lonToCanvasAngle = (lonDeg: number) => {
    return -Math.PI / 2 - (norm360(lonDeg) * Math.PI) / 180;
  };

  // Stereographic-like horizon projection: Zenith (alt=90) at center, Horizon (alt=0) at horizonR,
  // Below horizon (alt=-90..0) continues smoothly up to outerR.
  const altAzToXY = (
    altDeg: number,
    azDeg: number,
    cx: number,
    cy: number,
    horizonR: number
  ) => {
    const radialNorm = (90 - altDeg) / 90; // 0 at zenith, 1 at horizon, up to 2 at nadir
    const clampedR = Math.min(1.24, Math.max(0, radialNorm)) * horizonR;
    // Standard sky map looking up: North at top (-PI/2), East at left (-PI), South at bottom (+PI/2), West at right (0)
    const theta = -Math.PI / 2 - (azDeg * Math.PI) / 180;
    return {
      x: cx + Math.cos(theta) * clampedR,
      y: cy + Math.sin(theta) * clampedR
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(320, rect.width);
    const height = Math.max(320, rect.height);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height / 2;
    const outerR = Math.min(width, height) * 0.45;
    const targets: HitTarget[] = [];

    // 1. Night sky background
    const skyGrad = ctx.createRadialGradient(cx, cy, outerR * 0.1, cx, cy, outerR * 1.2);
    skyGrad.addColorStop(0, '#101B33');
    skyGrad.addColorStop(0.55, '#090F1E');
    skyGrad.addColorStop(1, '#06080E');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Background stars
    for (const s of bgStars) {
      const sx = cx + Math.cos(s.angle) * (s.radiusNorm * outerR);
      const sy = cy + Math.sin(s.angle) * (s.radiusNorm * outerR);
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (skyMode === 'horizon') {
      const horizonR = outerR * 0.78;

      // Ground/below-horizon subtle shaded annulus
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, outerR * 1.02, 0, Math.PI * 2);
      ctx.arc(cx, cy, horizonR, 0, Math.PI * 2, true);
      ctx.fillStyle = 'rgba(4, 6, 12, 0.58)';
      ctx.fill();
      ctx.restore();

      // Altitude rings: 0° (Horizon), 30°, 60°
      const altRings = [
        { alt: 0, label: t.sky.horizonRingLabel, stroke: 'rgba(212, 175, 55, 0.48)', width: 1.4 },
        { alt: 30, label: '30°', stroke: 'rgba(148, 163, 184, 0.16)', width: 1 },
        { alt: 60, label: '60°', stroke: 'rgba(148, 163, 184, 0.14)', width: 1 }
      ];
      for (const ring of altRings) {
        const r = ((90 - ring.alt) / 90) * horizonR;
        ctx.strokeStyle = ring.stroke;
        ctx.lineWidth = ring.width;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.font = '500 9px "JetBrains Mono", monospace';
        ctx.fillStyle = ring.alt === 0 ? '#D4AF37' : '#64748B';
        ctx.textAlign = 'left';
        ctx.fillText(ring.label, cx + 4, cy - r + 10);
      }

      // N / E / S / W cardinal crosshairs and labels
      const cardinals = [
        { az: 0, label: 'N' },
        { az: 90, label: 'E' },
        { az: 180, label: 'S' },
        { az: 270, label: lang === 'en' ? 'W' : 'V' }
      ];
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - horizonR, cy);
      ctx.lineTo(cx + horizonR, cy);
      ctx.moveTo(cx, cy - horizonR);
      ctx.lineTo(cx, cy + horizonR);
      ctx.stroke();

      const placedBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
      const overlapsPlaced = (x1: number, y1: number, x2: number, y2: number) =>
        placedBoxes.some((b) => !(x2 < b.x1 || x1 > b.x2 || y2 < b.y1 || y1 > b.y2));

      const placeLabelBox = (
        text: string,
        anchorX: number,
        anchorY: number,
        align: CanvasTextAlign,
        offsets: number[]
      ) => {
        const w = ctx.measureText(text).width + 6;
        const h = 13;
        for (const dy of offsets) {
          const cyLabel = anchorY + dy;
          const x1 =
            align === 'center' ? anchorX - w / 2 : align === 'left' ? anchorX : anchorX - w;
          const x2 = x1 + w;
          const y1 = cyLabel - h / 2;
          const y2 = cyLabel + h / 2;
          if (!overlapsPlaced(x1, y1, x2, y2)) {
            placedBoxes.push({ x1, y1, x2, y2 });
            return cyLabel;
          }
        }
        const fallbackY = anchorY + offsets[0];
        const x1 =
          align === 'center' ? anchorX - w / 2 : align === 'left' ? anchorX : anchorX - w;
        placedBoxes.push({ x1, y1: fallbackY - h / 2, x2: x1 + w, y2: fallbackY + h / 2 });
        return fallbackY;
      };

      for (const card of cardinals) {
        const pt = altAzToXY(-10, card.az, cx, cy, horizonR);
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillStyle = card.az === 180 ? '#F3E5AB' : '#94A3B8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(card.label, pt.x, pt.y);
        placedBoxes.push({ x1: pt.x - 10, y1: pt.y - 8, x2: pt.x + 10, y2: pt.y + 8 });
      }

      // Toggle-able Ecliptic Path Overlay with all 13 IAU constellation boundaries (including Ophiuchus)
      if (showEclipticOverlay) {
        const samples = snapshot.eclipticOverlay.samples;
        for (let i = 0; i < samples.length; i++) {
          const s1 = samples[i];
          const s2 = samples[(i + 1) % samples.length];
          const p1 = altAzToXY(s1.altitudeDeg, s1.azimuthDeg, cx, cy, horizonR);
          const p2 = altAzToXY(s2.altitudeDeg, s2.azimuthDeg, cx, cy, horizonR);
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist > horizonR * 0.45) continue;

          const isOphSeg = s1.constellationId === 'ophiuchus';
          const above = s1.isAboveHorizon || s2.isAboveHorizon;

          ctx.save();
          if (isOphSeg) {
            ctx.strokeStyle = above ? '#38BDF8' : 'rgba(56, 189, 248, 0.55)';
            ctx.lineWidth = 2.5;
            ctx.shadowColor = 'rgba(56, 189, 248, 0.55)';
            ctx.shadowBlur = 6;
          } else {
            ctx.strokeStyle = above ? 'rgba(212, 175, 55, 0.72)' : 'rgba(212, 175, 55, 0.28)';
            ctx.lineWidth = 1.4;
            ctx.setLineDash([5, 4]);
          }
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
          ctx.restore();
        }

        // Draw perpendicular ticks for all 13 constellation boundaries along the ecliptic
        for (const b of snapshot.eclipticOverlay.boundaries) {
          const pStart = altAzToXY(b.tickStartAlt, b.tickStartAz, cx, cy, horizonR);
          const pEnd = altAzToXY(b.tickEndAlt, b.tickEndAz, cx, cy, horizonR);
          const pCenter = altAzToXY(b.altitudeDeg, b.azimuthDeg, cx, cy, horizonR);
          const isOphBorder = b.constellationId === 'ophiuchus' || b.constellationId === 'sagittarius';

          ctx.strokeStyle = isOphBorder
            ? b.isAboveHorizon
              ? '#7DD3FC'
              : 'rgba(56, 189, 248, 0.7)'
            : b.isAboveHorizon
            ? 'rgba(243, 229, 171, 0.75)'
            : 'rgba(212, 175, 55, 0.35)';
          ctx.lineWidth = isOphBorder ? 1.9 : 1.2;
          ctx.beginPath();
          ctx.moveTo(pStart.x, pStart.y);
          ctx.lineTo(pEnd.x, pEnd.y);
          ctx.stroke();

          ctx.fillStyle = isOphBorder ? '#38BDF8' : '#D4AF37';
          ctx.beginPath();
          ctx.arc(pCenter.x, pCenter.y, isOphBorder ? 2.6 : 1.7, 0, Math.PI * 2);
          ctx.fill();

          if (isOphBorder) {
            ctx.font = '600 9px "JetBrains Mono", monospace';
            ctx.fillStyle = '#BAE6FD';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const label = `${b.boundaryLonJ2000.toFixed(1)}°`;
            const ly = placeLabelBox(label, pStart.x, pStart.y, 'center', [9, -10, 18]);
            ctx.fillText(label, pStart.x, ly);
          }
        }
      }

      // Draw all 13 constellation asterisms in true Alt/Az (highlighting Ophiuchus & selected!)
      for (const cp of snapshot.constellationSkyPoints) {
        const cInfo = CONSTELLATION_MAP[cp.id];
        const isSelected = cp.id === selectedConstellationId;
        const isOph = cp.id === 'ophiuchus';
        const cLabel = getConstellationName(cInfo, lang);

        const starPts = cp.starsAltAz.map((st) => ({
          ...st,
          ...altAzToXY(st.altitudeDeg, st.azimuthDeg, cx, cy, horizonR),
          above: st.altitudeDeg >= 0
        }));

        // Ophiuchus aura glow on sky dome
        if (isOph || isSelected) {
          const centerPt = altAzToXY(cp.altitudeDeg, cp.azimuthDeg, cx, cy, horizonR);
          const aura = ctx.createRadialGradient(centerPt.x, centerPt.y, 4, centerPt.x, centerPt.y, 42);
          aura.addColorStop(
            0,
            isSelected ? 'rgba(212, 175, 55, 0.22)' : 'rgba(56, 189, 248, 0.20)'
          );
          aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(centerPt.x, centerPt.y, 42, 0, Math.PI * 2);
          ctx.fill();
        }

        // Asterism edges
        ctx.strokeStyle = isSelected
          ? 'rgba(243, 229, 171, 0.85)'
          : isOph
          ? 'rgba(56, 189, 248, 0.8)'
          : cp.isAboveHorizon
          ? 'rgba(148, 163, 184, 0.35)'
          : 'rgba(100, 116, 139, 0.16)';
        ctx.lineWidth = isOph || isSelected ? 1.5 : 0.9;
        for (const [i1, i2] of cInfo.edges) {
          const p1 = starPts[i1];
          const p2 = starPts[i2];
          if (!p1 || !p2) continue;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }

        // Stars
        for (const sp of starPts) {
          const r = Math.max(1.3, (isOph ? 3.2 : 2.6) - sp.mag * 0.32);
          ctx.fillStyle = isSelected ? '#F6E299' : isOph ? '#38BDF8' : sp.above ? '#E2E8F0' : '#64748B';
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Constellation label + hit target
        const cPt = altAzToXY(cp.altitudeDeg, cp.azimuthDeg, cx, cy, horizonR);
        ctx.font =
          isOph || isSelected
            ? '600 11px "Plus Jakarta Sans", sans-serif'
            : '500 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = isSelected
          ? '#F3E5AB'
          : isOph
          ? '#7DD3FC'
          : cp.isAboveHorizon
          ? '#94A3B8'
          : '#475569';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const displayLabel = isOph ? `★ ${cLabel}` : cLabel;
        const labelY = placeLabelBox(displayLabel, cPt.x, cPt.y, 'center', [-13, 14, -25, 26]);
        ctx.fillText(displayLabel, cPt.x, labelY);

        targets.push({
          type: 'constellation',
          x: cPt.x,
          y: cPt.y,
          radius: 24,
          constellationId: cp.id
        });
        targets.push({
          type: 'constellation',
          x: cPt.x,
          y: labelY,
          radius: 26,
          constellationId: cp.id
        });
        for (const sp of starPts) {
          targets.push({
            type: 'constellation',
            x: sp.x,
            y: sp.y,
            radius: 14,
            constellationId: cp.id
          });
        }
      }

      // Draw Zenith marker
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '500 9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#94A3B8';
      ctx.textAlign = 'center';
      ctx.fillText(t.sky.zenithLabel, cx, cy + 12);

      // Draw Live Planets in true Alt/Az
      for (const body of snapshot.bodies) {
        const pt = altAzToXY(body.altitudeDeg, body.azimuthDeg, cx, cy, horizonR);
        const bName = lang === 'en' ? body.nameEn : body.nameRo;
        const isSelectedBody = body.id === selectedBodyId;

        if (body.id === 'sun' || isSelectedBody) {
          const glow = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, 18);
          glow.addColorStop(0, body.id === 'sun' ? 'rgba(245, 158, 11, 0.7)' : 'rgba(56, 189, 248, 0.45)');
          glow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 18, 0, Math.PI * 2);
          ctx.fill();
        }

        const dotR = body.id === 'sun' ? 7 : body.id === 'moon' ? 6 : 4.8;
        ctx.globalAlpha = body.isAboveHorizon ? 1 : 0.55;
        ctx.fillStyle = body.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isSelectedBody ? '#F3E5AB' : '#07090E';
        ctx.lineWidth = isSelectedBody ? 2 : 1.5;
        ctx.stroke();

        const labelText = `${bName}${body.isRetrograde ? ' Rx' : ''}`;
        const align: CanvasTextAlign = pt.x >= cx ? 'left' : 'right';
        const anchorX = pt.x + (pt.x >= cx ? dotR + 6 : -(dotR + 6));
        ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
        const ly = placeLabelBox(labelText, anchorX, pt.y, align, [0, 14, -14, 28, -28]);

        ctx.fillStyle = body.isAboveHorizon ? '#F8FAFC' : '#94A3B8';
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';
        ctx.fillText(labelText, anchorX, ly);
        ctx.globalAlpha = 1;

        targets.push({
          type: 'body',
          x: pt.x,
          y: pt.y,
          radius: 15,
          bodyId: body.id,
          constellationId: body.constellationId
        });
      }
    } else {
      // ECLIPTIC 360° WHEEL MODE
      const eclipticR = outerR * 0.72;
      const innerR = outerR * 0.38;

      const rings = [
        { r: outerR, stroke: 'rgba(148, 163, 184, 0.22)', width: 1 },
        { r: outerR * 0.86, stroke: 'rgba(148, 163, 184, 0.10)', width: 1 },
        { r: eclipticR, stroke: 'rgba(212, 175, 55, 0.36)', width: 1.2 },
        { r: innerR, stroke: 'rgba(56, 189, 248, 0.18)', width: 1 }
      ];
      for (const ring of rings) {
        ctx.strokeStyle = ring.stroke;
        ctx.lineWidth = ring.width;
        ctx.beginPath();
        ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      for (let deg = 0; deg < 360; deg += 15) {
        const a = lonToCanvasAngle(deg);
        const r1 = deg % 30 === 0 ? outerR - 7 : outerR - 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * outerR, cy + Math.sin(a) * outerR);
        ctx.stroke();
      }

      for (const c of ZODIAC_CONSTELLATIONS) {
        const isSelected = c.id === selectedConstellationId;
        const isOph = c.id === 'ophiuchus';
        const startA = lonToCanvasAngle(c.startLonJ2000);
        const endA = lonToCanvasAngle(c.endLonJ2000);
        const cLabel = getConstellationName(c, lang);

        if (isSelected || isOph) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, outerR * 0.99, startA, endA, true);
          ctx.arc(cx, cy, eclipticR * 0.88, endA, startA, false);
          ctx.closePath();
          ctx.fillStyle = isSelected ? 'rgba(212, 175, 55, 0.15)' : 'rgba(56, 189, 248, 0.10)';
          ctx.fill();
          ctx.restore();
        }

        ctx.strokeStyle = isOph ? 'rgba(56, 189, 248, 0.5)' : 'rgba(148, 163, 184, 0.18)';
        ctx.lineWidth = isOph ? 1.2 : 0.8;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(startA) * (eclipticR * 0.86), cy + Math.sin(startA) * (eclipticR * 0.86));
        ctx.lineTo(cx + Math.cos(startA) * outerR, cy + Math.sin(startA) * outerR);
        ctx.stroke();

        // Ecliptic Path Overlay on 360° Wheel: guiding curve + 13 boundary ticks & Ophiuchus highlight
        if (showEclipticOverlay) {
          ctx.save();
          ctx.strokeStyle = isOph ? '#38BDF8' : 'rgba(212, 175, 55, 0.72)';
          ctx.lineWidth = isOph ? 2.6 : 1.5;
          if (!isOph) {
            ctx.setLineDash([5, 4]);
          } else {
            ctx.shadowColor = 'rgba(56, 189, 248, 0.55)';
            ctx.shadowBlur = 6;
          }
          ctx.beginPath();
          ctx.arc(cx, cy, eclipticR, startA, endA, true);
          ctx.stroke();
          ctx.restore();

          const isOphBorder = c.id === 'ophiuchus' || c.id === 'sagittarius';
          const tickInner = eclipticR - (isOphBorder ? 9 : 6);
          const tickOuter = eclipticR + (isOphBorder ? 9 : 6);
          ctx.strokeStyle = isOphBorder ? '#7DD3FC' : '#F3E5AB';
          ctx.lineWidth = isOphBorder ? 1.8 : 1.2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(startA) * tickInner, cy + Math.sin(startA) * tickInner);
          ctx.lineTo(cx + Math.cos(startA) * tickOuter, cy + Math.sin(startA) * tickOuter);
          ctx.stroke();

          if (c.id !== 'scorpius') {
            const degR = outerR * 0.92;
            const degAngle = startA - 0.035;
            ctx.font = isOphBorder
              ? '600 9px "JetBrains Mono", monospace'
              : '500 8px "JetBrains Mono", monospace';
            ctx.fillStyle = isOphBorder ? '#7DD3FC' : 'rgba(212, 175, 55, 0.78)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(
              `${c.startLonJ2000.toFixed(0)}°`,
              cx + Math.cos(degAngle) * degR,
              cy + Math.sin(degAngle) * degR
            );
          }
        }

        const midLon = getConstellationMidLon(c.startLonJ2000, c.endLonJ2000);
        const starPoints = c.stars.map((st) => {
          const stAngle = lonToCanvasAngle(midLon + st.x * 0.75);
          const stRadius = eclipticR + st.y * (outerR * 0.0085);
          return {
            px: cx + Math.cos(stAngle) * stRadius,
            py: cy + Math.sin(stAngle) * stRadius,
            mag: st.mag
          };
        });

        ctx.strokeStyle = isSelected
          ? 'rgba(243, 229, 171, 0.78)'
          : isOph
          ? 'rgba(56, 189, 248, 0.72)'
          : 'rgba(148, 163, 184, 0.34)';
        ctx.lineWidth = isSelected || isOph ? 1.3 : 0.9;
        for (const [i1, i2] of c.edges) {
          const p1 = starPoints[i1];
          const p2 = starPoints[i2];
          if (!p1 || !p2) continue;
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.stroke();
        }

        for (const sp of starPoints) {
          const starR = Math.max(1.2, 2.8 - sp.mag * 0.35);
          ctx.fillStyle = isSelected ? '#F6E299' : isOph ? '#7DD3FC' : '#E2E8F0';
          ctx.beginPath();
          ctx.arc(sp.px, sp.py, starR, 0, Math.PI * 2);
          ctx.fill();
        }

        const labelLonOffset = c.id === 'scorpius' ? -3.0 : c.id === 'ophiuchus' ? 2.5 : 0;
        const midAngle = lonToCanvasAngle(midLon + labelLonOffset);
        const labelR = c.id === 'scorpius' ? outerR * 1.13 : outerR * 1.07;
        const lx = cx + Math.cos(midAngle) * labelR;
        const ly = cy + Math.sin(midAngle) * labelR;
        ctx.font =
          isSelected || isOph
            ? '600 11px "Plus Jakarta Sans", sans-serif'
            : '500 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = isSelected ? '#F3E5AB' : isOph ? '#38BDF8' : '#94A3B8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cLabel, lx, ly);

        targets.push({
          type: 'constellation',
          x: cx + Math.cos(midAngle) * eclipticR,
          y: cy + Math.sin(midAngle) * eclipticR,
          radius: 28,
          constellationId: c.id
        });
        targets.push({
          type: 'constellation',
          x: lx,
          y: ly,
          radius: 24,
          constellationId: c.id
        });
      }

      // Center LST Hub
      ctx.fillStyle = '#0D1322';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, innerR * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('J2000 ECLIPTIC', cx, cy - 6);
      ctx.fillStyle = '#F3E5AB';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText(`LST ${snapshot.localSiderealTimeLabel}`, cx, cy + 10);

      const placedPositions: { angle: number; radius: number; labelY: number }[] = [];
      for (const body of snapshot.bodies) {
        const a = lonToCanvasAngle(body.lonJ2000);
        let r = body.id === 'sun' ? eclipticR : body.id === 'moon' ? eclipticR * 0.85 : eclipticR * 0.68;

        for (const prev of placedPositions) {
          const dAng = Math.abs(Math.atan2(Math.sin(a - prev.angle), Math.cos(a - prev.angle)));
          if (dAng < 0.22 && Math.abs(r - prev.radius) < 22) {
            r -= 24;
          }
        }

        const bx = cx + Math.cos(a) * r;
        const by = cy + Math.sin(a) * r;
        let labelY = by;
        for (const prev of placedPositions) {
          const dAng = Math.abs(Math.atan2(Math.sin(a - prev.angle), Math.cos(a - prev.angle)));
          if (dAng < 0.32 && Math.abs(labelY - prev.labelY) < 15) {
            labelY = prev.labelY + 15;
          }
        }
        placedPositions.push({ angle: a, radius: r, labelY });

        ctx.strokeStyle =
          body.id === 'sun' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(148, 163, 184, 0.15)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (innerR * 0.42), cy + Math.sin(a) * (innerR * 0.42));
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.setLineDash([]);

        if (body.id === 'sun' || body.id === selectedBodyId) {
          const sunGlow = ctx.createRadialGradient(bx, by, 2, bx, by, 18);
          sunGlow.addColorStop(0, body.id === 'sun' ? 'rgba(245, 158, 11, 0.7)' : 'rgba(56, 189, 248, 0.45)');
          sunGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = sunGlow;
          ctx.beginPath();
          ctx.arc(bx, by, 18, 0, Math.PI * 2);
          ctx.fill();
        }

        const dotR = body.id === 'sun' ? 7 : body.id === 'moon' ? 6 : 4.5;
        ctx.fillStyle = body.color;
        ctx.beginPath();
        ctx.arc(bx, by, dotR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = body.id === selectedBodyId ? '#F3E5AB' : '#07090E';
        ctx.lineWidth = body.id === selectedBodyId ? 2 : 1.5;
        ctx.stroke();

        const bName = lang === 'en' ? body.nameEn : body.nameRo;
        ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#F8FAFC';
        ctx.textAlign = bx >= cx ? 'left' : 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          `${bName}${body.isRetrograde ? ' Rx' : ''}`,
          bx + (bx >= cx ? dotR + 6 : -(dotR + 6)),
          labelY
        );

        targets.push({
          type: 'body',
          x: bx,
          y: by,
          radius: 15,
          bodyId: body.id,
          constellationId: body.constellationId
        });
      }
    }

    hitTargetsRef.current = targets;
  }, [
    snapshot,
    selectedConstellationId,
    selectedBodyId,
    skyMode,
    showEclipticOverlay,
    lang,
    bgStars,
    t.sky.horizonRingLabel,
    t.sky.zenithLabel
  ]);

  const findNearestTarget = (mx: number, my: number): HitTarget | null => {
    let best: HitTarget | null = null;
    let bestDist = Infinity;
    // Prioritize planets first
    for (const target of hitTargetsRef.current) {
      const dist = Math.hypot(mx - target.x, my - target.y);
      const priorityBias = target.type === 'body' ? 0 : 12;
      if (dist <= target.radius && dist + priorityBias < bestDist) {
        best = target;
        bestDist = dist + priorityBias;
      }
    }
    return best;
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const hit = findNearestTarget(mx, my);
    if (hit && hit.type === 'body' && hit.bodyId) {
      const body = snapshot.bodies.find((b) => b.id === hit.bodyId);
      if (body) {
        const cInfo = CONSTELLATION_MAP[body.constellationId];
        setHoveredTarget({
          title: `${lang === 'en' ? body.nameEn : body.nameRo} · ${getConstellationName(cInfo, lang)}`,
          subtitle: `Alt ${body.altitudeDeg.toFixed(1)}° · Az ${body.azimuthDeg.toFixed(0)}° · ${body.lonJ2000.toFixed(1)}° J2000`,
          x: mx,
          y: my
        });
        return;
      }
    }

    if (hit && hit.type === 'constellation') {
      const cInfo = CONSTELLATION_MAP[hit.constellationId];
      const skyPt = snapshot.constellationSkyPoints.find((p) => p.id === hit.constellationId);
      setHoveredTarget({
        title: `${getConstellationName(cInfo, lang)}${cInfo.isOphiuchus ? ` (${t.sky.ophiuchusTag})` : ''}`,
        subtitle: skyPt
          ? `Alt ${skyPt.altitudeDeg.toFixed(1)}° · Az ${skyPt.azimuthDeg.toFixed(0)}° · ${cInfo.startLonJ2000.toFixed(0)}°–${cInfo.endLonJ2000.toFixed(0)}°`
          : '',
        x: mx,
        y: my
      });
      return;
    }

    setHoveredTarget(null);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const hit = findNearestTarget(mx, my);
    if (hit) {
      onSelectConstellation(hit.constellationId);
      if (hit.type === 'body' && hit.bodyId) {
        setSelectedBodyId(hit.bodyId);
      } else if (hit.type === 'constellation') {
        setModalConstellationId(hit.constellationId);
      }
      return;
    }

    if (skyMode === 'ecliptic') {
      const x = mx - rect.width / 2;
      const y = my - rect.height / 2;
      const angle = Math.atan2(y, x);
      const lonDeg = norm360(((-Math.PI / 2 - angle) * 180) / Math.PI);
      const matched = ZODIAC_CONSTELLATIONS.find((c) => {
        if (c.startLonJ2000 > c.endLonJ2000) {
          return lonDeg >= c.startLonJ2000 || lonDeg < c.endLonJ2000;
        }
        return lonDeg >= c.startLonJ2000 && lonDeg < c.endLonJ2000;
      });
      if (matched) {
        onSelectConstellation(matched.id);
        setModalConstellationId(matched.id);
      }
    }
  };

  const activePreset =
    OBSERVER_PRESETS.find((p) => p.id === observerPresetId) ?? OBSERVER_PRESETS[0];
  const observerLabel = lang === 'en' ? activePreset.labelEn : activePreset.labelRo;

  const selectedConst = CONSTELLATION_MAP[selectedConstellationId];
  const selectedConstSky = snapshot.constellationSkyPoints.find(
    (p) => p.id === selectedConstellationId
  );
  const selectedBody = snapshot.bodies.find((b) => b.id === selectedBodyId) ?? null;
  const bodiesInSelected = snapshot.bodies.filter((b) => b.constellationId === selectedConstellationId);

  return (
    <div className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-4 sm:p-5">
      {/* Canvas Header + Mode / Observer / Ecliptic Overlay / Ophiuchus Controls */}
      <div className="flex flex-col 2xl:flex-row 2xl:items-center justify-between gap-3 pb-3.5 border-b border-[#1A2336]">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC]">
            {skyMode === 'horizon' ? t.sky.titleHorizon : t.sky.titleEcliptic}
          </h2>
          <p className="text-xs text-[#94A3B8]">
            {skyMode === 'horizon' ? t.sky.subtitleHorizon : t.sky.subtitleEcliptic}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Sky Projection Mode Toggle */}
          <div
            role="tablist"
            aria-label="Sky visualization mode"
            className="flex items-center gap-1 p-1 rounded-md bg-[#0D1320] border border-[#1A2336]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={skyMode === 'horizon'}
              onClick={() => setSkyMode('horizon')}
              className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap cursor-pointer transition-colors ${
                skyMode === 'horizon'
                  ? 'bg-[#182238] text-[#F3E5AB]'
                  : 'text-[#94A3B8] hover:text-[#E6ECF5]'
              }`}
            >
              {t.sky.modeHorizon}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={skyMode === 'ecliptic'}
              onClick={() => setSkyMode('ecliptic')}
              className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap cursor-pointer transition-colors ${
                skyMode === 'ecliptic'
                  ? 'bg-[#182238] text-[#F3E5AB]'
                  : 'text-[#94A3B8] hover:text-[#E6ECF5]'
              }`}
            >
              {t.sky.modeEcliptic}
            </button>
          </div>

          {/* Observer City Selector */}
          <select
            aria-label={t.sky.observerLocation}
            value={observerPresetId}
            onChange={(e) => onChangeObserverPreset(e.target.value)}
            className="rounded-md border border-[#24324B] bg-[#0D1320] px-2.5 py-1.5 text-xs text-[#E2E8F0]"
          >
            {OBSERVER_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {lang === 'en' ? p.labelEn : p.labelRo}
              </option>
            ))}
          </select>

          {/* Toggle Ecliptic Path Overlay (13 Constellations + Ophiuchus) */}
          <button
            type="button"
            aria-pressed={showEclipticOverlay}
            onClick={() => setShowEclipticOverlay((prev) => !prev)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap cursor-pointer transition-colors ${
              showEclipticOverlay
                ? 'border-[#D4AF37]/70 bg-[#182238] text-[#F3E5AB]'
                : 'border-[#1E293B] bg-[#0D1320] text-[#94A3B8] hover:text-[#E6ECF5]'
            }`}
          >
            {t.sky.toggleEclipticPath}
          </button>

          {/* Focus Ophiuchus Quick Action */}
          <button
            type="button"
            onClick={() => onSelectConstellation('ophiuchus')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border whitespace-nowrap cursor-pointer transition-colors ${
              selectedConstellationId === 'ophiuchus'
                ? 'border-[#38BDF8] bg-[#102542] text-[#BAE6FD]'
                : 'border-[#38BDF8]/40 bg-[#0C1526] text-[#7DD3FC] hover:border-[#38BDF8]'
            }`}
          >
            {t.sky.focusOphiuchus}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 items-center">
        <div className="lg:col-span-7 relative">
          <canvas
            ref={canvasRef}
            data-testid="sky-observatory-canvas"
            onMouseMove={handlePointerMove}
            onMouseLeave={() => setHoveredTarget(null)}
            onClick={handleCanvasClick}
            className="w-full h-[370px] sm:h-[440px] rounded-md border border-[#1A2336] cursor-crosshair block"
          />

          {/* Floating Tooltip on Canvas Hover */}
          {hoveredTarget && (
            <div
              className="pointer-events-none absolute z-10 rounded-md border border-[#24324B] bg-[#070B14]/95 px-3 py-2 text-xs shadow-lg"
              style={{
                left: Math.min(
                  Math.max(12, hoveredTarget.x + 12),
                  Math.max(12, (canvasRef.current?.clientWidth ?? 480) - 230)
                ),
                top: Math.max(12, hoveredTarget.y - 44)
              }}
            >
              <div className="font-semibold text-[#F3E5AB]">{hoveredTarget.title}</div>
              {hoveredTarget.subtitle && (
                <div className="font-mono tabular-nums text-[11px] text-[#94A3B8]">
                  {hoveredTarget.subtitle}
                </div>
              )}
            </div>
          )}

          {/* Planet Strip directly below Canvas for 1-click planet inspection */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {snapshot.bodies.map((b) => {
                const active = selectedBodyId === b.id;
                const bName = lang === 'en' ? b.nameEn : b.nameRo;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setSelectedBodyId(b.id);
                      onSelectConstellation(b.constellationId);
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#D4AF37] bg-[#182238] text-[#F3E5AB]'
                        : 'border-[#1A2336] bg-[#0D1320] text-[#CBD5E1] hover:border-[#334155]'
                    }`}
                  >
                    <span style={{ color: b.color }} className="mr-1">
                      {b.symbol}
                    </span>
                    {bName}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-[#64748B]">{t.sky.clickHint}</span>
          </div>

          {showEclipticOverlay && (
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-4 border-t-2 border-dashed border-[#D4AF37]"
                />
                <span>{t.sky.eclipticGuideLabel}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#7DD3FC]">
                <span aria-hidden="true" className="inline-block w-4 h-[2px] bg-[#38BDF8]" />
                <span>{t.sky.ophiuchusSpanLabel}</span>
              </span>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Selected Constellation Inspector */}
          <div className="pb-4 border-b border-[#1A2336]">
            <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8] mb-1">
              <span>
                #{selectedConst.order} {t.sky.constellationOrder} · {selectedConst.nameLatin}
              </span>
              <span className="font-mono tabular-nums text-[#38BDF8]">
                {selectedConst.startLonJ2000.toFixed(1)}°–{selectedConst.endLonJ2000.toFixed(1)}°
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#F3E5AB] flex items-center gap-2">
                <ConstellationIcon id={selectedConst.id} className="w-5 h-5" />
                <span>{getConstellationName(selectedConst, lang)}</span>
                {selectedConst.isOphiuchus && (
                  <span className="font-sans text-xs font-medium text-[#38BDF8]">
                    ({t.sky.ophiuchusTag})
                  </span>
                )}
              </h3>
              <button
                type="button"
                onClick={() => setModalConstellationId(selectedConst.id)}
                className="px-2.5 py-1 text-xs font-medium rounded border border-[#24324B] bg-[#0D1320] text-[#F3E5AB] hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.sky.openModalBtn}
              </button>
            </div>
            <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
              {lang === 'en' ? selectedConst.astronomicalNotesEn : selectedConst.astronomicalNotesRo}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#94A3B8]">
              <span>
                {t.sky.sunTransit}{' '}
                {lang === 'en' ? selectedConst.sunDatesLabelEn : selectedConst.sunDatesLabelRo}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {t.sky.brightestStar} {selectedConst.brightestStar}
              </span>
            </div>
            {selectedConstSky && (
              <div className="mt-2 font-mono tabular-nums text-xs text-[#38BDF8]">
                {t.sky.altLabel}: {selectedConstSky.altitudeDeg.toFixed(1)}° · {t.sky.azLabel}:{' '}
                {selectedConstSky.azimuthDeg.toFixed(1)}° ·{' '}
                {selectedConstSky.isAboveHorizon ? t.sky.aboveSky : t.sky.belowSky}
              </div>
            )}
          </div>

          {/* Selected Planet Telemetry Card (if a body is selected) */}
          {selectedBody && (
            <div className="pb-4 border-b border-[#1A2336]">
              <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8] mb-1">
                <span>
                  <span style={{ color: selectedBody.color }} className="mr-1">
                    {selectedBody.symbol}
                  </span>
                  {lang === 'en' ? selectedBody.nameEn : selectedBody.nameRo}
                </span>
                <span className="font-mono tabular-nums text-[#F3E5AB]">
                  Alt {selectedBody.altitudeDeg.toFixed(1)}° · Az {selectedBody.azimuthDeg.toFixed(1)}°
                </span>
              </div>
              <div className="text-xs text-[#CBD5E1]">
                {getConstellationName(CONSTELLATION_MAP[selectedBody.constellationId], lang)} (
                {selectedBody.degreeInConstellation.toFixed(1)}°) · {selectedBody.lahiriSignName}
              </div>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="font-mono tabular-nums text-[11px] text-[#94A3B8]">
                  RA {selectedBody.raDeg.toFixed(1)}° · Dec {selectedBody.decDeg.toFixed(1)}°
                </span>
                {onSelectBody && (
                  <button
                    type="button"
                    onClick={() => onSelectBody(selectedBody)}
                    className="text-xs font-semibold text-[#F3E5AB] hover:text-[#D4AF37] cursor-pointer"
                  >
                    {t.home.eventDetailsBtn}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Bodies currently inside selected constellation */}
          <div className="pb-3 border-b border-[#1A2336]">
            <div className="text-xs font-medium text-[#94A3B8] mb-2">
              {t.sky.activeBodiesTitle} {getConstellationName(selectedConst, lang)}
            </div>
            {bodiesInSelected.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {bodiesInSelected.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setSelectedBodyId(b.id);
                      onSelectBody?.(b);
                    }}
                    className="px-3 py-1.5 rounded-md border border-[#24324B] bg-[#11192B] text-xs font-medium text-[#F8FAFC] hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {b.symbol} {lang === 'en' ? b.nameEn : b.nameRo} ({b.degreeInConstellation.toFixed(1)}°)
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#64748B]">{t.sky.noActiveBodies}</p>
            )}
          </div>

          {/* Accessible 13-Constellation Quick Selector */}
          <div>
            <div className="text-xs font-medium text-[#94A3B8] mb-2">{t.sky.quickSelect}</div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
              {ZODIAC_CONSTELLATIONS.map((c) => {
                const active = c.id === selectedConstellationId;
                const hasBody = snapshot.bodies.some((b) => b.constellationId === c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onSelectConstellation(c.id)}
                    className={`px-2 py-1.5 text-left text-xs rounded border transition-colors cursor-pointer truncate ${
                      active
                        ? 'border-[#D4AF37] bg-[#1A2234] text-[#F3E5AB] font-semibold'
                        : c.isOphiuchus
                        ? 'border-[#38BDF8]/40 bg-[#0E172A] text-[#7DD3FC] hover:border-[#38BDF8]'
                        : 'border-[#1A2336] bg-[#0D1320] text-[#CBD5E1] hover:border-[#334155]'
                    }`}
                  >
                    {getConstellationName(c, lang)}
                    {hasBody ? ' •' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ConstellationModal
        constellationId={modalConstellationId}
        snapshot={snapshot}
        observedDate={observedDate}
        isLiveMode={isLiveMode}
        observerLabel={observerLabel}
        lang={lang}
        onClose={() => setModalConstellationId(null)}
      />
    </div>
  );
};
