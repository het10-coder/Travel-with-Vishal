import React, { useEffect, useRef } from 'react';

interface HighwayCanvasProps {
  className?: string;
  /** Compact mode widens road slightly for short mobile banner viewports */
  compact?: boolean;
  /** External scroll velocity boost ref (0..1) controlled by parent section */
  speedBoostRef?: React.MutableRefObject<number>;
}

type LaneVehicle = {
  /** -2, -1 = incoming toward camera; 1, 2 = outgoing toward horizon */
  lane: -2 | -1 | 1 | 2;
  /** Normalized depth z: 0.06 (horizon) -> 1.35 (foreground past camera) */
  z: number;
  speed: number;
  kind: 'sedan' | 'mpv' | 'van';
  hueVariant: number;
  swayPhase: number;
};

const INITIAL_TRAFFIC: LaneVehicle[] = [
  { lane: -2, z: 0.14, speed: 0.19, kind: 'sedan', hueVariant: 0, swayPhase: 0.4 },
  { lane: -1, z: 0.48, speed: 0.24, kind: 'mpv', hueVariant: 1, swayPhase: 1.9 },
  { lane: -2, z: 0.88, speed: 0.21, kind: 'van', hueVariant: 2, swayPhase: 3.1 },
  { lane: 1, z: 0.18, speed: 0.21, kind: 'mpv', hueVariant: 1, swayPhase: 0.9 },
  { lane: 2, z: 0.54, speed: 0.17, kind: 'sedan', hueVariant: 0, swayPhase: 2.3 },
  { lane: 1, z: 0.92, speed: 0.23, kind: 'sedan', hueVariant: 2, swayPhase: 4.0 },
  { lane: 2, z: 1.18, speed: 0.18, kind: 'van', hueVariant: 0, swayPhase: 5.2 },
];

/**
 * High-DPI HTML5 Canvas 3D Perspective Highway Renderer.
 * Projects lanes, asphalt texture bands, median reflectors, streetlamps,
 * volumetric headlights, ruby taillights, and wet-tarmac reflections using real 1/z math.
 */
