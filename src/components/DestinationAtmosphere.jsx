import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

const ATMOSPHERE_MODES = {
  'sar-pass-trek': { mode: 'snow', label: 'Himalayan Snowfall' },
  'abc-trek': { mode: 'snow', label: 'Alpine Snowfall' },
  manali: { mode: 'snow', label: 'Pine Snowfall' },
  spiti: { mode: 'snow', label: 'High-Pass Snow' },
  'chandrataal-lake': { mode: 'snow', label: 'Glacial Flurries' },
  rajasthan: { mode: 'rajasthan-petals', label: 'Rani Pink & Marigold Petals' },
  sikkim: { mode: 'mist-petals', label: 'Emerald Mist & Rhododendron' },
  'panch-kedar-darshan': { mode: 'sacred-petals', label: 'Sacred Diya Sparks & Saffron' },
  '12-jyotirlinga': { mode: 'sacred-petals', label: 'Temple Embers & Turmeric Petals' },
};

const RAJASTHAN_COLORS = ['#E11D74', '#F59E0B', '#FACC15'];
const SIKKIM_PETAL_COLORS = ['#F43F5E', '#E11D74'];
const SACRED_PETAL_COLORS = ['#F59E0B', '#FACC15', '#E11D48'];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function createParticle(mode, width, height, scatterY = false) {
  const x = Math.random() * width;
  const y = scatterY ? Math.random() * height : -30;

  if (mode === 'snow') {
    const tierRoll = Math.random();
    const depth = tierRoll < 0.5 ? 0 : tierRoll < 0.82 ? 1 : 2;
    const radius =
      depth === 0
        ? randomBetween(1.4, 2.5)
        : depth === 1
          ? randomBetween(2.8, 4.5)
          : randomBetween(5.2, 8.6);
    // Crisp Silk Ivory #FFFBF2 (255, 251, 242) with subtle #14B8A6 glow
    const rgb = Math.random() < 0.82 ? '255, 251, 242' : '20, 184, 166';
    return {
      kind: 'snow',
      depth,
      rgb,
      x,
      y: scatterY ? Math.random() * height : randomBetween(-40, -10),
      vx: randomBetween(-0.28, 0.28),
      vy:
        depth === 0
          ? randomBetween(0.5, 0.95)
          : depth === 1
            ? randomBetween(1.0, 1.6)
            : randomBetween(1.45, 2.35),
      radius,
      alpha: randomBetween(0.78, 0.98),
      phase: Math.random() * Math.PI * 2,
      swayAmp: depth === 2 ? randomBetween(0.6, 1.05) : randomBetween(0.25, 0.6),
      swayFreq: randomBetween(0.012, 0.028),
      pushVx: 0,
      pushVy: 0,
    };
  }

  if (mode === 'rajasthan-petals') {
    const isSpark = Math.random() < 0.36;
    if (isSpark) {
      return {
        kind: 'sparkle',
        rgb: Math.random() < 0.5 ? '250, 204, 21' : '225, 29, 116',
        glow: 'rgba(245, 158, 11, 0.8)',
        x,
        y: scatterY ? Math.random() * height : Math.random() * height,
        vx: randomBetween(-0.2, 0.2),
        vy: randomBetween(-0.28, 0.14),
        radius: randomBetween(1.8, 3.6),
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: randomBetween(0.03, 0.07),
      };
    }
    return {
      kind: 'petal',
      x,
      y,
      vx: randomBetween(-0.4, 0.55),
      vy: randomBetween(0.85, 1.7),
      size: randomBetween(6.5, 11.5),
      color: RAJASTHAN_COLORS[Math.floor(Math.random() * RAJASTHAN_COLORS.length)],
      glow: 'rgba(225, 29, 116, 0.7)',
      alpha: randomBetween(0.82, 0.98),
      rot: Math.random() * Math.PI * 2,
      rotSpeed: randomBetween(-0.03, 0.03),
      flipPhase: Math.random() * Math.PI * 2,
      flipSpeed: randomBetween(0.03, 0.065),
      phase: Math.random() * Math.PI * 2,
    };
  }

  if (mode === 'mist-petals') {
    const isMist = Math.random() < 0.28;
    if (isMist) {
      return {
        kind: 'mist',
        x: scatterY ? Math.random() * width : -260,
        y: randomBetween(height * 0.08, height * 0.92),
        vx: randomBetween(0.28, 0.7),
        vy: randomBetween(-0.06, 0.06),
        radius: randomBetween(160, 300),
        alpha: randomBetween(0.07, 0.13),
      };
    }
    return {
      kind: 'petal',
      x,
      y,
      vx: randomBetween(-0.35, 0.52),
      vy: randomBetween(0.75, 1.5),
      size: randomBetween(7, 12),
      color: SIKKIM_PETAL_COLORS[Math.floor(Math.random() * SIKKIM_PETAL_COLORS.length)],
      glow: 'rgba(244, 63, 94, 0.72)',
      alpha: 0.9,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: randomBetween(-0.025, 0.025),
      flipPhase: Math.random() * Math.PI * 2,
      flipSpeed: randomBetween(0.025, 0.055),
      phase: Math.random() * Math.PI * 2,
    };
  }

  // sacred-petals: Glowing #F59E0B & #FACC15 sacred diya sparks + saffron/turmeric petals
  const isEmber = Math.random() < 0.65;
  if (isEmber) {
    return {
      kind: 'ember',
      x,
      y: scatterY ? Math.random() * height : height + randomBetween(10, 40),
      vx: randomBetween(-0.28, 0.28),
      vy: randomBetween(-1.45, -0.6),
      radius: randomBetween(2.2, 4.4),
      phase: Math.random() * Math.PI * 2,
      flickerSpeed: randomBetween(0.04, 0.09),
    };
  }

  return {
    kind: 'petal',
    x,
    y,
    vx: randomBetween(-0.3, 0.35),
    vy: randomBetween(0.7, 1.35),
    size: randomBetween(6, 10.5),
    color: SACRED_PETAL_COLORS[Math.floor(Math.random() * SACRED_PETAL_COLORS.length)],
    glow: 'rgba(245, 158, 11, 0.78)',
    alpha: randomBetween(0.84, 0.96),
    rot: Math.random() * Math.PI * 2,
    rotSpeed: randomBetween(-0.022, 0.022),
    flipPhase: Math.random() * Math.PI * 2,
    flipSpeed: randomBetween(0.025, 0.05),
    phase: Math.random() * Math.PI * 2,
  };
}

