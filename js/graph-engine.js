/**
 * Clean SVG Macroeconomic Diagram Engine
 * Renders: 'money' (MS-MD), 'adas' (AD-AS-LRAS), 'loanable' (Svốn-Dvốn), 'keynes' (45° - AE)
 */

const W = 460;
const H = 330;
const PAD = { l: 58, r: 28, t: 24, b: 44 };
const PW = W - PAD.l - PAD.r;
const PH = H - PAD.t - PAD.b;

// Convert normalized [0..100] coordinates to SVG pixels
function px(x) {
  return PAD.l + (x / 100) * PW;
}
function py(y) {
  return PAD.t + PH - (y / 100) * PH;
}

function lineSvg(x1, y1, x2, y2, opts = {}) {
  const { color = '#2563eb', width = 2.6, dash = '', label = '', lx = x2, ly = y2, anchor = 'start' } = opts;
  return `
    <line x1="${px(x1).toFixed(1)}" y1="${py(y1).toFixed(1)}" x2="${px(x2).toFixed(1)}" y2="${py(y2).toFixed(1)}"
      stroke="${color}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ''} stroke-linecap="round" />
    ${label ? `<text x="${(px(lx) + (anchor === 'end' ? -5 : 5)).toFixed(1)}" y="${(py(ly) - 5).toFixed(1)}" fill="${color}" font-size="12" font-weight="700" text-anchor="${anchor}">${label}</text>` : ''}
  `;
}

