import React, { useEffect, useRef, useState } from 'react';
import { STEP, counts, bits } from './landDots.js';
import { useI18n } from '../../i18n/index.jsx';
import './Globe.css';

const DEG = Math.PI / 180;
const HOME = { lat: -12.97, lon: -38.5 }; // Salvador, BA

// Fuso horário do visitante -> ponto aproximado no mapa (só para desenhar a linha até ele)
const TZ = {
  'America/Sao_Paulo': [-23.55, -46.63, 'São Paulo'], 'America/Recife': [-8.05, -34.9, 'Recife'],
  'America/Fortaleza': [-3.73, -38.52, 'Fortaleza'], 'America/Belem': [-1.46, -48.5, 'Belém'],
  'America/Manaus': [-3.12, -60.02, 'Manaus'], 'America/Cuiaba': [-15.6, -56.1, 'Cuiabá'],
  'America/Campo_Grande': [-20.44, -54.65, 'Campo Grande'], 'America/Porto_Velho': [-8.76, -63.9, 'Porto Velho'],
  'America/Rio_Branco': [-9.97, -67.81, 'Rio Branco'], 'America/Maceio': [-9.67, -35.74, 'Maceió'],
  'America/Araguaina': [-7.19, -48.2, 'Araguaína'], 'America/Boa_Vista': [2.82, -60.67, 'Boa Vista'],
  'America/New_York': [40.71, -74.0, 'Nova York'], 'America/Chicago': [41.88, -87.63, 'Chicago'],
  'America/Denver': [39.74, -104.99, 'Denver'], 'America/Los_Angeles': [34.05, -118.24, 'Los Angeles'],
  'America/Toronto': [43.65, -79.38, 'Toronto'], 'America/Vancouver': [49.28, -123.12, 'Vancouver'],
  'America/Mexico_City': [19.43, -99.13, 'Cidade do México'], 'America/Bogota': [4.71, -74.07, 'Bogotá'],
  'America/Lima': [-12.05, -77.04, 'Lima'], 'America/Santiago': [-33.45, -70.67, 'Santiago'],
  'America/Argentina/Buenos_Aires': [-34.6, -58.38, 'Buenos Aires'], 'America/Buenos_Aires': [-34.6, -58.38, 'Buenos Aires'],
  'America/Montevideo': [-34.9, -56.16, 'Montevidéu'], 'America/Asuncion': [-25.26, -57.58, 'Assunção'],
  'America/La_Paz': [-16.5, -68.15, 'La Paz'], 'America/Caracas': [10.48, -66.9, 'Caracas'],
  'Europe/Lisbon': [38.72, -9.14, 'Lisboa'], 'Europe/London': [51.51, -0.13, 'Londres'],
  'Europe/Dublin': [53.35, -6.26, 'Dublin'], 'Europe/Madrid': [40.42, -3.7, 'Madri'],
  'Europe/Paris': [48.86, 2.35, 'Paris'], 'Europe/Berlin': [52.52, 13.4, 'Berlim'],
  'Europe/Rome': [41.9, 12.5, 'Roma'], 'Europe/Amsterdam': [52.37, 4.9, 'Amsterdã'],
  'Europe/Brussels': [50.85, 4.35, 'Bruxelas'], 'Europe/Zurich': [47.37, 8.54, 'Zurique'],
  'Europe/Stockholm': [59.33, 18.07, 'Estocolmo'], 'Europe/Oslo': [59.91, 10.75, 'Oslo'],
  'Europe/Warsaw': [52.23, 21.01, 'Varsóvia'], 'Europe/Athens': [37.98, 23.73, 'Atenas'],
  'Europe/Istanbul': [41.01, 28.98, 'Istambul'], 'Europe/Moscow': [55.76, 37.62, 'Moscou'],
  'Atlantic/Azores': [37.74, -25.67, 'Açores'], 'Atlantic/Madeira': [32.65, -16.91, 'Madeira'],
  'Africa/Luanda': [-8.84, 13.23, 'Luanda'], 'Africa/Maputo': [-25.97, 32.57, 'Maputo'],
  'Africa/Johannesburg': [-26.2, 28.05, 'Joanesburgo'], 'Africa/Lagos': [6.52, 3.38, 'Lagos'],
  'Africa/Cairo': [30.04, 31.24, 'Cairo'], 'Africa/Nairobi': [-1.29, 36.82, 'Nairóbi'],
  'Asia/Dubai': [25.2, 55.27, 'Dubai'], 'Asia/Kolkata': [22.57, 88.36, 'Calcutá'],
  'Asia/Singapore': [1.35, 103.82, 'Singapura'], 'Asia/Hong_Kong': [22.32, 114.17, 'Hong Kong'],
  'Asia/Shanghai': [31.23, 121.47, 'Xangai'], 'Asia/Seoul': [37.57, 126.98, 'Seul'],
  'Asia/Tokyo': [35.68, 139.69, 'Tóquio'], 'Australia/Sydney': [-33.87, 151.21, 'Sydney'],
  'Australia/Melbourne': [-37.81, 144.96, 'Melbourne'], 'Pacific/Auckland': [-36.85, 174.76, 'Auckland'],
};