export const HighwayCanvas: React.FC<HighwayCanvasProps> = ({
  className = '',
  compact = false,
  speedBoostRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let isRunning = false;
    let inView = true;
    let isPageVisible = !document.hidden;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let roadOffset = 0;
    let lastTime = performance.now();
    const vehicles: LaneVehicle[] = INITIAL_TRAFFIC.map((v) => ({ ...v }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        width = 0;
        height = 0;
        return;
      }
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let drawFrameFn: FrameRequestCallback | null = null;
    const canRun = () => Boolean(drawFrameFn) && isPageVisible && inView && width > 0 && height > 0;

    const ensureLoop = () => {
      if (!isRunning && canRun() && drawFrameFn) {
        isRunning = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(drawFrameFn);
      }
    };

    const stopLoop = () => {
      if (isRunning) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        isRunning = false;
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (canRun()) ensureLoop();
      else stopLoop();
    });

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (canRun()) ensureLoop();
        else stopLoop();
      },
      { rootMargin: '120px 0px' }
    );

    const onVisibility = () => {
      isPageVisible = !document.hidden;
      if (canRun()) ensureLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    // Project normalized depth z in (0.04..1.4) using perspective curve
    const project = (zNorm: number) => {
      const horizonY = compact ? height * 0.25 : height * 0.22;
      const roadHeight = height - horizonY;
      // Exponential perspective makes horizon lines dense & foreground rush naturally
      const p = Math.pow(Math.max(0.001, zNorm), 1.85);
      const y = horizonY + roadHeight * p;
      const maxRoadW = compact
        ? Math.min(width * 0.96, 560)
        : Math.min(width * 0.56, 700);
      const minRoadW = compact ? Math.max(width * 0.08, 30) : Math.max(width * 0.045, 42);
      const roadW = minRoadW + (maxRoadW - minRoadW) * p;
      const scale = 0.08 + 1.05 * p;
      return { y, roadW, scale, p, horizonY };
    };

    const drawVehicle = (
      v: LaneVehicle,
      cx: number,
      timeSec: number
    ) => {
      const { y, roadW, scale, p } = project(v.z);
      if (p > 1.28 || p < 0.008) return;

      const laneCenters: Record<number, number> = {
        [-2]: -0.355,
        [-1]: -0.145,
        [1]: 0.145,
        [2]: 0.355,
      };
      const sway = Math.sin(timeSec * 0.9 + v.swayPhase) * 0.008;
      const x = cx + (laneCenters[v.lane] + sway) * roadW;

      const isIncoming = v.lane < 0;
      const alpha = Math.min(1, Math.max(0, (v.z - 0.03) * 4.5)) * (v.z > 1.15 ? Math.max(0, (1.35 - v.z) / 0.2) : 1);
      if (alpha <= 0.02) return;

      // Realistic automotive proportions per vehicle type
      const baseW = v.kind === 'van' ? 70 : v.kind === 'mpv' ? 62 : 56;
      const baseH = v.kind === 'van' ? 62 : v.kind === 'mpv' ? 43 : 32;
      const vw = baseW * scale;
      const vh = baseH * scale;
      const wheelW = vw * 0.17;
      const wheelH = vh * 0.22;

      ctx.save();
      ctx.globalAlpha = alpha;

      // 1. Volumetric headlight cones (incoming) OR ruby tarmac reflection (outgoing)
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      if (isIncoming) {
        const beamLen = vh * 3.1 + 42 * p;
        const spread = vw * 0.78;
        const leftBeam = ctx.createLinearGradient(x, y - vh * 0.1, x, y + beamLen);
        leftBeam.addColorStop(0, 'rgba(255, 244, 212, 0.56)');
        leftBeam.addColorStop(0.35, 'rgba(240, 214, 152, 0.19)');
        leftBeam.addColorStop(1, 'rgba(240, 214, 152, 0)');
        ctx.fillStyle = leftBeam;
        ctx.beginPath();
        ctx.moveTo(x - vw * 0.42, y - vh * 0.08);
        ctx.lineTo(x + vw * 0.42, y - vh * 0.08);
        ctx.lineTo(x + vw * 0.42 + spread, y + beamLen);
        ctx.lineTo(x - vw * 0.42 - spread, y + beamLen);
        ctx.closePath();
        ctx.fill();
      } else {
        const trailLen = vh * 2.2 + 26 * p;
        const tailRef = ctx.createLinearGradient(x, y, x, y + trailLen);
        tailRef.addColorStop(0, 'rgba(235, 64, 48, 0.44)');
        tailRef.addColorStop(0.45, 'rgba(217, 93, 57, 0.16)');
        tailRef.addColorStop(1, 'rgba(217, 93, 57, 0)');
        ctx.fillStyle = tailRef;
        ctx.beginPath();
        ctx.moveTo(x - vw * 0.45, y);
        ctx.lineTo(x + vw * 0.45, y);
        ctx.lineTo(x + vw * 0.78, y + trailLen);
        ctx.lineTo(x - vw * 0.78, y + trailLen);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 2. Ground contact shadow directly underneath tires
      const shadow = ctx.createRadialGradient(x, y + 1, vw * 0.1, x, y + 1, vw * 0.74);
      shadow.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
      shadow.addColorStop(0.65, 'rgba(0, 0, 0, 0.4)');
      shadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.ellipse(x, y + vh * 0.02, vw * 0.68, Math.max(2, vh * 0.18), 0, 0, Math.PI * 2);
      ctx.fill();

      // 3. Left & Right Tires
      ctx.fillStyle = '#070d0b';
      ctx.beginPath();
      ctx.roundRect(x - vw * 0.46, y - wheelH * 0.92, wheelW, wheelH, Math.max(1, 3 * scale));
      ctx.roundRect(x + vw * 0.46 - wheelW, y - wheelH * 0.92, wheelW, wheelH, Math.max(1, 3 * scale));
      ctx.fill();

      // 4. Sculpted Metallic Body Silhouette
      const bodyColors = [
        ['#1d312b', '#0d1a16', '#2c463d'],
        ['#2a3532', '#101816', '#3d4c48'],
        ['#262420', '#0e110f', '#423b30'],
      ];
      const [bodyMid, bodyDark, rimHi] = bodyColors[v.hueVariant % bodyColors.length];
      const bodyGrad = ctx.createLinearGradient(x - vw * 0.5, y - vh, x + vw * 0.5, y);
      bodyGrad.addColorStop(0, bodyDark);
      bodyGrad.addColorStop(0.32, bodyMid);
      bodyGrad.addColorStop(0.5, rimHi);
      bodyGrad.addColorStop(0.72, bodyMid);
      bodyGrad.addColorStop(1, bodyDark);

      const lowerH = vh * (v.kind === 'van' ? 0.62 : v.kind === 'mpv' ? 0.54 : 0.52);
      const upperTopY = y - vh;
      const bodyBottomY = y - wheelH * 0.25;
      const roofW = v.kind === 'van' ? vw * 0.78 : v.kind === 'mpv' ? vw * 0.72 : vw * 0.66;

      // Side mirrors
      if (vw > 16) {
        ctx.fillStyle = '#142420';
        ctx.beginPath();
        ctx.ellipse(x - vw * 0.51, y - lowerH * 0.92, vw * 0.06, vh * 0.07, -0.15, 0, Math.PI * 2);
        ctx.ellipse(x + vw * 0.51, y - lowerH * 0.92, vw * 0.06, vh * 0.07, 0.15, 0, Math.PI * 2);
        ctx.fill();
      }

      // Main chassis + cabin polygon
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(x - vw * 0.49, bodyBottomY);
      ctx.lineTo(x - vw * 0.48, y - lowerH * 0.85);
      ctx.quadraticCurveTo(x - vw * 0.44, y - lowerH * 1.1, x - roofW * 0.5, upperTopY + vh * 0.08);
      ctx.quadraticCurveTo(x, upperTopY - vh * 0.04, x + roofW * 0.5, upperTopY + vh * 0.08);
      ctx.quadraticCurveTo(x + vw * 0.44, y - lowerH * 1.1, x + vw * 0.48, y - lowerH * 0.85);
      ctx.lineTo(x + vw * 0.49, bodyBottomY);
      ctx.closePath();
      ctx.fill();

      // Subtle champagne twilight specular edge on roof
      ctx.strokeStyle = 'rgba(226, 200, 150, 0.38)';
      ctx.lineWidth = Math.max(0.6, 1.2 * scale);
      ctx.beginPath();
      ctx.moveTo(x - roofW * 0.44, upperTopY + vh * 0.06);
      ctx.quadraticCurveTo(x, upperTopY - vh * 0.02, x + roofW * 0.44, upperTopY + vh * 0.06);
      ctx.stroke();

      // 5. Windshield / Rear Glass catching dusk sky reflection
      const glassGrad = ctx.createLinearGradient(x, upperTopY + vh * 0.1, x, y - lowerH);
      glassGrad.addColorStop(0, 'rgba(130, 170, 158, 0.36)');
      glassGrad.addColorStop(0.55, 'rgba(18, 36, 32, 0.88)');
      glassGrad.addColorStop(1, 'rgba(8, 16, 14, 0.96)');
      ctx.fillStyle = glassGrad;
      const gTopW = roofW * 0.84;
      const gBotW = vw * (v.kind === 'van' ? 0.82 : 0.78);
      const gTopY = upperTopY + vh * 0.12;
      const gBotY = y - lowerH * (v.kind === 'van' ? 0.88 : 0.96);
      ctx.beginPath();
      ctx.moveTo(x - gTopW * 0.5, gTopY);
      ctx.lineTo(x + gTopW * 0.5, gTopY);
      ctx.lineTo(x + gBotW * 0.5, gBotY);
      ctx.lineTo(x - gBotW * 0.5, gBotY);
      ctx.closePath();
      ctx.fill();

      // 6. Front Grille / Rear Trim + Lighting Units
      const lampY = y - lowerH * 0.54;
      const lampW = vw * 0.17;
      const lampH = Math.max(1.8, vh * 0.11);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      if (isIncoming) {
        // Dark chrome grille
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#091210';
        ctx.fillRect(x - vw * 0.21, lampY - lampH * 0.15, vw * 0.42, lampH * 1.15);
        ctx.strokeStyle = 'rgba(226, 200, 150, 0.38)';
        ctx.lineWidth = Math.max(0.5, 0.9 * scale);
        ctx.strokeRect(x - vw * 0.21, lampY - lampH * 0.15, vw * 0.42, lampH * 1.15);

        // Twin Xenon Headlights + Bloom
        ctx.globalCompositeOperation = 'screen';
        [-vw * 0.34, vw * 0.34].forEach((ox) => {
          const glow = ctx.createRadialGradient(x + ox, lampY + lampH * 0.4, 0, x + ox, lampY + lampH * 0.4, vw * 0.24);
          glow.addColorStop(0, 'rgba(255, 253, 240, 1)');
          glow.addColorStop(0.28, 'rgba(255, 232, 178, 0.72)');
          glow.addColorStop(1, 'rgba(255, 210, 130, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x + ox, lampY + lampH * 0.4, vw * 0.24, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fffdf2';
          ctx.beginPath();
          ctx.roundRect(x + ox - lampW * 0.5, lampY, lampW, lampH, lampH * 0.4);
          ctx.fill();
        });
      } else {
        // Outgoing LED lightbar + twin ruby taillights
        ctx.strokeStyle = 'rgba(255, 68, 48, 0.58)';
        ctx.lineWidth = Math.max(1, 2 * scale);
        ctx.beginPath();
        ctx.moveTo(x - vw * 0.36, lampY + lampH * 0.45);
        ctx.lineTo(x + vw * 0.36, lampY + lampH * 0.45);
        ctx.stroke();

        [-vw * 0.34, vw * 0.34].forEach((ox) => {
          const glow = ctx.createRadialGradient(x + ox, lampY + lampH * 0.4, 0, x + ox, lampY + lampH * 0.4, vw * 0.22);
          glow.addColorStop(0, 'rgba(255, 95, 70, 0.98)');
          glow.addColorStop(0.35, 'rgba(217, 56, 41, 0.65)');
          glow.addColorStop(1, 'rgba(217, 56, 41, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x + ox, lampY + lampH * 0.4, vw * 0.22, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#ff6b52';
          ctx.beginPath();
          ctx.roundRect(x + ox - lampW * 0.5, lampY, lampW, lampH, lampH * 0.4);
          ctx.fill();
        });
      }

      // Upper marker lamps on tall 17-seater vans
      if (v.kind === 'van' && vw > 18) {
        ctx.fillStyle = isIncoming ? 'rgba(255,235,180,0.85)' : 'rgba(255,95,70,0.8)';
        ctx.beginPath();
        ctx.arc(x - roofW * 0.34, upperTopY + vh * 0.08, Math.max(1, 1.8 * scale), 0, Math.PI * 2);
        ctx.arc(x + roofW * 0.34, upperTopY + vh * 0.08, Math.max(1, 1.8 * scale), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.restore();
    };

    const drawFrame = (now: number) => {
      if (!canRun()) {
        isRunning = false;
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const boost = speedBoostRef ? speedBoostRef.current : 0;
      const moveScale = prefersReduced ? 0 : 1 + boost * 1.65;
      roadOffset = (roadOffset + dt * 0.92 * moveScale) % 1;
      const timeSec = now * 0.001;

      const cx = width * 0.5;
      const { horizonY } = project(0);
      const topInfo = project(0.001);
      const botInfo = project(1.0);

      // 1. Deep Botanical Forest Twilight Sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY + 40);
      skyGrad.addColorStop(0, '#04100d');
      skyGrad.addColorStop(0.65, '#0a221b');
      skyGrad.addColorStop(1, '#15342a');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Golden-amber vanishing-point dusk glow
      const glowR = Math.max(width * 0.34, 240);
      const hGlow = ctx.createRadialGradient(cx, horizonY, 2, cx, horizonY, glowR);
      hGlow.addColorStop(0, 'rgba(235, 198, 128, 0.42)');
      hGlow.addColorStop(0.22, 'rgba(194, 155, 87, 0.16)');
      hGlow.addColorStop(0.62, 'rgba(20, 56, 46, 0.12)');
      hGlow.addColorStop(1, 'rgba(5, 18, 15, 0)');
      ctx.fillStyle = hGlow;
      ctx.fillRect(0, 0, width, height);

      // Distant misty forest hills framing the vanishing point
      ctx.fillStyle = '#071914';
      ctx.beginPath();
      ctx.moveTo(0, horizonY + 2);
      ctx.quadraticCurveTo(width * 0.14, horizonY - 26, width * 0.32, horizonY - 6);
      ctx.quadraticCurveTo(width * 0.44, horizonY + 4, cx, horizonY + 1);
      ctx.quadraticCurveTo(width * 0.58, horizonY + 4, width * 0.72, horizonY - 8);
      ctx.quadraticCurveTo(width * 0.88, horizonY - 24, width, horizonY + 2);
      ctx.lineTo(width, horizonY + 12);
      ctx.lineTo(0, horizonY + 12);
      ctx.closePath();
      ctx.fill();

      // 2. Dark Forest Ground Verges below horizon
      const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      groundGrad.addColorStop(0, '#071813');
      groundGrad.addColorStop(0.45, '#061410');
      groundGrad.addColorStop(1, '#040d0a');
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      // 3. Perspective Asphalt Road Surface
      const asphaltGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      asphaltGrad.addColorStop(0, '#1c2b26');
      asphaltGrad.addColorStop(0.28, '#131d1a');
      asphaltGrad.addColorStop(1, '#0b110f');
      ctx.fillStyle = asphaltGrad;
      ctx.beginPath();
      ctx.moveTo(cx - topInfo.roadW * 0.5, horizonY);
      ctx.lineTo(cx + topInfo.roadW * 0.5, horizonY);
      ctx.lineTo(cx + botInfo.roadW * 0.5, height);
      ctx.lineTo(cx - botInfo.roadW * 0.5, height);
      ctx.closePath();
      ctx.fill();

      // Wet-tarmac golden horizon reflection running down center of asphalt
      const roadSheen = ctx.createLinearGradient(0, horizonY, 0, height);
      roadSheen.addColorStop(0, 'rgba(226, 200, 150, 0.24)');
      roadSheen.addColorStop(0.32, 'rgba(194, 155, 87, 0.08)');
      roadSheen.addColorStop(1, 'rgba(194, 155, 87, 0)');
      ctx.fillStyle = roadSheen;
      ctx.beginPath();
      ctx.moveTo(cx - topInfo.roadW * 0.34, horizonY);
      ctx.lineTo(cx + topInfo.roadW * 0.34, horizonY);
      ctx.lineTo(cx + botInfo.roadW * 0.24, height);
      ctx.lineTo(cx - botInfo.roadW * 0.24, height);
      ctx.closePath();
      ctx.fill();

      // 4. Rushing asphalt depth texture bands (gives crisp motion perception)
      const bandCount = 14;
      for (let i = 0; i < bandCount; i++) {
        const z0 = (i + roadOffset) / bandCount;
        const z1 = (i + roadOffset + 0.45) / bandCount;
        if (z0 <= 0.01 || z0 > 1.02) continue;
        const a = project(z0);
        const b = project(Math.min(1.04, z1));
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 253, 249, 0.018)' : 'rgba(0, 0, 0, 0.06)';
        ctx.beginPath();
        ctx.moveTo(cx - a.roadW * 0.5, a.y);
        ctx.lineTo(cx + a.roadW * 0.5, a.y);
        ctx.lineTo(cx + b.roadW * 0.5, b.y);
        ctx.lineTo(cx - b.roadW * 0.5, b.y);
        ctx.closePath();
        ctx.fill();
      }

      // 5. Outer Edge Guardrail Lines
      ctx.strokeStyle = 'rgba(226, 200, 150, 0.42)';
      ctx.lineWidth = compact ? 1.5 : 2;
      [-0.5, 0.5].forEach((side) => {
        ctx.beginPath();
        ctx.moveTo(cx + side * topInfo.roadW, horizonY);
        ctx.lineTo(cx + side * botInfo.roadW, height);
        ctx.stroke();
      });

      // 6. Rushing Dashed Lane Dividers & Center Median Reflectors
      const dashCount = 11;
      for (let i = 0; i < dashCount; i++) {
        const zStart = (i + roadOffset) / dashCount;
        const zEnd = zStart + 0.44 / dashCount;
        if (zStart > 1.02) continue;
        const s = project(Math.max(0.01, zStart));
        const e = project(Math.min(1.06, zEnd));
        const fade = Math.min(1, zStart * 3.2);

        // Two dashed white/champagne lane dividers (left & right carriageway)
        ctx.strokeStyle = `rgba(244, 241, 234, ${0.58 * fade})`;
        ctx.lineWidth = Math.max(0.8, 3.2 * s.p);
        [-0.255, 0.255].forEach((laneX) => {
          ctx.beginPath();
          ctx.moveTo(cx + laneX * s.roadW, s.y);
          ctx.lineTo(cx + laneX * e.roadW, e.y);
          ctx.stroke();
        });

        // Glowing center median stud reflector
        ctx.fillStyle = `rgba(226, 200, 150, ${0.88 * fade})`;
        ctx.beginPath();
        ctx.ellipse(cx, s.y, Math.max(1, 2.8 * s.p), Math.max(0.6, 1.3 * s.p), 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Solid thin center median line
      ctx.strokeStyle = 'rgba(194, 155, 87, 0.35)';
      ctx.lineWidth = compact ? 1.2 : 1.8;
      ctx.beginPath();
      ctx.moveTo(cx, horizonY);
      ctx.lineTo(cx, height);
      ctx.stroke();

      // 7. Receding Highway Street Lamps & Warm Asphalt Light Pools
      const lampCount = compact ? 5 : 6;
      const lampOffset = (roadOffset * 0.5 + (timeSec * 0.38 * moveScale) % 1) % 1;
      for (let i = 0; i < lampCount; i++) {
        const z = (i + lampOffset) / lampCount;
        if (z < 0.08 || z > 1.06) continue;
        const lp = project(z);
        const fade = Math.min(1, (z - 0.05) * 3.5);
        const poleH = (compact ? 64 : 112) * lp.scale;
        const poleW = Math.max(1, 2.4 * lp.scale);

        [-1, 1].forEach((side) => {
          const baseX = cx + side * lp.roadW * 0.54;
          const armEndX = cx + side * lp.roadW * 0.44;
          const topY = lp.y - poleH;

          // Subtle ground light pool
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const poolR = Math.max(12, 76 * lp.scale);
          const pool = ctx.createRadialGradient(armEndX, lp.y, 1, armEndX, lp.y, poolR);
          pool.addColorStop(0, `rgba(226, 200, 150, ${0.15 * fade})`);
          pool.addColorStop(1, 'rgba(226, 200, 150, 0)');
          ctx.fillStyle = pool;
          ctx.beginPath();
          ctx.ellipse(armEndX, lp.y, poolR, poolR * 0.25, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Pole shaft & curved arm
          ctx.strokeStyle = `rgba(28, 52, 44, ${0.82 * fade})`;
          ctx.lineWidth = poleW;
          ctx.beginPath();
          ctx.moveTo(baseX, lp.y);
          ctx.lineTo(baseX, topY);
          ctx.lineTo(armEndX, topY);
          ctx.stroke();

          // Glowing warm luminaire bulb
          const bulbR = Math.max(2, 16 * lp.scale);
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const bGlow = ctx.createRadialGradient(armEndX, topY + 2, 0.5, armEndX, topY + 2, bulbR);
          bGlow.addColorStop(0, `rgba(255, 240, 198, ${0.9 * fade})`);
          bGlow.addColorStop(0.3, `rgba(226, 200, 150, ${0.35 * fade})`);
          bGlow.addColorStop(1, 'rgba(226, 200, 150, 0)');
          ctx.fillStyle = bGlow;
          ctx.beginPath();
          ctx.arc(armEndX, topY + 2, bulbR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      // 8. Update & Depth-Sort Moving Multi-Lane Traffic (back → front)
      vehicles.forEach((v) => {
        if (!prefersReduced) {
          if (v.lane < 0) {
            v.z += v.speed * dt * moveScale;
            if (v.z > 1.34) v.z = 0.05;
          } else {
            v.z -= v.speed * 0.78 * dt * moveScale;
            if (v.z < 0.05) v.z = 1.32;
          }
        }
      });

      const sorted = [...vehicles].sort((a, b) => a.z - b.z);
      sorted.forEach((v) => drawVehicle(v, cx, timeSec));

      // 9. Atmospheric Depth Haze + Lateral Forest Vignette
      const horizonFog = ctx.createLinearGradient(0, horizonY - 12, 0, horizonY + 46);
      horizonFog.addColorStop(0, 'rgba(18, 46, 38, 0.6)');
      horizonFog.addColorStop(0.45, 'rgba(22, 52, 42, 0.25)');
      horizonFog.addColorStop(1, 'rgba(22, 52, 42, 0)');
      ctx.fillStyle = horizonFog;
      ctx.fillRect(0, horizonY - 12, width, 58);

      // Subtle motion speed streaks during scroll acceleration
      if (boost > 0.08) {
        ctx.save();
        ctx.strokeStyle = `rgba(226, 200, 150, ${0.22 * boost})`;
        ctx.lineWidth = 1.4;
        for (let i = 0; i < 6; i++) {
          const sx = cx + (i - 2.5) * width * 0.09;
          const sy = horizonY + ((i * 83 + timeSec * 290) % (height - horizonY));
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (sx - cx) * 0.14, sy + 42 + boost * 40);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Soft forest-green side vignette blending canvas into flanking semicircular stage
      const sideVig = ctx.createLinearGradient(0, 0, width, 0);
      sideVig.addColorStop(0, 'rgba(5, 18, 15, 0.92)');
      sideVig.addColorStop(0.18, 'rgba(5, 18, 15, 0.2)');
      sideVig.addColorStop(0.5, 'rgba(5, 18, 15, 0)');
      sideVig.addColorStop(0.82, 'rgba(5, 18, 15, 0.2)');
      sideVig.addColorStop(1, 'rgba(5, 18, 15, 0.92)');
      ctx.fillStyle = sideVig;
      ctx.fillRect(0, 0, width, height);

      if (canRun() && drawFrameFn) {
        rafId = requestAnimationFrame(drawFrameFn);
      } else {
        isRunning = false;
        rafId = 0;
      }
    };

    drawFrameFn = drawFrame;
    resize();
    ro.observe(canvas);
    io.observe(canvas);
    ensureLoop();

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [compact, speedBoostRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
};