function pointSvg(x, y, name, xLabel, yLabel, color = '#0f172a') {
  const sx = px(x);
  const sy = py(y);
  const ox = px(0);
  const oy = py(0);
  return `
    <line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${sx.toFixed(1)}" y2="${oy.toFixed(1)}" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" />
    <line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ox.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3" />
    <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1.5" />
    <text x="${(sx + 7).toFixed(1)}" y="${(sy - 7).toFixed(1)}" fill="${color}" font-size="12" font-weight="800">${name}</text>
    ${xLabel ? `<text x="${sx.toFixed(1)}" y="${(oy + 16).toFixed(1)}" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">${xLabel}</text>` : ''}
    ${yLabel ? `<text x="${(ox - 8).toFixed(1)}" y="${(sy + 4).toFixed(1)}" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="end">${yLabel}</text>` : ''}
  `;
}

function shiftArrow(x1, y1, x2, y2, color = '#dc2626') {
  const sx1 = px(x1), sy1 = py(y1);
  const sx2 = px(x2), sy2 = py(y2);
  const angle = Math.atan2(sy2 - sy1, sx2 - sx1);
  const head = 7;
  const ax1 = sx2 - head * Math.cos(angle - Math.PI / 6);
  const ay1 = sy2 - head * Math.sin(angle - Math.PI / 6);
  const ax2 = sx2 - head * Math.cos(angle + Math.PI / 6);
  const ay2 = sy2 - head * Math.sin(angle + Math.PI / 6);
  return `
    <line x1="${sx1.toFixed(1)}" y1="${sy1.toFixed(1)}" x2="${sx2.toFixed(1)}" y2="${sy2.toFixed(1)}" stroke="${color}" stroke-width="2" />
    <polygon points="${sx2.toFixed(1)},${sy2.toFixed(1)} ${ax1.toFixed(1)},${ay1.toFixed(1)} ${ax2.toFixed(1)},${ay2.toFixed(1)}" fill="${color}" />
  `;
}

function axesSvg(yTitle, xTitle) {
  const ox = px(0), oy = py(0);
  const tx = px(100), ty = py(100);
  return `
    <defs>
      <marker id="axisArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="currentColor" />
      </marker>
    </defs>
    <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${ty - 8}" stroke="currentColor" stroke-width="1.8" marker-end="url(#axisArrow)" />
    <line x1="${ox}" y1="${oy}" x2="${tx + 10}" y2="${oy}" stroke="currentColor" stroke-width="1.8" marker-end="url(#axisArrow)" />
    <text x="${ox - 10}" y="${ty - 2}" fill="currentColor" font-size="13" font-weight="800" text-anchor="end">${yTitle}</text>
    <text x="${tx + 12}" y="${oy + 4}" fill="currentColor" font-size="13" font-weight="800">${xTitle}</text>
  `;
}

// Intersection of y = a1 + b1*x and y = a2 + b2*x
function intersect(a1, b1, a2, b2) {
  const x = (a2 - a1) / (b1 - b2);
  const y = a1 + b1 * x;
  return { x, y };
}

export function renderMacroGraph(cfg) {
  let inner = '';

  if (cfg.type === 'money') {
    // MD0: y = 92 - 0.85x; MD shifted by delta = mdShift * 18
    // MS0: x = 48; MS shifted by msShift * 18
    const ms0 = 48;
    const md0A = 92;
    const slope = -0.85;
    const md0Y = md0A + slope * ms0;

    inner += axesSvg('i', 'M');
    // Initial curves
    inner += lineSvg(ms0, 8, ms0, 92, { color: '#2563eb', label: 'MS₀', lx: ms0, ly: 90 });
    inner += lineSvg(10, md0A + slope * 10, 90, md0A + slope * 90, { color: '#059669', label: 'MD₀', lx: 84, ly: md0A + slope * 84 });
    inner += pointSvg(ms0, md0Y, 'E₀', 'M₀', 'i₀', '#1e40af');

    const msShift = cfg.msShift || 0;
    const mdShift = cfg.mdShift || 0;

    const ms1 = ms0 + msShift * 18;
    const md1A = md0A + mdShift * 16;

    if (msShift !== 0) {
      inner += lineSvg(ms1, 8, ms1, 92, { color: '#dc2626', dash: '6 4', label: 'MS₁', lx: ms1, ly: 82 });
      inner += shiftArrow(ms0 + (msShift > 0 ? 2 : -2), 72, ms1 + (msShift > 0 ? -2 : 2), 72, '#dc2626');
    }
    if (mdShift !== 0) {
      inner += lineSvg(10, md1A + slope * 10, 90, md1A + slope * 90, { color: '#d97706', dash: '6 4', label: 'MD₁', lx: 80, ly: md1A + slope * 80 });
      inner += shiftArrow(30, md0A + slope * 30, 30 + mdShift * 12, md1A + slope * (30 + mdShift * 12) + 4, '#d97706');
    }
    if (msShift !== 0 || mdShift !== 0) {
      const e1Y = md1A + slope * ms1;
      inner += pointSvg(ms1, e1Y, 'E₁', msShift !== 0 ? 'M₁' : '', 'i₁', '#dc2626');
    }
  } else if (cfg.type === 'loanable') {
    // Svốn: y = 14 + 0.72x + sShift * (-16)  [shift right lowers y-intercept]
    // Dvốn: y = 88 - 0.72x + dShift * (16)   [shift right raises y-intercept]
    const sSlope = 0.72;
    const dSlope = -0.72;
    const s0A = 14;
    const d0A = 88;
    const e0 = intersect(s0A, sSlope, d0A, dSlope);

    inner += axesSvg('i', 'Vốn');
    inner += lineSvg(12, s0A + sSlope * 12, 88, s0A + sSlope * 88, { color: '#2563eb', label: 'S₀', lx: 84, ly: s0A + sSlope * 84 });
    inner += lineSvg(12, d0A + dSlope * 12, 88, d0A + dSlope * 88, { color: '#059669', label: 'D₀', lx: 84, ly: d0A + dSlope * 84 });
    inner += pointSvg(e0.x, e0.y, 'E₀', 'Q₀', 'i₀', '#1e40af');

    const sShift = cfg.sShift || 0;
    const dShift = cfg.dShift || 0;
    const s1A = s0A - sShift * 16;
    const d1A = d0A + dShift * 16;

    if (sShift !== 0) {
      inner += lineSvg(12, s1A + sSlope * 12, 88, s1A + sSlope * 88, { color: '#dc2626', dash: '6 4', label: 'S₁', lx: 86, ly: s1A + sSlope * 86 });
      inner += shiftArrow(70, s0A + sSlope * 70, 70 + sShift * 14, s0A + sSlope * 70, '#dc2626');
    }
    if (dShift !== 0) {
      inner += lineSvg(12, d1A + dSlope * 12, 88, d1A + dSlope * 88, { color: '#d97706', dash: '6 4', label: 'D₁', lx: 86, ly: d1A + dSlope * 86 });
      inner += shiftArrow(26, d0A + dSlope * 26, 26 + dShift * 14, d0A + dSlope * 26, '#d97706');
    }
    if (sShift !== 0 || dShift !== 0) {
      const e1 = intersect(s1A, sSlope, d1A, dSlope);
      inner += pointSvg(e1.x, e1.y, 'E₁', 'Q₁', 'i₁', '#dc2626');
    }
  } else if (cfg.type === 'adas') {
    // LRAS0: x = 50; AS0: y = 12 + 0.76x; AD0: y = 88 - 0.76x  => E0(50, 50)
    const lras0 = 50;
    const asSlope = 0.76;
    const adSlope = -0.76;
    const as0A = 12;
    const ad0A = 88;
    const e0 = intersect(as0A, asSlope, ad0A, adSlope);

    inner += axesSvg('P', 'Y');
    inner += lineSvg(lras0, 8, lras0, 94, { color: '#7c3aed', width: 2.2, label: 'LRAS₀', lx: lras0, ly: 92 });
    inner += lineSvg(10, as0A + asSlope * 10, 88, as0A + asSlope * 88, { color: '#2563eb', label: 'AS₀', lx: 84, ly: as0A + asSlope * 84 });
    inner += lineSvg(10, ad0A + adSlope * 10, 88, ad0A + adSlope * 88, { color: '#059669', label: 'AD₀', lx: 84, ly: ad0A + adSlope * 84 });
    inner += pointSvg(e0.x, e0.y, 'E₀', 'Y₀', 'P₀', '#1e40af');

    const adShift = cfg.adShift || 0;
    const asShift = cfg.asShift || 0;
    const lrasShift = cfg.lrasShift || 0;

    // Rightward shift in AS lowers y-intercept; leftward shift raises y-intercept
    const as1A = as0A - asShift * 17;
    const ad1A = ad0A + adShift * 17;
    const lras1 = lras0 + lrasShift * 16;

    if (lrasShift !== 0) {
      inner += lineSvg(lras1, 8, lras1, 94, { color: '#7c3aed', width: 2.2, dash: '6 4', label: 'LRAS₁', lx: lras1, ly: 86 });
    }
    if (asShift !== 0) {
      inner += lineSvg(10, as1A + asSlope * 10, 88, as1A + asSlope * 88, { color: '#d97706', dash: '6 4', label: 'AS₁', lx: 84, ly: as1A + asSlope * 84 });
      inner += shiftArrow(72, as0A + asSlope * 72, 72 + asShift * 13, as0A + asSlope * 72, '#d97706');
    }
    if (adShift !== 0) {
      inner += lineSvg(10, ad1A + adSlope * 10, 88, ad1A + adSlope * 88, { color: '#dc2626', dash: '6 4', label: 'AD₁', lx: 84, ly: ad1A + adSlope * 84 });
      inner += shiftArrow(24, ad0A + adSlope * 24, 24 + adShift * 13, ad0A + adSlope * 24, '#dc2626');
    }

    // Show intermediate E1 and final E2 when two shifts happen
    if (adShift !== 0 && asShift !== 0) {
      // If AS shifted first (supply shock) or AD shifted first (demand + LR)
      const eMid = asShift < 0
        ? intersect(as1A, asSlope, ad0A, adSlope)
        : intersect(as0A, asSlope, ad1A, adSlope);
      const eFinal = intersect(as1A, asSlope, ad1A, adSlope);
      inner += pointSvg(eMid.x, eMid.y, 'E₁', 'Y₁', 'P₁', '#d97706');
      inner += pointSvg(eFinal.x, eFinal.y, 'E₂', 'Y₂', 'P₂', '#dc2626');
    } else if (adShift !== 0 || asShift !== 0) {
      const e1 = intersect(as1A, asSlope, ad1A, adSlope);
      inner += pointSvg(e1.x, e1.y, 'E₁', 'Y₁', 'P₁', '#dc2626');
    }
  } else if (cfg.type === 'keynes') {
    // 45° line: y = x
    // AE0: y = a0 + b*x
    const a0 = cfg.a0 ?? 22;
    const slope = cfg.slope ?? 0.55;
    const e0 = intersect(0, 1, a0, slope);

    inner += axesSvg('AE', 'Y');
    inner += lineSvg(0, 0, 92, 92, { color: '#7c3aed', width: 2, label: '45° (Y=AE)', lx: 78, ly: 83 });
    inner += lineSvg(0, a0, 92, a0 + slope * 92, { color: '#2563eb', label: 'AE₀', lx: 86, ly: a0 + slope * 86 });
    inner += pointSvg(e0.x, e0.y, 'E₀', 'Y₀', 'AE₀', '#1e40af');

    const a1 = cfg.a1 ?? a0;
    const slope1 = cfg.slope1 ?? slope;
    if (Math.abs(a1 - a0) > 0.5 || Math.abs(slope1 - slope) > 0.01) {
      const e1 = intersect(0, 1, a1, slope1);
      inner += lineSvg(0, a1, 92, a1 + slope1 * 92, { color: '#dc2626', dash: '6 4', label: 'AE₁', lx: 86, ly: a1 + slope1 * 86 });
      inner += shiftArrow(15, a0 + slope * 15, 15, a1 + slope1 * 15, '#dc2626');
      if (e1.x > 0 && e1.x < 96) {
        inner += pointSvg(e1.x, e1.y, 'E₁', 'Y₁', 'AE₁', '#dc2626');
      }
    }
  }

  return `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Đồ thị kinh tế vĩ mô">
      ${inner}
    </svg>
  `;
}