// Nomes das cidades em inglês e espanhol, quando diferentes do português
const CITY = {
  en: {
    'Nova York': 'New York', 'Cidade do México': 'Mexico City', 'Montevidéu': 'Montevideo', 'Assunção': 'Asunción',
    Lisboa: 'Lisbon', Londres: 'London', Madri: 'Madrid', Berlim: 'Berlin', Roma: 'Rome', 'Amsterdã': 'Amsterdam',
    Bruxelas: 'Brussels', Zurique: 'Zurich', Estocolmo: 'Stockholm', 'Varsóvia': 'Warsaw', Atenas: 'Athens',
    Istambul: 'Istanbul', Moscou: 'Moscow', 'Açores': 'Azores', Joanesburgo: 'Johannesburg', 'Nairóbi': 'Nairobi',
    'Calcutá': 'Kolkata', Singapura: 'Singapore', Xangai: 'Shanghai', Seul: 'Seoul', 'Tóquio': 'Tokyo',
  },
  es: {
    'Nova York': 'Nueva York', 'Cidade do México': 'Ciudad de México', 'Montevidéu': 'Montevideo', 'Assunção': 'Asunción',
    Madri: 'Madrid', Berlim: 'Berlín', 'Amsterdã': 'Ámsterdam', Bruxelas: 'Bruselas', Zurique: 'Zúrich',
    'Varsóvia': 'Varsovia', Istambul: 'Estambul', Moscou: 'Moscú', 'Açores': 'Azores', Joanesburgo: 'Johannesburgo',
    Cairo: 'El Cairo', 'Nairóbi': 'Nairobi', 'Calcutá': 'Calcuta', Singapura: 'Singapur', Xangai: 'Shanghái',
    Seul: 'Seúl', 'Tóquio': 'Tokio',
  },
};

// Monta a lista de pontos de terra a partir dos dados compactos
function buildDots() {
  const raw = atob(bits);
  const out = [];
  let idx = 0;
  counts.forEach((n, r) => {
    const lat = -90 + (r + 0.5) * STEP;
    for (let k = 0; k < n; k++, idx++) {
      if (raw.charCodeAt(idx >> 3) & (1 << (idx & 7))) {
        const lon = -180 + ((k + 0.5) * 360) / n;
        out.push(toVec(lat, lon));
      }
    }
  });
  return out;
}

function toVec(lat, lon) {
  const p = lat * DEG;
  const l = lon * DEG;
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
}

// Gira um ponto da esfera para a vista atual (longitude e inclinação do centro)
function rotate([x, y, z], c) {
  const x1 = x * c.cl - z * c.sl;
  const z1 = x * c.sl + z * c.cl;
  return [x1, y * c.cp - z1 * c.sp, y * c.sp + z1 * c.cp];
}

function slerp(a, b, t) {
  const d = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
  if (d < 1e-6) return a;
  const s = Math.sin(d);
  const k1 = Math.sin((1 - t) * d) / s;
  const k2 = Math.sin(t * d) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

const fmtCoord = (lat, lon, t, locale) => {
  const n = (v) => Math.abs(v).toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `${n(lat)}° ${lat >= 0 ? t('globe.north') : t('globe.south')}, ${n(lon)}° ${lon >= 0 ? t('globe.east') : t('globe.west')}`;
};

const timeIn = (tz, locale) => {
  try {
    return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date());
  } catch {
    return '';
  }
};

const offsetOf = (tz) => {
  // diferença em horas entre um fuso e o UTC, agora
  const now = new Date();
  const local = new Date(now.toLocaleString('en-US', { timeZone: tz }));
  const utc = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
  return Math.round((local - utc) / 36e5);
};

function useClock() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 20000);
    return () => clearInterval(id);
  }, []);
}