function drawPetal(ctx, p) {
  const scaleY = 0.38 + 0.62 * Math.abs(Math.cos(p.flipPhase));
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(1, scaleY);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = p.color;
  ctx.shadowColor = p.glow || 'rgba(245, 158, 11, 0.75)';
  ctx.shadowBlur = 10;

  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.bezierCurveTo(
    p.size * 0.85,
    -p.size * 0.45,
    p.size * 0.65,
    p.size * 0.8,
    0,
    p.size * 0.95
  );
  ctx.bezierCurveTo(
    -p.size * 0.65,
    p.size * 0.8,
    -p.size * 0.85,
    -p.size * 0.45,
    0,
    -p.size
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function DestinationAtmosphere({ tripId }) {
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });

  const config = ATMOSPHERE_MODES[tripId];

  useEffect(() => {
    if (!config || !effectsEnabled) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const baseCount =
      config.mode === 'snow'
        ? 100
        : config.mode === 'mist-petals'
          ? 64
          : config.mode === 'sacred-petals'
            ? 84
            : 78;
    const count = prefersReducedMotion ? Math.round(baseCount * 0.35) : baseCount;

    const particles = Array.from({ length: count }, () =>
      createParticle(config.mode, width, height, true)
    );

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let tick = 0;

    const animate = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const speedFactor = prefersReducedMotion ? 0.35 : 1;
      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (p.kind === 'snow') {
          p.phase += p.swayFreq * speedFactor;

          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            const repelRadius = 135;
            if (distSq < repelRadius * repelRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = ((repelRadius - dist) / repelRadius) * 0.9;
              p.pushVx += (dx / dist) * force;
              p.pushVy += (dy / dist) * force;
            }
          }

          p.pushVx *= 0.92;
          p.pushVy *= 0.92;

          p.x += (p.vx + Math.sin(p.phase) * p.swayAmp + p.pushVx) * speedFactor;
          p.y += (p.vy + p.pushVy) * speedFactor;

          ctx.save();
          ctx.shadowColor = 'rgba(20, 184, 166, 0.82)';
          ctx.shadowBlur = 9;

          if (p.depth === 2) {
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            grad.addColorStop(0, `rgba(${p.rgb}, ${p.alpha})`);
            grad.addColorStop(0.55, `rgba(${p.rgb}, ${p.alpha * 0.6})`);
            grad.addColorStop(1, `rgba(${p.rgb}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          if (p.y > height + 24) {
            p.y = -20;
            p.x = Math.random() * width;
            p.pushVx = 0;
            p.pushVy = 0;
          }
          if (p.x > width + 30) p.x = -25;
          if (p.x < -30) p.x = width + 25;
        } else if (p.kind === 'petal') {
          p.phase += 0.025 * speedFactor;
          p.rot += p.rotSpeed * speedFactor;
          p.flipPhase += p.flipSpeed * speedFactor;
          p.x += (p.vx + Math.sin(p.phase) * 0.65) * speedFactor;
          p.y += p.vy * speedFactor;

          drawPetal(ctx, p);

          if (p.y > height + 26) {
            p.y = -24;
            p.x = Math.random() * width;
          }
          if (p.x > width + 30) p.x = -25;
          if (p.x < -30) p.x = width + 25;
        } else if (p.kind === 'sparkle') {
          p.phase += p.twinkleSpeed * speedFactor;
          p.x += p.vx * speedFactor;
          p.y += (p.vy + Math.sin(tick * 0.02 + p.phase) * 0.15) * speedFactor;

          const alpha = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(p.phase));
          ctx.save();
          ctx.shadowColor = p.glow || 'rgba(245, 158, 11, 0.8)';
          ctx.shadowBlur = 10;
          ctx.fillStyle = `rgba(${p.rgb}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (p.y < -20) p.y = height + 16;
          if (p.y > height + 20) p.y = -16;
          if (p.x < -20) p.x = width + 16;
          if (p.x > width + 20) p.x = -16;
        } else if (p.kind === 'mist') {
          p.x += p.vx * speedFactor;
          p.y += p.vy * speedFactor;

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(16, 185, 129, ${p.alpha})`);
          grad.addColorStop(0.55, `rgba(20, 184, 166, ${p.alpha * 0.55})`);
          grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();

          if (p.x - p.radius > width + 60) {
            p.x = -p.radius - 40;
            p.y = randomBetween(height * 0.1, height * 0.9);
          }
        } else if (p.kind === 'ember') {
          p.phase += p.flickerSpeed * speedFactor;
          p.x += (p.vx + Math.sin(p.phase * 0.6) * 0.35) * speedFactor;
          p.y += p.vy * speedFactor;

          const flicker = 0.65 + 0.35 * (0.5 + 0.5 * Math.sin(p.phase));
          ctx.save();
          ctx.shadowColor = 'rgba(245, 158, 11, 0.85)';
          ctx.shadowBlur = 11;
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.5);
          grad.addColorStop(0, `rgba(250, 204, 21, ${0.98 * flicker})`);
          grad.addColorStop(0.45, `rgba(245, 158, 11, ${0.85 * flicker})`);
          grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (p.y < -30) {
            p.y = height + 24;
            p.x = Math.random() * width;
          }
          if (p.x < -25) p.x = width + 20;
          if (p.x > width + 25) p.x = -20;
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [config, effectsEnabled]);

  if (!config) return null;

  return (
    <>
      {effectsEnabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 z-[2] pointer-events-none h-full w-full"
        />
      )}

      {/* Floating Toggle Pill at Bottom-Left (avoids overlapping top sub-nav & right booking bar/character) */}
      <div className="pointer-events-none fixed bottom-24 left-4 z-40">
        <button
          type="button"
          onClick={() => setEffectsEnabled((prev) => !prev)}
          aria-pressed={effectsEnabled}
          title={config.label}
          className={`pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-extrabold shadow-xl backdrop-blur-md transition-all hover:scale-105 active:scale-95 ${
            effectsEnabled
              ? 'border-white/25 bg-black/35 text-[#FFFBF2] shadow-black/30'
              : 'border-white/15 bg-black/25 text-[#D8D0E8]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" aria-hidden="true" />
          <span>✨ Vibe Effects: {effectsEnabled ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    </>
  );
}