const Globe = () => {
  const { t, lang, locale } = useI18n();
  const tRef = useRef({ t, locale });
  tRef.current = { t, locale };
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const labelsRef = useRef(null);
  const [pins, setPins] = useState([]); // pontos clicados
  const pinsRef = useRef(pins);
  pinsRef.current = pins;
  useClock();

  const visitorTz = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return '';
    }
  })();
  const visitorRaw = TZ[visitorTz] && visitorTz !== 'America/Bahia' ? TZ[visitorTz] : null;
  const visitor = visitorRaw && [visitorRaw[0], visitorRaw[1], CITY[lang]?.[visitorRaw[2]] || visitorRaw[2]];
  const diff = visitorTz ? offsetOf(visitorTz) - offsetOf('America/Bahia') : 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(document.documentElement);
    const ROSE = css.getPropertyValue('--rose').trim() || '#C4486B';
    const INK = css.getPropertyValue('--ink').trim() || '#1F1B24';
    const LINE = css.getPropertyValue('--line-strong').trim() || '#CFCAD6';

    const dots = buildDots();
    const home = toVec(HOME.lat, HOME.lon);
    const view = { lon: -25, lat: 8 }; // começa mostrando Salvador, África e Europa
    const vel = { lon: 0, lat: 0 };
    let size = 0;
    let dpr = 1;
    let lastInteract = -1e9;
    let visible = true;
    let raf = 0;
    const born = performance.now();

    // linha até o fuso do visitante (aproximado)
    const fixed = [];
    if (visitor) fixed.push({ v: toVec(visitor[0], visitor[1]), label: '', t0: born + 900, kind: 'you' });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = wrap.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const cam = () => {
      const l = view.lon * DEG;
      const p = view.lat * DEG;
      return { cl: Math.cos(l), sl: Math.sin(l), cp: Math.cos(p), sp: Math.sin(p) };
    };

    const labelEls = () => labelsRef.current ? Array.from(labelsRef.current.children) : [];

    const draw = (now) => {
      const R = size * 0.46;
      const cx = size / 2;
      const cy = size / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const c = cam();

      // esfera
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = LINE;
      ctx.stroke();

      // pontos de terra: os de trás aparecem bem fracos, como numa vista em raio-x
      const dotR = Math.max(0.9, R / 190);
      ctx.fillStyle = INK;
      for (let pass = 0; pass < 2; pass++) {
        ctx.globalAlpha = pass === 0 ? 0.07 : 1;
        if (pass === 0) ctx.beginPath();
        for (let i = 0; i < dots.length; i++) {
          const [x, y, z] = rotate(dots[i], c);
          if (pass === 0 ? z >= 0 : z < 0) continue;
          const px = cx + x * R;
          const py = cy - y * R;
          if (pass === 0) {
            ctx.moveTo(px + dotR * 0.8, py);
            ctx.arc(px, py, dotR * 0.8, 0, Math.PI * 2);
          } else {
            ctx.globalAlpha = 0.25 + 0.6 * z;
            ctx.beginPath();
            ctx.arc(px, py, dotR * (0.55 + 0.45 * z), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        if (pass === 0) ctx.fill();
      }
      ctx.globalAlpha = 1;

      // linhas saindo de Salvador
      const targets = [...fixed, ...pinsRef.current];
      const labels = labelEls();
      targets.forEach((tg, n) => {
        const dur = reduce ? 1 : 1100;
        const prog = Math.min(1, Math.max(0, (now - tg.t0) / dur));
        const ease = 1 - Math.pow(1 - prog, 3);
        const ang = Math.acos(Math.min(1, home[0] * tg.v[0] + home[1] * tg.v[1] + home[2] * tg.v[2]));
        const lift = Math.min(0.32, 0.08 + ang * 0.14);
        const steps = 64;
        ctx.beginPath();
        let pen = false;
        for (let s = 0; s <= steps * ease; s++) {
          const t = s / steps;
          const p = slerp(home, tg.v, t);
          const h = 1 + Math.sin(Math.PI * t) * lift;
          const [x, y, z] = rotate(p, c);
          const px = cx + x * R * h;
          const py = cy - y * R * h;
          const front = z > 0 || (x * x + y * y) * h * h > 1;
          if (front) {
            if (pen) ctx.lineTo(px, py);
            else ctx.moveTo(px, py);
            pen = true;
          } else pen = false;
        }
        ctx.strokeStyle = ROSE;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // ponto de chegada
        const [x, y, z] = rotate(tg.v, c);
        const px = cx + x * R;
        const py = cy - y * R;
        const el = labels[n + 1];
        if (z > 0 && prog >= 1) {
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#fff';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = ROSE;
          ctx.stroke();
          if (el) {
            el.style.transform = `translate(${px}px, ${py}px)`;
            el.style.opacity = 1;
          }
        } else if (el) el.style.opacity = 0;
      });

      // Salvador, com pulso
      const [hx, hy, hz] = rotate(home, c);
      const sx = cx + hx * R;
      const sy = cy - hy * R;
      const hl = labels[0];
      if (hz > 0) {
        const pulse = reduce ? 0.5 : ((now - born) % 2200) / 2200;
        ctx.beginPath();
        ctx.arc(sx, sy, 5 + pulse * 16, 0, Math.PI * 2);
        ctx.fillStyle = ROSE;
        ctx.globalAlpha = 0.35 * (1 - pulse);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(sx, sy, 5, 0, Math.PI * 2);
        ctx.fill();
        if (hl) {
          hl.style.transform = `translate(${sx}px, ${sy}px)`;
          hl.style.opacity = 1;
        }
      } else if (hl) hl.style.opacity = 0;
    };

    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (!dragging) {
        // inércia depois de arrastar, e giro lento quando ninguém mexe
        view.lon += vel.lon;
        view.lat = Math.max(-60, Math.min(60, view.lat + vel.lat));
        vel.lon *= 0.94;
        vel.lat *= 0.94;
        if (!reduce && now - lastInteract > 2500) view.lon += dt * 0.006;
      }
      draw(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    // ---- arrastar e clicar ----
    let dragging = false;
    let moved = 0;
    let start = null;
    const onDown = (e) => {
      dragging = true;
      moved = 0;
      start = { x: e.clientX, y: e.clientY };
      vel.lon = vel.lat = 0;
      lastInteract = performance.now();
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      const R = size * 0.46;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      start = { x: e.clientX, y: e.clientY };
      moved += Math.abs(dx) + Math.abs(dy);
      const k = 1 / R / DEG;
      vel.lon = -dx * k;
      vel.lat = dy * k;
      view.lon += vel.lon;
      view.lat = Math.max(-60, Math.min(60, view.lat + vel.lat));
      lastInteract = performance.now();
    };
    const onUp = (e) => {
      if (!dragging) return;
      dragging = false;
      lastInteract = performance.now();
      if (moved < 6) {
        vel.lon = vel.lat = 0;
        dropPin(e);
      }
    };

    // clique: converte o ponto da tela em latitude/longitude
    const dropPin = (e) => {
      const rect = canvas.getBoundingClientRect();
      const R = size * 0.46;
      const x2 = (e.clientX - rect.left - size / 2) / R;
      const y2 = -(e.clientY - rect.top - size / 2) / R;
      const rr = x2 * x2 + y2 * y2;
      if (rr > 1) return;
      const z2 = Math.sqrt(1 - rr);
      const c = cam();
      const y = y2 * c.cp + z2 * c.sp;
      const z1 = -y2 * c.sp + z2 * c.cp;
      const x = x2 * c.cl + z1 * c.sl;
      const z = -x2 * c.sl + z1 * c.cl;
      const lat = Math.asin(Math.max(-1, Math.min(1, y))) / DEG;
      const lon = Math.atan2(x, z) / DEG;
      addPin(lat, lon);
    };

    const addPin = (lat, lon) => {
      setPins((p) => [...p, { v: toVec(lat, lon), label: fmtCoord(lat, lon, tRef.current.t, tRef.current.locale), t0: performance.now(), id: Math.random() }].slice(-3));
    };

    // teclado: setas giram, Enter marca o ponto do centro
    const onKey = (e) => {
      const step = 6;
      if (e.key === 'ArrowLeft') view.lon -= step;
      else if (e.key === 'ArrowRight') view.lon += step;
      else if (e.key === 'ArrowUp') view.lat = Math.min(60, view.lat + step);
      else if (e.key === 'ArrowDown') view.lat = Math.max(-60, view.lat - step);
      else if (e.key === 'Enter' || e.key === ' ') addPin(view.lat, view.lon);
      else return;
      e.preventDefault();
      lastInteract = performance.now();
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const diffText =
    diff === 0 ? t('globe.same')
      : t(diff > 0 ? 'globe.ahead' : 'globe.behind', { h: Math.abs(diff) });

  return (
    <section className="globe-section" id="mundo">
      <div className="globe-container">
        <div className="globe-head">
          <h2>{t('globe.title')}</h2>
          <p className="globe-lead">{t('globe.lead')}</p>
        </div>

        <div className="globe-copy">

          <ul className="globe-points">
            {t('globe.points').map((p) => <li key={p}>{p}</li>)}
          </ul>

          <dl className="globe-clock">
            <div>
              <dt>{t('globe.home')}</dt>
              <dd>{timeIn('America/Bahia', locale)}</dd>
            </div>
            {visitorTz && diff !== 0 && (
              <div>
                <dt>{t('globe.yourTime')}</dt>
                <dd>
                  {timeIn(visitorTz, locale)} <small>{diffText}</small>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <figure className="globe-figure">
          <div className="globe-stage" ref={wrapRef}>
            <canvas
              ref={canvasRef}
              className="globe-canvas"
              tabIndex={0}
              role="img"
              aria-label={t('globe.aria')}
            />
            <div className="globe-labels" ref={labelsRef} aria-hidden="true">
              <span className="globe-label is-home">{t('globe.home')}</span>
              {visitor && <span className="globe-label is-you">{t('globe.you', { city: visitor[2] })}</span>}
              {pins.map((p) => (
                <span className="globe-label" key={p.id}>{p.label}</span>
              ))}
            </div>
          </div>
          <figcaption>{t('globe.hint')}</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Globe;
