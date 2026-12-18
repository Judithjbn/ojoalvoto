const vigentes = list => {
  const hoy = new Date().toISOString().slice(0, 10);
  return list
    .filter(x => !x.hasta || x.hasta >= hoy)
    .sort((a, b) => (b.fijo ? 1 : 0) - (a.fijo ? 1 : 0) || (b.date || '').localeCompare(a.date || ''));
};
new MutationObserver(() => {
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0,
      p = c;
    while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
}).observe(document, { childList: true, subtree: true });

{
  VOTACIONES.forEach(l => {
    const d = l.d;
    if (d < '2023-08-01') delete l.v.POD;
    if (d < '2015-12-20' || d > '2023-08-01') delete l.v.CS;
    if (d < '2019-04-01') delete l.v.VOX;
    if (d < '2011-12-01') delete l.v.BILDU;
    for (const k in l.v) if (!l.v[k]) delete l.v[k];
  });
  VOTACIONES.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
  VOTACIONES.forEach((l, i) => (l.n = i + 1));
  const DIR = { up: 'Amplía', down: 'Recorta', mix: 'Mixto', ind: 'Indirecto' };
  const VT = { S: 'Sí', N: 'No', A: 'Abst.' };
  const ERAS = [
    ['Todas', () => true],
    ['Zapatero 2010–11', l => l.d < '2011-12-21'],
    ['Rajoy 2011–18', l => l.d >= '2011-12-21' && l.d < '2018-06-02'],
    ['Sánchez 2018–26', l => l.d >= '2018-06-02'],
  ];
  const eraOf = l =>
    l.d < '2011-12-21'
      ? 'Gobierno Zapatero (PSOE)'
      : l.d < '2018-06-02'
        ? 'Gobierno Rajoy (PP)'
        : 'Gobierno Sánchez (PSOE)';
  const fdate = d => {
    const [y, m, dd] = d.split('-');
    return `${+dd} ${['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][m - 1]} ${y}`;
  };
  const $ = s => document.querySelector(s);
  const nf = (v, d = 0) =>
    v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' });

  const AREAS = ['Todos', 'Empleo', 'Pensiones', 'Vivienda', 'Rentas y fiscalidad'];
  let area = 'Todos',
    era = 0,
    hl = '';
  $('#areaChips').innerHTML = AREAS.map(
    a => `<button class="pill" aria-pressed="${a === area}" data-a="${a}">${a}</button>`
  ).join('');
  $('#eraChips').innerHTML = ERAS.map(
    (e, i) => `<button class="pill" aria-pressed="${i === era}" data-e="${i}">${e[0]}</button>`
  ).join('');
  $('#areaChips').addEventListener('click', e => {
    const b = e.target.closest('.pill');
    if (!b) return;
    area = b.dataset.a;
    $('#areaChips')
      .querySelectorAll('.pill')
      .forEach(c => c.setAttribute('aria-pressed', c === b));
    renderLaws();
  });
  $('#eraChips').addEventListener('click', e => {
    const b = e.target.closest('.pill');
    if (!b) return;
    era = +b.dataset.e;
    $('#eraChips')
      .querySelectorAll('.pill')
      .forEach(c => c.setAttribute('aria-pressed', c === b));
    renderLaws();
  });
  $('#partySel').innerHTML =
    '<option value="">Ninguno</option>' +
    COLS.map(k => `<option value="${k}">${PARTIDOS[k].n}</option>`).join('');
  $('#partySel').addEventListener('change', e => {
    hl = e.target.value;
    renderLaws();
  });
  const pv = k =>
    `<span class="pv${hl === k ? ' hl' : ''}"><i class="sw" style="background:${PARTIDOS[k].c}"></i>${PARTIDOS[k].n}</span>`;
  function renderLaws() {
    const L = VOTACIONES.filter(l => (area === 'Todos' || l.area === area) && ERAS[era][1](l))
      .slice()
      .reverse();
    let last = '',
      h = '';
    for (const l of L) {
      const e = eraOf(l);
      if (e !== last) {
        h += `<div class="era">${e}</div>`;
        last = e;
      }
      const g = t =>
        COLS.filter(k => l.v[k] === t)
          .map(pv)
          .join('') || '<span class="small">—</span>';
      const hv = hl
        ? `<b style="color:${PARTIDOS[hl].c}">${PARTIDOS[hl].n}: ${l.v[hl] ? VT[l.v[hl]] : 'sin dato'}</b> · `
        : '';
      h += `<details class="law ${l.dir}"><summary><span class="play" aria-hidden="true">▶</span><span class="date">${fdate(l.d)}</span><span class="tc"><span class="t">${l.t}</span><div class="res">${hv}${l.res}</div><div class="more" aria-hidden="true"><span class="o">▸ Pulsa para ver qué votó cada partido</span><span class="c">▾ Pulsa para cerrar</span></div></span><span class="tag ${l.dir}">${DIR[l.dir]}</span></summary>
  <div class="lawbody"><p class="full easy"><b>En pocas palabras:</b> ${l.easy}</p>
  <div><div class="small">Votaron sí</div><div class="bloc">${g('S')}</div><div class="small">Votaron no</div><div class="bloc">${g('N')}</div><div class="small">Se abstuvieron</div><div class="bloc">${g('A')}</div>${l.note ? `<p class="small">${l.note}</p>` : ''}<p class="small">Gobierno: ${l.gov}</p></div>
  <div class="args"><h4>Por qué la apoyaron</h4><p>${l.pro}</p><h4>Por qué se opusieron</h4><p>${l.con}</p></div></div></details>`;
    }
    $('#laws').innerHTML = h || '<p>No hay votaciones con estos filtros.</p>';
  }

  function cell(v) {
    return v ? `<span class="vk v${v}">${VT[v]}</span>` : '<span style="color:#b9b2a6">·</span>';
  }
  function renderMatrix() {
    $('#matrix').innerHTML =
      `<thead><tr><th>Votación</th><th>Efecto</th>${COLS.map(k => `<th class="v"><i class="sw" style="background:${PARTIDOS[k].c}"></i><br>${PARTIDOS[k].n.split(' ')[0]}</th>`).join('')}</tr></thead><tbody>` +
      VOTACIONES.map(
        l =>
          `<tr><td class="lawn"><b>${fdate(l.d)}</b><br>${l.t}</td><td><span class="tag ${l.dir}">${DIR[l.dir]}</span></td>${COLS.map(k => `<td class="v" title="${PARTIDOS[k].n}: ${l.v[k] ? VT[l.v[k]] : 'sin dato'}">${cell(l.v[k])}</td>`).join('')}</tr>`
      ).join('') +
      '</tbody>';
    const rows = COLS.map(k => {
      const c = { uS: 0, uN: 0, uA: 0, dS: 0, dN: 0, dA: 0, n: 0 };
      for (const l of VOTACIONES) {
        const v = l.v[k];
        if (!v) continue;
        c.n++;
        if (l.dir === 'up') c['u' + v]++;
        if (l.dir === 'down') c['d' + v]++;
      }
      return [k, c];
    });
    $('#tally').innerHTML =
      `<thead><tr><th>Partido</th><th class="num">Con dato</th><th class="num">Amplía: Sí</th><th class="num">Amplía: No</th><th class="num">Amplía: Abst.</th><th class="num">Recorta: Sí</th><th class="num">Recorta: No</th><th class="num">Recorta: Abst.</th></tr></thead><tbody>` +
      rows
        .map(
          ([k, c]) =>
            `<tr><td><i class="sw" style="background:${PARTIDOS[k].c}"></i> ${PARTIDOS[k].n}</td><td class="num">${c.n}</td><td class="num">${c.uS}</td><td class="num">${c.uN}</td><td class="num">${c.uA}</td><td class="num">${c.dS}</td><td class="num">${c.dN}</td><td class="num">${c.dA}</td></tr>`
        )
        .join('') +
      '</tbody>';
  }

  function line(svg, pts, o) {
    const W = svg.clientWidth,
      H = svg.clientHeight;
    if (!W) return;
    const m = { l: 48, r: 18, t: 24, b: 28 },
      x0 = o.x0,
      x1 = o.x1,
      y0 = o.y0,
      y1 = o.y1;
    const X = x => m.l + ((x - x0) / (x1 - x0)) * (W - m.l - m.r),
      Y = y => H - m.b - ((y - y0) / (y1 - y0)) * (H - m.t - m.b);
    const narrow = W < 420;
    let s = '';
    GOV.forEach(([a, b, n], i) => {
      const xa = X(Math.max(a, x0)),
        xb = X(Math.min(b, x1));
      if (xb <= xa) return;
      s += `<rect x="${xa}" y="${m.t}" width="${xb - xa}" height="${H - m.t - m.b}" fill="#ffffff" opacity="${i % 2 ? 0.05 : 0}"/>`;
      if (xb - xa < 44) return;
      s += `<text x="${xa + 5}" y="${m.t - 8}" font-size="12" fill="#a9a6a0">${n}</text>`;
    });
    for (let i = 0; i <= 4; i++) {
      const v = y0 + ((y1 - y0) * i) / 4,
        yy = Y(v);
      s += `<line x1="${m.l}" x2="${W - m.r}" y1="${yy}" y2="${yy}" stroke="rgba(255,255,255,.12)"/><text x="${m.l - 6}" y="${yy + 4}" font-size="12" text-anchor="end" fill="#a9a6a0">${o.f(v)}</text>`;
    }
    const st = narrow ? 4 : 2;
    for (let y = Math.ceil(x0 / st) * st; y <= x1; y += st)
      s += `<text x="${X(y)}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#a9a6a0">${y}</text>`;
    s += `<polyline fill="none" stroke="${o.c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}"/>`;
    s += pts
      .map(
        p =>
          `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${narrow ? 2.5 : 3.8}" fill="${o.c}"><title>${p[2] || p[0]}: ${o.f(p[1], 1)}</title></circle>`
      )
      .join('');
    const L = pts[pts.length - 1];
    s += `<text x="${X(L[0]) - 6}" y="${Y(L[1]) - 10}" font-size="13.5" font-weight="700" text-anchor="end" fill="#f1eee9">${o.f(L[1], 1)}</text>`;
    svg.innerHTML = s;
  }

  const smiY = y => SMI.find(s => s[0] === Math.floor(y))[1] * 14;
  function effort() {
    const r = VIV.map(([y, p, l]) => [l, (p * 80) / smiY(y)]),
      mx = Math.max(...r.map(x => x[1]));
    $('#effort').innerHTML = r
      .map(
        ([l, v]) =>
          `<div class="row"><span>${l}</span><div class="bar" style="width:${(v / mx) * 100}%;background:var(--co)"></div><span class="val">${nf(v, 1)} años</span></div>`
      )
      .join('');
  }
  function drawCharts() {
    line($('#cSMI'), SMI, {
      x0: 2007.5,
      x1: 2026.5,
      y0: 500,
      y1: 1300,
      c: '#7b5cf2',
      f: v => nf(v, 0) + ' €',
    });
    line($('#cParo'), PARO, {
      x0: 2007.5,
      x1: 2026.5,
      y0: 0,
      y1: 32,
      c: '#f4876b',
      f: (v, d) => nf(v, d || 0) + '%',
    });
    line($('#cArope'), AROPE, {
      x0: 2014.5,
      x1: 2025.5,
      y0: 20,
      y1: 32,
      c: '#27bd8f',
      f: (v, d) => nf(v, d || 0) + '%',
    });
    line($('#cViv'), VIV, { x0: 2008, x1: 2027, y0: 1200, y1: 2400, c: '#1fb5c7', f: v => nf(v, 0) });
    line($('#cCPI'), CPI, { x0: 2011.5, x1: 2025.5, y0: 40, y1: 80, c: '#f4876b', f: v => nf(v, 0) });
    const h = $('#hemi');
    if (h.clientWidth) hemi(h);
  }

  $('#hemiLeg').innerHTML = ESCANOS_29N.map((x, i) => [...x, i])
    .sort((a, b) => b[1] - a[1])
    .map(
      ([n, s, c, i]) =>
        `<button type="button" class="hl" data-p="${i}"><i class="sw" style="background:${c}"></i>${n} ${s}</button>`
    )
    .join('');
  let hemiReplay = true;
  function hemi(svg) {
    const W = svg.clientWidth,
      H = svg.clientHeight,
      key = W + 'x' + H;
    if (svg.dataset.k === key && !hemiReplay) return;
    const anim = hemiReplay;
    hemiReplay = false;
    svg.dataset.k = key;
    const cx = W / 2,
      cy = H - 4,
      R = Math.min(W / 2 - 4, H - 8),
      rows = 10,
      r0 = R * 0.38,
      N = 350;
    const rad = [...Array(rows)].map((_, i) => r0 + ((R - r0) * i) / (rows - 1)),
      sum = rad.reduce((a, b) => a + b, 0);
    let cnt = rad.map(r => Math.floor((N * r) / sum)),
      rem = N - cnt.reduce((a, b) => a + b, 0);
    for (let i = rows - 1; rem > 0; i--, rem--) cnt[i]++;
    const pos = [];
    rad.forEach((r, i) => {
      for (let j = 0; j < cnt[i]; j++) {
        const a = Math.PI - (Math.PI * j) / (cnt[i] - 1);
        pos.push({ a, x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) });
      }
    });
    pos.sort((p, q) => q.a - p.a);
    const dr = ((R - r0) / rows) * 0.42;
    let k = 0,
      s = `<path d="M${cx - R - 4} ${cy} A${R + 4} ${R + 4} 0 0 1 ${cx + R + 4} ${cy}Z" fill="#2d2e33"/>`;
    ESCANOS_29N.forEach(([n, num, c], pi) => {
      for (let i = 0; i < num; i++, k++) {
        const p = pos[k];
        s += `<circle data-p="${pi}" style="--d:${(k * 4.2).toFixed(0)}ms" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${dr.toFixed(1)}" fill="${c}"><title>${n}: ${num}</title></circle>`;
      }
    });
    svg.classList.remove('hemi-in');
    svg.innerHTML = s;
    if (anim) {
      void svg.getBoundingClientRect();
      svg.classList.add('hemi-in');
    }
  }

  {
    const svg = $('#hemi');
    svg.addEventListener('click', () => {
      hemiReplay = true;
      hemi(svg);
    });
    const focusP = i => {
      svg.classList.toggle('focus', i !== null);
      svg.querySelectorAll('circle').forEach(c => c.classList.toggle('on', c.dataset.p === String(i)));
      $('#hemiLeg')
        .querySelectorAll('[data-p]')
        .forEach(s => s.classList.toggle('on', s.dataset.p === String(i)));
    };
    $('#hemiLeg').addEventListener('pointerover', e => {
      const s = e.target.closest('[data-p]');
      if (s) focusP(s.dataset.p);
    });
    $('#hemiLeg').addEventListener('pointerleave', () => focusP(null));
    $('#hemiLeg').addEventListener('click', e => {
      const s = e.target.closest('[data-p]');
      if (!s) return;
      focusP(s.classList.contains('on') && e.pointerType !== 'mouse' ? null : s.dataset.p);
    });
    svg.addEventListener('pointerover', e => {
      const c = e.target.closest('circle');
      if (c && e.pointerType === 'mouse') focusP(c.dataset.p);
    });
    svg.addEventListener('pointerleave', () => focusP(null));
  }

  function segLine(pts, o) {
    const W = 340,
      H = 120,
      L = 34,
      R = 14,
      T = 16,
      B = 22,
      x0 = 1997,
      x1 = 2026;
    const X = y => L + ((y - x0) / (x1 - x0)) * (W - L - R),
      Y = v => T + (1 - (v - o.min) / (o.max - o.min)) * (H - T - B);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' ');
    const ticks = o.ticks
      .map(
        v =>
          `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="cg"/><text x="${L - 5}" y="${Y(v) + 4}" text-anchor="end" class="ct">${v}${o.u || ''}</text>`
      )
      .join('');
    const yrs = [2000, 2005, 2010, 2015, 2020, 2025]
      .map(y => `<text x="${X(y)}" y="${H - 5}" text-anchor="middle" class="ct">${y}</text>`)
      .join('');
    const dots = pts
      .map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.4" fill="${o.c}"/>`)
      .join('');
    const lab = pts
      .filter(p => o.lab.includes(p[0]))
      .map(
        p =>
          `<text x="${X(p[0]).toFixed(1)}" y="${(Y(p[1]) - 8).toFixed(1)}" text-anchor="middle" class="ct cv">${String(p[1]).replace('.', ',')}${o.u || ''}</text>`
      )
      .join('');
    return `<p class="ctitle">${o.title}</p><svg class="cline" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.title}">${ticks}${yrs}<path d="${d}" fill="none" stroke="${o.c}" stroke-width="2.6" stroke-linejoin="round"/>${dots}${lab}</svg>`;
  }
  function segPair(rows, o) {
    const m = o.max;
    return `<div class="pair">${o.title ? `<p class="ctitle">${o.title}</p>` : ''}<div class="plegend"><span><i style="background:${o.ca}"></i>${o.a}</span>${o.b ? `<span><i style="background:${o.cb}"></i>${o.b}</span>` : ''}</div>${rows.map(r => `<div class="prow"><span class="pl">${r[0]}</span><div class="pb"><div><i style="width:${(r[1] / m) * 100}%;background:${o.ca}"></i><b>${String(r[1]).replace('.', ',')}${o.u || ''}</b></div><div><i style="width:${(r[2] / m) * 100}%;background:${o.cb}"></i><b>${String(r[2]).replace('.', ',')}${o.u || ''}</b></div></div></div>`).join('')}</div>`;
  }

  let tsel = 'vivienda';
  $('#ttabs').innerHTML = TEMAS.map(
    t => `<button class="pill" role="tab" aria-pressed="${t.id === tsel}" data-t="${t.id}">${t.name}</button>`
  ).join('');
  $('#ttabs').addEventListener('click', e => {
    const b = e.target.closest('.pill');
    if (!b) return;
    tsel = b.dataset.t;
    $('#ttabs')
      .querySelectorAll('.pill')
      .forEach(c => c.setAttribute('aria-pressed', c === b));
    renderTopic();
  });

  const SK = (() => {
    let seed = 1;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const j = a => (rnd() - 0.5) * 2 * a;
    const COL = {
      coral: '#f4876b',
      lime: '#c9dc3a',
      teal: '#1fb5c7',
      vio: '#9b84f5',
      green: '#27bd8f',
      yel: '#f2c500',
      grey: '#a9a6a0',
    };
    let out, step, pid;
    const ln = (x1, y1, x2, y2, b = 1.6) => {
      const mx = (x1 + x2) / 2 + j(b * 1.4),
        my = (y1 + y2) / 2 + j(b * 1.4);
      return `M${(x1 + j(b)).toFixed(1)} ${(y1 + j(b)).toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${(x2 + j(b)).toFixed(1)} ${(y2 + j(b)).toFixed(1)}`;
    };
    const path = (d, s, cls = 'rs', extra = '') => {
      out += `<path class="${cls}" style="--s:${s}" d="${d}" ${extra}/>`;
    };
    function box(x, y, w, h, col, lines, o = {}) {
      const s = step++;
      if (col)
        out += o.diamond
          ? `<polygon class="rf" style="--s:${s}" points="${x + w / 2},${y} ${x + w},${y + h / 2} ${x + w / 2},${y + h} ${x},${y + h / 2}" fill="url(#${pid}-${col})"/>`
          : `<rect class="rf" style="--s:${s}" x="${x + j(2)}" y="${y + j(2)}" width="${w}" height="${h}" fill="url(#${pid}-${col})"/>`;
      const shape = o.diamond
        ? [
            [x + w / 2, y],
            [x + w, y + h / 2],
            [x + w / 2, y + h],
            [x, y + h / 2],
          ]
        : [
            [x, y],
            [x + w, y],
            [x + w, y + h],
            [x, y + h],
          ];
      let d = '';
      for (let pass = 0; pass < 2; pass++)
        shape.forEach((p, i) => {
          const q = shape[(i + 1) % shape.length];
          d += ln(p[0], p[1], q[0], q[1]) + ' ';
        });
      path(d, s);
      text(x + w / 2, y + h / 2 - (o.sub ? 11 : 0), lines, s, o.size || 21, o.bold);
      if (o.sub) note(x + w / 2, y + h - 14, o.sub, s, 14, 'middle');
      return s;
    }
    function text(cx, cy, lines, s, size = 21, bold) {
      const L = lines.split('\n'),
        lh = size * 1.12,
        y0 = cy - ((L.length - 1) * lh) / 2 + size * 0.34;
      out +=
        `<text class="rt" style="--s:${s};font-size:${size}px${bold ? ';font-weight:700' : ''}" text-anchor="middle">` +
        L.map((l, i) => `<tspan x="${cx}" y="${(y0 + i * lh).toFixed(1)}">${l}</tspan>`).join('') +
        `</text>`;
    }
    function note(x, y, lines, s, size = 17, anchor = 'start') {
      const L = lines.split('\n');
      out +=
        `<text class="rt note" style="--s:${s};font-size:${size}px" text-anchor="${anchor}">` +
        L.map((l, i) => `<tspan x="${x}" y="${y + i * size * 1.15}">${l}</tspan>`).join('') +
        `</text>`;
    }
    function arrow(x1, y1, x2, y2, bend = 0, o = {}) {
      const s = o.s ?? step++;
      const mx = (x1 + x2) / 2,
        my = (y1 + y2) / 2,
        dx = x2 - x1,
        dy = y2 - y1,
        L = Math.hypot(dx, dy) || 1;
      const cx = mx - (dy / L) * bend,
        cy = my + (dx / L) * bend;
      const d = `M${x1 + j(1)} ${y1 + j(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
      path(d, s, 'rs');
      if (o.flow) out += `<path class="flowd" style="--s:${s}" d="${d}"/>`;
      const a = Math.atan2(y2 - cy, x2 - cx),
        h = 13;
      path(
        `M${x2} ${y2} L${(x2 - h * Math.cos(a - 0.45)).toFixed(1)} ${(y2 - h * Math.sin(a - 0.45)).toFixed(1)} M${x2} ${y2} L${(x2 - h * Math.cos(a + 0.45)).toFixed(1)} ${(y2 - h * Math.sin(a + 0.45)).toFixed(1)}`,
        s
      );
      if (o.label) note(cx + (o.lx || 0), cy + (o.ly || 0), o.label, s, 17, o.la || 'middle');
      return s;
    }
    function start(id, w, h, title) {
      seed = id.length * 977 + 13;
      out = '';
      step = 0;
      pid = 'sk' + id;
      const pats = Object.entries(COL)
        .map(
          ([k, c]) =>
            `<pattern id="${pid}-${k}" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(-40)"><line x1="0" y1="0" x2="0" y2="9" stroke="${c}" stroke-width="3.2" opacity=".75"/></pattern>`
        )
        .join('');
      out = `<defs>${pats}</defs>`;
      return { w, h, title };
    }
    function end(m) {
      return `<figure class="sketch" data-sk><svg viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="${m.title}">${out}</svg><button class="skreplay" type="button" aria-label="Repetir la animación del esquema">↻ Ver otra vez</button></figure>`;
    }
    const D = {};
    D.vivienda = () => {
      const m = start('viv', 420, 720, 'Esquema: el círculo que sube los precios de la vivienda');
      note(210, 32, 'El círculo que sube los precios', step, 26, 'middle');
      out = out.replace('class="rt note"', 'class="rt note ttl"');
      step++;
      const X = 20,
        W = 270,
        H = 100;
      const Ys = [66, 214, 362, 510];
      box(X, Ys[0], W, H, 'coral', 'Faltan casas\ndonde está el trabajo', {
        bold: 1,
        sub: '2025: 240.000 hogares, 92.000 casas',
      });
      arrow(155, Ys[0] + H + 6, 155, Ys[1] - 8, 10);
      box(X, Ys[1], W, H, 'yel', 'Todo el mundo espera\nque los precios suban', { bold: 1 });
      arrow(155, Ys[1] + H + 6, 155, Ys[2] - 8, -10);
      box(X, Ys[2], W, H, 'vio', 'Comprar para invertir\nparece apuesta segura', {
        bold: 1,
        sub: 'fondos, bancos, gente con dinero',
      });
      arrow(155, Ys[2] + H + 6, 155, Ys[3] - 8, 10);
      box(X, Ys[3], W, H, 'teal', 'Menos pisos para vivir\n→ precios más altos', { bold: 1 });
      arrow(X + W + 6, Ys[3] + H / 2, X + W + 6, Ys[0] + H / 2, 120, {
        flow: 1,
        label: 'y vuelta\na empezar',
        lx: -4,
        ly: -30,
        ly: 0,
        la: 'middle',
      });
      note(210, 656, 'Para romperlo hacen falta las dos cosas:', step++, 19, 'middle');
      note(210, 684, 'construir donde hay trabajo', step, 19, 'middle');
      note(210, 708, '+ frenar la compra especulativa', step++, 19, 'middle');
      return end(m);
    };
    D.migracion = () => {
      const m = start('mig', 420, 660, 'Esquema: qué pasa cuando alguien viene a trabajar con o sin papeles');
      note(210, 32, 'Quien viene a trabajar…', step, 26, 'middle');
      out = out.replace('class="rt note"', 'class="rt note ttl"');
      step++;
      box(90, 58, 240, 64, 'grey', 'Llega a España\npara trabajar', { bold: 1 });
      const s1 = step++;
      arrow(170, 126, 105, 198, 12, { s: s1 });
      arrow(250, 126, 315, 198, -12, { s: s1 });
      note(78, 176, 'con papeles', s1, 17, 'middle');
      note(344, 176, 'sin papeles', s1, 17, 'middle');
      box(10, 205, 190, 72, 'green', 'Con contrato\ny dado de alta');
      box(220, 205, 190, 72, 'coral', 'Trabajo\nen negro');
      const s2 = step++;
      arrow(105, 283, 105, 332, 0, { s: s2 });
      arrow(315, 283, 315, 332, 0, { s: s2 });
      box(10, 338, 190, 90, 'green', 'Cotiza: ayuda a\npagar pensiones,\nparo y sanidad', { size: 19 });
      box(220, 338, 190, 90, 'coral', 'No cotiza\nni puede denunciar\nlos abusos', { size: 19 });
      const s3 = step++;
      arrow(105, 434, 105, 480, 0, { s: s3 });
      arrow(315, 434, 315, 480, 0, { s: s3 });
      box(10, 486, 190, 72, 'green', 'Cobra según\nconvenio ✓', { bold: 1 });
      box(220, 486, 190, 72, 'coral', 'Bajan los sueldos\nde todos ✗', { bold: 1 });
      note(210, 600, 'Hoy: 3,55 millones de afiliados extranjeros,', step, 18, 'middle');
      note(210, 624, 'el 86,8% con contrato indefinido', step++, 18, 'middle');
      return end(m);
    };
    D.okupacion = () => {
      const m = start('oku', 420, 770, 'Esquema: qué pasa si alguien entra en una vivienda sin permiso');
      note(210, 32, '¿Y si me okupan la casa?', step, 26, 'middle');
      out = out.replace('class="rt note"', 'class="rt note ttl"');
      step++;
      box(70, 56, 280, 64, 'grey', 'Alguien entra en una\nvivienda sin permiso', { bold: 1 });
      arrow(210, 124, 210, 160, 0);
      box(15, 160, 390, 170, 'yel', '¿Es la casa\ndonde vives?\n(aunque estés\nde vacaciones)', {
        diamond: 1,
        size: 17,
        bold: 1,
      });
      const s1 = step++;
      arrow(22, 250, 70, 372, -14, { s: s1 });
      arrow(398, 250, 350, 372, 14, { s: s1 });
      note(16, 350, 'SÍ', s1, 20);
      note(404, 342, 'NO,\nestá vacía', s1, 17, 'end');
      box(10, 378, 190, 64, 'green', 'Allanamiento\nde morada', { bold: 1 });
      box(220, 378, 190, 64, 'vio', 'Usurpación', { bold: 1 });
      const s2 = step++;
      arrow(105, 448, 105, 488, 0, { s: s2 });
      arrow(315, 448, 315, 488, 0, { s: s2 });
      box(10, 494, 190, 72, 'green', 'Llama al 112 / 091:\nla policía desaloja\nen el momento', { size: 18 });
      box(220, 494, 190, 72, 'vio', 'Denuncia: juicio\nrápido (desde 2025)', { size: 18 });
      const st = step++;
      note(105, 592, '⏱ al momento', st, 18, 'middle');
      note(315, 592, '⏱ 15 días – 12 meses', st, 18, 'middle');
      box(
        30,
        614,
        360,
        74,
        'coral',
        '¿Inquilino que no paga? No es okupar:\nes impago y va por la vía civil',
        { size: 17, sub: '⏱ 6 – 18 meses (a veces 2 años)' }
      );
      note(210, 730, '2025: 14.785 denuncias,', step, 17, 'middle');
      note(210, 750, '≈ 1 de cada 1.800 viviendas', step++, 17, 'middle');
      return end(m);
    };

    function prep(fig) {
      const svg = fig.querySelector('svg');
      svg.querySelectorAll('.rs').forEach(p => {
        const l = Math.ceil(p.getTotalLength ? p.getTotalLength() : 400);
        p.style.setProperty('--len', l);
      });
      const play = () => {
        svg.classList.remove('go');
        void svg.getBoundingClientRect();
        svg.classList.add('go');
      };
      fig.querySelector('.skreplay').onclick = play;
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          es => {
            if (es.some(e => e.isIntersecting)) {
              play();
              io.disconnect();
            }
          },
          { threshold: 0.25 }
        );
        io.observe(fig);
      } else play();
    }
    return { html: id => (D[id] ? D[id]() : ''), prep };
  })();

  function renderTopic() {
    const t = TEMAS.find(x => x.id === tsel);
    $('#topic').innerHTML =
      `<div class="topic"><div class="thead" style="background:${t.col}"><div><h3>${t.name}</h3><p>${t.one}</p></div><div>${t.pic}</div></div>
 ${SK.html(t.id) ? `<div class="box" style="grid-column:1/-1"><h4>El esquema</h4>${SK.html(t.id)}</div>` : ''}
 <div class="box"><h4>Lo que dicen los datos</h4><div class="nums">${t.nums.map(([b, s]) => `<div class="num${b.length > 8 ? ' wide' : ''}" style="background:#f4efe7"><b>${b}</b><span>${s}</span></div>`).join('')}</div></div>
 <div class="box"><h4>Por qué pasa</h4><ul>${t.why.map(w => `<li>${w}</li>`).join('')}</ul></div>
 ${t.you ? `<div class="box"><h4>Cómo te afecta si vives de tu trabajo</h4><p>${t.you}</p></div>` : ''}
 <div class="box"><h4>Lo que se debate</h4><div class="debate"><div class="side"><b>${t.a[0]}</b>${t.a[1]}</div><div class="side"><b>${t.b[0]}</b>${t.b[1]}</div></div><p class="small" style="margin-top:10px">${t.note}</p></div>
 ${(t.extra || []).map(x => `<div class="box" style="grid-column:1/-1"><h4>${x.h}</h4>${x.html}</div>`).join('')}
 ${t.calm ? `<div class="box calmbox" style="grid-column:1/-1;background:#fff3d6"><h4>Para hablar de esto sin crispación</h4><ul>${t.calm.map(w => `<li>${w}</li>`).join('')}</ul></div>` : ''}${t.do ? `<div class="box" style="grid-column:1/-1"><h4>Útil para ti</h4><ul>${t.do.map(w => `<li>${w}</li>`).join('')}</ul></div>` : ''}</div>`;
    $('#topic').querySelectorAll('[data-sk]').forEach(SK.prep);
  }

  const capE = Object.entries(CAPITALES).map(([p, s]) => [p, s.split(',')]);
  $('#capCount').innerHTML = capE
    .map(
      ([p, l]) =>
        `<div class="row"><span>${p}</span><div class="bar" style="width:${(l.length / 32) * 100}%;background:${COLORES_ALCALDIAS[p]}"></div><span class="val">${l.length}</span></div>`
    )
    .join('');
  $('#caps').innerHTML = capE
    .flatMap(([p, l]) =>
      l.map(n => `<div class="cap"><i class="sw" style="background:${COLORES_ALCALDIAS[p]}"></i>${n}</div>`)
    )
    .join('');

  $('#gloss').innerHTML = GLOSARIO.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('');

  $('#srcs').innerHTML = FUENTES.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('');

  $('#lawCount').textContent = VOTACIONES.length + ' votaciones · 2010–2026';
  renderLaws();
  renderMatrix();
  effort();
  renderTopic();

  const STX = {
    firme: 'Condena firme',
    cond: 'Condena recurrible',
    pend: 'Juzgado, falta sentencia',
    juicio: 'Irá a juicio',
    inv: 'En investigación',
    arch: 'Archivado',
  };
  const pchip = (k, lbl) =>
    `<span class="pchip"><i class="sw" style="background:${PARTIDOS[k] ? PARTIDOS[k].c : HCOL[k] || '#a9a6a0'}"></i>${lbl || (PARTIDOS[k] ? PARTIDOS[k].n : HLAB[k] || k)}</span>`;

  function renderCases() {
    const card = c =>
      `<article class="case"${c.id ? ` id="${c.id}"` : ''}><div class="meta">${pchip(c.p, c.lbl)}<span>${c.yrs}</span></div><h3>${c.name}</h3><div><span class="st ${c.st}">${c.stx || STX[c.st]}</span></div><p>${c.what}</p><p class="note">${c.note}</p><a class="srcl" href="${c.src[1]}">Fuente: ${c.src[0]}</a>${c.more ? `<p class="srcl">También: ${c.more.map(m => `<a href="${m[1]}">${m[0]}</a>`).join(' · ')}</p>` : ''}</article>`;
    const hoy = new Date().toISOString().slice(0, 10);
    const enAct = c => c.actualidad && c.actualidad >= hoy;
    const act = CASOS.filter(enAct);
    $('#cases').innerHTML = CASOS.filter(c => c.conf && !enAct(c))
      .map(card)
      .join('');
    $('#casesOpen').innerHTML = CASOS.filter(c => !c.conf && !enAct(c))
      .map(card)
      .join('');
    $('#casesAct').innerHTML = act.map(card).join('');
    $('#actCorr').hidden = !act.length;
    $('#corrActNote').hidden = !act.length;
    $('#corrActList').innerHTML = act.map(c => `<a href="#${c.id}">${c.name}</a>`).join(' · ');
  }

  const vcls = v => (/Engañoso|Sin pruebas|Casi/.test(v) ? 'pend' : 'firme');
  const ymKey = s => {
    if (!s) return 0;
    const t = String(s).toLowerCase(),
      y = (t.match(/\d{4}/g) || [0]).pop(),
      M = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    let m = 0;
    M.forEach((k, i) => {
      if (t.includes(k)) m = i + 1;
    });
    return +y * 100 + m;
  };
  function renderBulos() {
    $('#bulosPol').innerHTML = [...BULOS_POLITICOS]
      .sort((x, y) => ymKey(y.when) - ymKey(x.when))
      .map(
        b =>
          `<article class="case"${b.id ? ` id="${b.id}"` : ''}><div class="meta">${b.lbl ? `<span class="pchip">${b.p.map(k => `<i class="sw" style="background:${PARTIDOS[k].c}"></i>`).join('')}${b.lbl}</span>` : pchip(b.p[0])}<span>📅 ${b.when}</span></div><h3>${b.who}</h3><p>${b.said}</p><div><span class="st ${vcls(b.v)}">${b.v}</span></div><p class="real"><b>Lo cierto:</b> ${b.real}</p><a class="srcl" href="${b.src[1]}">${b.vlbl || 'Verificado por'} ${b.src[0]}</a>${b.more ? `<p class="srcl">También: ${b.more.map(m => `<a href="${m[1]}">${m[0]}</a>`).join(' · ')}</p>` : ''}</article>`
      )
      .join('');
    $('#bulosRed').innerHTML = [...BULOS_REDES]
      .sort((x, y) => ymKey(y.when) - ymKey(x.when))
      .map(
        b =>
          `<article class="case"${b.id ? ` id="${b.id}"` : ''}><div class="meta"><span class="pchip">${b.tag}</span>${b.when ? `<span>📅 ${b.when}</span>` : ''}</div><p><b>${b.said}</b></p><div><span class="st ${vcls(b.v)}">${b.v}</span></div><p class="real"><b>Lo cierto:</b> ${b.real}</p><a class="srcl" href="${b.src[1]}">${b.vlbl || 'Verificado por'} ${b.src[0]}</a>${b.more ? `<p class="srcl">También: ${b.more.map(m => `<a href="${m[1]}">${m[0]}</a>`).join(' · ')}</p>` : ''}</article>`
      )
      .join('');
  }

  function renderHist() {
    const order = [
      'PP',
      'PSOE',
      'CiU',
      'JUNTS',
      'PNV',
      'CC',
      'GIL',
      'UM',
      'Varios',
      'VOX',
      'POD',
      'ERC',
      'BILDU',
      'BNG',
    ];
    const cnt = k => [
      CONDENAS_HISTORICAS.filter(r => r[2] === k && !r[4]).length,
      CONDENAS_HISTORICAS.filter(r => r[2] === k && r[4]).length,
    ];
    const mx = Math.max(...order.map(k => cnt(k)[0] + cnt(k)[1]));
    $('#corrBars').innerHTML = order
      .map(k => {
        const [a, b] = cnt(k),
          c = HCOL[k] || (PARTIDOS[k] && PARTIDOS[k].c) || '#a9a6a0';
        return `<div class="row"><span>${HLAB[k]}</span><div style="display:flex;height:14px">${a ? `<div class="bar" style="width:${(a / mx) * 100}%;background:#f4876b;border-radius:7px 0 0 7px"></div>` : ''}${b ? `<div class="bar" style="width:${(b / mx) * 100}%;background:repeating-linear-gradient(45deg,#f4876b 0 3px,transparent 3px 6px);border-radius:0 7px 7px 0"></div>` : ''}${!a && !b ? '<span style="font-size:12px;color:#a9a6a0">ninguno</span>' : ''}</div><span class="val">${a}${b ? ' + ' + b : ''}</span></div>`;
      })
      .join('');
    $('#histTbl').innerHTML =
      '<thead><tr><th>Destapado</th><th>Caso</th><th>Partido</th><th>Qué pasó</th></tr></thead><tbody>' +
      CONDENAS_HISTORICAS.map(
        r =>
          `<tr><td>${r[0]}</td><td><b>${r[1]}</b>${r[4] ? ' <span class="st pend">firmeza por confirmar</span>' : ''}</td><td>${HLAB[r[2]]}</td><td>${r[3]}</td></tr>`
      ).join('') +
      '</tbody>';
  }
  renderHist();

  renderCases();
  renderBulos();

  {
    const sw = $('.vswitch'),
      L = $('#viewList'),
      T = $('#matriz');
    const set = v => {
      sw.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === v));
      L.hidden = v !== 'list';
      T.hidden = v !== 'table';
      if (v === 'table')
        requestAnimationFrame(() => {
          const sc = $('#mxScroll');
          if (sc) sc.dispatchEvent(new Event('scroll'));
        });
    };
    sw.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b) set(b.dataset.v);
    });
    const chk = () => {
      if (location.hash === '#matriz') set('table');
      else if (location.hash === '#votaciones') set('list');
    };
    addEventListener('hashchange', chk);
    chk();
  }

  {
    const items = vigentes(ACTUALIDAD);
    const last = items.reduce((m, a) => (a.date > m ? a.date : m), '');
    $('#actUpd').textContent = 'Última actualización: ' + fdate(last);
    $('#actList').innerHTML = items
      .map(
        a =>
          `<a class="act" href="${a.href}"><span class="ah"><span class="tg ${a.cls || ''}">${a.tag}</span><span>${fdate(a.date)}</span></span><h3>${a.t}</h3><p>${a.d}</p><span class="go">Leer →</span></a>`
      )
      .join('');
    $('#actList').addEventListener('click', e => {
      const a = e.target.closest('a.act');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (
        el &&
        el.closest('section') &&
        el.closest('section').dataset.screen === 'actualidad' &&
        !el.matches('section')
      ) {
        e.preventDefault();
        history.replaceState(null, '', '#' + id);
        if (el.tagName === 'DETAILS') el.open = true;
        el.scrollIntoView({
          behavior: 'smooth',
          block: el.offsetHeight > innerHeight * 0.7 ? 'start' : 'center',
        });
        el.classList.remove('flash');
        void el.offsetWidth;
        el.classList.add('flash');
      }
    });
  }

  {
    $('#ladder').innerHTML = MAYORIAS.map(
      l =>
        `<div class="lad"><div class="lt"><h4>${l.h} · <span style="font-weight:600">${l.n}</span></h4><span class="vd ${l.vd[0]}">${l.vd[1]}</span></div><p class="ex">${l.ex}</p><div class="bar"><div class="fill" data-w="${((186 / 350) * 100).toFixed(1)}"></div>${l.need ? `<i class="mk" style="left:${((l.need / 350) * 100).toFixed(1)}%"></i><span class="mkl" style="left:${((l.need / 350) * 100).toFixed(1)}%">hacen falta ${l.need}</span>` : ''}</div><div class="foot"></div></div>`
    ).join('');
    const io = new IntersectionObserver(
      es =>
        es.forEach(e => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.fill').forEach(f => (f.style.width = f.dataset.w + '%'));
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.3 }
    );
    io.observe($('#ladder'));

    const lnk = t => t.replace(/\[([^\]]+)\]\(#([a-z-]+)\)/g, '<a href="#$2">$1</a>');
    $('#chgList').innerHTML = MEDIDAS_29N.map(
      c => `<details class="chg" id="${c.id}"><summary><span class="who">${c.who}</span><h4 class="ct">${c.t}</h4><span class="cs"><span class="vd ${c.vd[0]}">${c.vd[1]}</span><span class="more">Desplegar ▾</span></span><span style="line-height:1.5">${c.sum}</span></summary><div class="cb">
 <div><h5>Qué se propone</h5><p style="margin:0">${c.que}</p></div>
 <div class="two"><div><h5>Qué cambiaría</h5><ul>${c.cambia.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h5>Qué no pueden hacer</h5><ul>${c.no.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
 <div class="two"><div class="arg"><h5>Lo que dicen quienes lo proponen</h5>${c.favor}</div><div class="arg"><h5>Lo que dicen quienes se oponen</h5>${c.contra}</div></div>
 ${c.dato ? `<div class="dato">${c.dato}</div>` : ''}${c.more ? `<p style="margin:0">${lnk(c.more)}</p>` : ''}
 <p class="src" style="margin:0">Contrastado con: ${c.src.map(x => `<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join(' · ')}</p></div></details>`
    ).join('');

    $('#chgBulos').innerHTML =
      BULOS_29N.map(
        b =>
          `<article class="case"><div class="meta"><span>📅 ${b.when}</span></div><p style="margin:0"><b>${b.said}</b></p><span class="st ${vcls(b.v)}" style="align-self:flex-start">${b.v}</span><p style="margin:0">${b.real}</p><a class="srcl" href="${b.src[1]}" target="_blank" rel="noopener">${b.vlbl || 'Verificado por'} ${b.src[0]}</a></article>`
      ).join('') +
      `<p class="small" style="grid-column:1/-1">Maldita ha contado más de 10 millones de visualizaciones de estos vídeos fuera de contexto, en siete idiomas. <a href="https://maldita.es/investigaciones/20261204/videos-descontextualizados-inmigrantes-elecciones/" target="_blank" rel="noopener">Ver la investigación</a>.</p>`;
    const openChg = () => {
      const id = location.hash.slice(1);
      if (id.startsWith('chg-')) {
        const d = document.getElementById(id);
        if (d) {
          d.open = true;
          setTimeout(() => {
            d.scrollIntoView({ behavior: 'smooth', block: 'start' });
            d.classList.remove('flash');
            void d.offsetWidth;
            d.classList.add('flash');
          }, 120);
        }
      }
    };
    addEventListener('hashchange', openChg);
    setTimeout(openChg, 300);
  }

  {
    let step = 0,
      timer = null;
    const rnd = i => {
      const x = Math.sin(i * 99.13) * 43758.5453;
      return x - Math.floor(x);
    };
    function scene(n) {
      const INK = 'style="fill:var(--ink)"';
      if (n === 0) {
        let c = '';
        for (let i = 0; i < 350; i++) {
          const col = i % 25,
            row = Math.floor(i / 25);
          const fixed = i < 102;
          c += `<rect class="cdy" style="--d:${Math.round(i * 6)}ms;fill:${fixed ? '#f4876b' : 'var(--ink)'}" x="${42 + col * 11.2}" y="${58 + row * 9.4}" width="8" height="7" rx="2"/>`;
        }
        return {
          svg: `<text x="180" y="24" text-anchor="middle" font-size="21">El Congreso tiene 350 sillas</text><text x="180" y="44" text-anchor="middle" font-size="16">y cada provincia tiene las suyas</text>${c}
   <g class="fadein" style="--d:2300ms"><rect x="40" y="200" width="12" height="10" rx="2" fill="#f4876b"/><text x="58" y="209" font-size="16">102 se dan por igual</text><rect x="196" y="200" width="12" height="10" rx="2" ${INK}/><text x="214" y="209" font-size="16">248 según población</text></g>`,
          cap: 'Antes de votar nadie, la ley ya ha repartido las sillas. A cada provincia le tocan <b>2 de entrada</b>, viva allí mucha gente o poca (Ceuta y Melilla tienen 1). Eso ya son 102 sillas. Las otras 248 se reparten según cuánta gente vive en cada sitio. Por eso este año Madrid elige <b>38</b> diputados y Soria <b>2</b>.',
        };
      }
      if (n === 1) {
        const ppl = (x0, y0, num, d0, per) => {
          let g = '';
          for (let i = 0; i < num; i++) {
            const x = x0 + (i % per) * 15,
              y = y0 + Math.floor(i / per) * 20;
            g += `<g class="fadein" style="--d:${d0 + i * 40}ms"><circle cx="${x}" cy="${y}" r="3.6" ${INK}/><path d="M${x - 5} ${y + 12} q5 -9 10 0" class="ln" stroke-width="2"/></g>`;
          }
          return g;
        };
        const chair = (x, y) =>
          `<rect x="${x}" y="${y}" width="30" height="24" rx="5" fill="#f4876b" stroke="#1d1e21" stroke-width="2"/><path class="ln" d="M${x + 2} ${y + 24} v12 M${x + 28} ${y + 24} v12"/>`;
        return {
          svg: `<text x="180" y="22" text-anchor="middle" font-size="20">¿A cuánta gente representa un diputado?</text>
   <text x="90" y="48" text-anchor="middle" font-size="19">Madrid</text><text x="270" y="48" text-anchor="middle" font-size="19">Soria</text>
   ${chair(75, 62)}${chair(255, 62)}<path class="ln" d="M180 54 V214" stroke-dasharray="4 6" stroke-width="1.4"/>
   ${ppl(30, 112, 36, 300, 9)}${ppl(240, 112, 9, 300, 5)}
   <g class="fadein" style="--d:1900ms"><text x="270" y="178" text-anchor="middle" font-size="16">unas 45.000 personas</text><text x="90" y="210" text-anchor="middle" font-size="16">unas 180.000 personas</text></g>
   <text x="345" y="226" text-anchor="end" font-size="13">cada 👤 = 5.000</text>`,
          cap: 'Como Soria tiene 2 sillas fijas aunque viva poca gente, allí cada diputado representa a <b>unas 45.000 personas</b>. En Madrid, a <b>unas 180.000</b>. Dicho de otra forma: hacen falta muchos más votos para sacar un diputado en Madrid que en Soria. No es que el voto de un madrileño valga menos por ley; es que se reparte entre mucha más gente.',
        };
      }

      const rows = [
        ['Madrid', '38 sillas', 3, 'con un 3 % ya puedes entrar'],
        ['Zaragoza', '7 sillas', 12, 'hace falta rondar el 10-15 %'],
        ['Teruel', '3 sillas', 22, 'hace falta rondar el 20-25 %'],
        ['Soria', '2 sillas', 28, 'hace falta rondar el 25-30 %'],
      ];
      let g = '';
      rows.forEach(([n, sz, v, t], i) => {
        const y = 62 + i * 40;
        g += `<text x="14" y="${y + 4}" font-size="18">${n}</text><text x="14" y="${y + 20}" font-size="13">${sz}</text>
  <rect x="104" y="${y - 8}" width="240" height="16" rx="8" fill="none" stroke="#1d1e21" stroke-width="1.6" style="stroke:var(--ink)"/>
  <rect class="fadein" style="--d:${400 + i * 500}ms" x="104" y="${y - 8}" width="${((v / 40) * 240).toFixed(0)}" height="16" rx="8" fill="#1fb5c7"/>
  <text class="fadein" style="--d:${600 + i * 500}ms" x="104" y="${y + 24}" font-size="14">${t}</text>`;
      });
      return {
        svg: `<text x="180" y="24" text-anchor="middle" font-size="18">¿Cuántos votos hacen falta para una silla?</text>${g}`,
        cap: 'Aquí está la otra mitad del lío. Con 38 sillas, un partido pequeño entra en Madrid con poco. Con 2 o 3, solo entran los que quedan primeros o segundos, y los votos al tercero o al cuarto <b>se quedan sin silla</b>. Por eso en las provincias pequeñas casi siempre salen los dos partidos grandes. Son cálculos aproximados: depende de cómo queden los demás.',
      };
    }
    function play(n) {
      step = n;
      const box = $('#bowlBox');
      if (!box) return;
      const sc = scene(n);
      box.querySelector('svg').innerHTML = sc.svg;
      box.querySelector('.bowlcap').innerHTML = sc.cap;
      box
        .querySelectorAll('.bowltabs button[data-s]')
        .forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === n));
      if (n === 2)
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            box.querySelectorAll('.chair').forEach(r => r.setAttribute('fill', r.dataset.col));
            box.querySelectorAll('[data-gray="1"]').forEach(g => {
              g.style.setProperty('--d', '3500ms');
              g.setAttribute('fill', '#cfd2d6');
              g.style.opacity = 0.55;
            });
          })
        );
      clearTimeout(timer);
      if (n < 2 && box.dataset.auto === '1') timer = setTimeout(() => play(n + 1), n === 0 ? 6500 : 5500);
    }
    function render(g) {
      $('#vsOut').innerHTML = `<div class="vsres">
  <p><b>PP, Vox y UPN</b> sumaron el <b>49 %</b> de los votos válidos; los partidos de izquierda y nacionalistas que apoyaron a Sánchez en 2023, el <b>44 %</b>. Pero con ese 49 % la derecha se lleva el <b>53 % de los escaños</b> (186 de 350).</p>
  <p><b>Las dos cosas son verdad a la vez:</b> la derecha ganó en votos, y aun así <b>la mitad de los votantes no la votó</b>. La mayoría absoluta sale del reparto, no de los votos.</p>
  <div class="vsbars" id="vsBars">${VOTOS_ESCANOS.map(
    ([n, sub, c, pv, es]) => `<div class="vsrow"><div class="nm">${n} <small>· ${sub}</small></div>
   <div class="vsbar"><span>Votos</span><div class="tr half"><i style="--w:${pv}%;background:${c};opacity:.55"></i></div><b>${pv.toFixed(0)} %</b></div>
   <div class="vsbar"><span>Escaños</span><div class="tr half"><i style="--w:${(es / 3.5).toFixed(1)}%;background:${c}"></i></div><b>${(es / 3.5).toFixed(0)} %</b></div></div>`
  ).join('')}</div>
  <p class="small">La raya discontinua marca la mitad. Datos provisionales del Ministerio del Interior (99,99 % escrutado); el escrutinio oficial puede mover alguna décima.</p>
  <div class="bowl" id="bowlBox" data-auto="1">
   <div class="bowltabs"><button data-s="0"><b>1</b>Las sillas</button><button data-s="1"><b>2</b>Madrid y Soria</button><button data-s="2"><b>3</b>Cuánto hace falta</button><button data-r>↻ Ver otra vez</button></div>
   <svg viewBox="0 0 360 230" role="img" aria-label="Animación: cómo se reparten los diputados entre provincias grandes y pequeñas"></svg>
   <p class="bowlcap"></p>
  </div>
  <p class="small" style="margin:4px 2px 14px"><b>Una cosa que se suele malinterpretar:</b> lo que cuenta es la provincia, no si vives en un pueblo o en una ciudad. Si vives en un pueblo de Madrid, tu voto cuenta como el de alguien de la Gran Vía. Si vives en la capital de Soria, cuenta como el de un pueblo de Soria. Lo que pasa es que las provincias con menos gente suelen ser las más rurales, y por eso se dice que «el voto del pueblo vale más».</p>
  <div class="keys">
   <div class="kc"><h4>Por qué pasa: 3 claves</h4><ol>
    <li><b>Cada provincia vota por separado.</b> Hay 52 y cada una elige sus diputados. Los votos que sobran en una no se suman en otra.</li>
    <li><b>Las sillas fijas.</b> Cada provincia tiene 2 aunque viva poca gente, así que en las pequeñas un diputado cuesta menos votos.</li>
    <li><b>Donde hay pocas sillas, gana el grande.</b> Con 2 o 3 diputados, el tercer partido casi nunca entra, y sus votos no cuentan para nadie. Además, hace falta un 3 % en la provincia para entrar en el reparto.</li></ol></div>
   <div class="kc alt"><h4>No es trampa, y le pasa a todos</h4><ol>
    <li>Es la <b>ley electoral de 1985</b> y se aplica igual a todos los partidos. Se hizo así para que las provincias con poca gente no se quedaran sin voz en el Congreso, y ese sigue siendo el argumento de quien la defiende.</li>
    <li><span class="yr">2011</span> el PP sacó mayoría absoluta (186 escaños) con el 44,6 % de los votos.</li>
    <li><span class="yr">2019</span> el PSOE logró el 34 % de los escaños con el 28 % de los votos.</li>
    <li><span class="yr">29N</span>Este año, 13 escaños se decidieron por menos de 13.000 votos cada uno.</li></ol></div>
  </div>
  <p class="small" style="margin-top:10px">¿Quieres que esto cambie? Se puede cambiar la ley electoral, pero hace falta mayoría absoluta en el Congreso. También lo tienes en el chat «Pregunta a la web» → Elecciones del 29N → «¿Ganó la izquierda en votos?».</p>
 </div>`;
      const box = $('#bowlBox');
      box.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.hasAttribute('data-r')) {
          box.dataset.auto = '1';
          play(0);
        } else {
          box.dataset.auto = '0';
          play(+b.dataset.s);
        }
      });
      requestAnimationFrame(() => requestAnimationFrame(() => $('#vsBars').classList.add('go')));
      let started = false;
      const go = () => {
        if (started) return;
        started = true;
        play(0);
      };
      box.addEventListener(
        'click',
        () => {
          started = true;
        },
        true
      );
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          es => {
            if (es.some(e => e.isIntersecting)) {
              go();
              io.disconnect();
            }
          },
          { threshold: 0.3 }
        );
        io.observe(box);
      } else go();
    }
    render();
    {
      const t = $('#vsToggle'),
        o = $('#vsOut');
      const set = v => {
        o.hidden = !v;
        t.setAttribute('aria-expanded', v);
        t.firstChild.textContent = v ? 'Plegar la explicación ' : 'Ver la explicación ';
      };
      t.addEventListener('click', () => {
        const v = o.hidden;
        set(v);
        if (!v) $('#votos').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      o.insertAdjacentHTML(
        'beforeend',
        '<button type="button" class="pill foldbtn" id="vsFold2" style="margin-top:12px">Plegar la explicación ▴</button>'
      );
      $('#vsFold2').addEventListener('click', () => {
        set(false);
        $('#votos').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      if (location.hash === '#votos') set(true);
    }
  }

  {
    const box = $('#mxBox'),
      sc = $('#mxScroll');
    $('#mxN').textContent = COLS.length;
    $('#mxJump').innerHTML = COLS.map(
      (k, i) =>
        `<button class="pill" data-i="${i}"><i class="sw" style="background:${PARTIDOS[k].c}"></i>${PARTIDOS[k].n.split(' ')[0]}</button>`
    ).join('');
    const ths = () => [...$('#matrix').querySelectorAll('thead th.v')];
    const stick = () => $('#matrix').querySelector('thead th').offsetWidth;
    $('#mxJump').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const th = ths()[+b.dataset.i];
      sc.scrollTo({ left: th.offsetLeft - stick() - 8, behavior: 'smooth' });
      th.animate && th.animate([{ background: '#f4876b' }, { background: '#f6f2ec' }], { duration: 1400 });
    });
    const step = d => sc.scrollBy({ left: d * (sc.clientWidth - stick()) * 0.8, behavior: 'smooth' });
    $('#mxL').onclick = () => step(-1);
    $('#mxR').onclick = () => step(1);
    function upd() {
      const st = sc.scrollLeft < 4,
        en = sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 4;
      box.classList.toggle('at-start', st);
      box.classList.toggle('at-end', en);
      $('#matriz').classList.toggle('fitsall', st && en);
      const L = sc.scrollLeft + stick(),
        R = sc.scrollLeft + sc.clientWidth,
        vis = ths()
          .map((t, i) => [i, t.offsetLeft, t.offsetLeft + t.offsetWidth])
          .filter(([, a, b]) => a >= L - 2 && b <= R + 2)
          .map(x => x[0]);
      $('#mxPos').textContent = vis.length
        ? vis.length === COLS.length
          ? 'Se ven los ' + COLS.length + ' partidos.'
          : `Ves ${vis.length} de ${COLS.length} partidos (${vis.map(i => PARTIDOS[COLS[i]].n.split(' ')[0]).join(', ')}).${en ? '' : ' Desliza para ver el resto.'}`
        : '';
    }
    sc.addEventListener('scroll', upd, { passive: true });
    new ResizeObserver(upd).observe(sc);
    upd();
  }

  const TITLES = {
    inicio: 'Inicio',
    actualidad: 'Actualidad',
    votaciones: 'Votos',
    bolsillo: 'Tu bolsillo',
    entender: 'Entender',
    mas: 'Más',
  };
  const secs = [...document.querySelectorAll('section[data-screen]')];
  function route() {
    let id = (location.hash || '#inicio').slice(1);
    let target = document.getElementById(id);
    if (id.startsWith('t-')) {
      const tid = id.slice(2);
      if (TEMAS.some(t => t.id === tid)) {
        tsel = tid;
        $('#ttabs')
          .querySelectorAll('.pill')
          .forEach(c => c.setAttribute('aria-pressed', c.dataset.t === tid));
        renderTopic();
      }
      target = $('#ttabs') || document.getElementById('entender');
    }
    const det = target && target.closest ? target.closest('details') : null;
    if (det && !det.open) {
      det.open = true;
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.remove('flash');
        void target.offsetWidth;
        target.classList.add('flash');
      }, 150);
    }
    const hostSec = target && target.closest ? target.closest('section[data-screen]') : null;
    const scr = hostSec ? hostSec.dataset.screen : 'inicio';
    let first = true;
    secs.forEach(s => {
      const on = s.dataset.screen === scr;
      s.hidden = !on;
      s.classList.toggle('first', on && first);
      if (on) first = false;
    });
    document.querySelectorAll('.tabbar a').forEach(a => {
      const on = a.dataset.s === scr;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (scr === 'inicio') hemiReplay = true;
    {
      const t = $('#scrTitle');
      t.textContent = TITLES[scr];
      t.style.fontSize = '';
      requestAnimationFrame(() => {
        let f = parseFloat(getComputedStyle(t).fontSize);
        while (t.scrollWidth > t.clientWidth + 1 && f > 9) {
          f -= 0.5;
          t.style.fontSize = f + 'px';
        }
      });
    }
    document.title = TITLES[scr] + ' · Ojo al voto';
    const firstOfScreen = secs.find(s => s.dataset.screen === scr);
    requestAnimationFrame(() => {
      if (target && target !== firstOfScreen && !target.dataset.screen) target.scrollIntoView();
      else if (target && target !== firstOfScreen) target.scrollIntoView();
      else window.scrollTo(0, 0);
      drawCharts();
    });
  }
  addEventListener('hashchange', route);
  route();
  const ro = new ResizeObserver(() => drawCharts());
  ro.observe(document.body);

  {
    const nrm = s =>
      String(s)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[^a-z0-9 ]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    const STOP = new Set(
      'el la los las un una unos unas de del al a y o u e en con por para que es son se me te le les lo nos mi mis tu tus su sus como cual cuales cuando donde quien quienes hay ha han he muy mas pero si no ya esto esta este estos estas eso esa ese esos esas algo todo todos todas sobre entre hasta desde tiene tienen ser estar fue era sido hace dicen dice verdad cierto real realmente oido dicho pasa paso sabes puedes explicar explica quiero saber'.split(
        ' '
      )
    );
    const SHORT = new Set(['pp', 'cc', 'cs', 'iu', '29n', 'imv', 'smi', 'epa', 'iva', 'uco', 'ere', 'ley']);
    const stem = w => (w.length > 5 ? w.slice(0, 5) : w);
    const toks = s => [
      ...new Set(
        nrm(s)
          .split(' ')
          .filter(w => (w.length > 2 || SHORT.has(w) || /^\d{2}$/.test(w)) && !STOP.has(w))
          .map(stem)
      ),
    ];
    const strip = s =>
      String(s)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    const ALIAS = {
      pp: 'PP',
      popular: 'PP',
      populares: 'PP',
      feijoo: 'PP',
      psoe: 'PSOE',
      socialista: 'PSOE',
      socialistas: 'PSOE',
      vox: 'VOX',
      abascal: 'VOX',
      sumar: 'SUM',
      iu: 'SUM',
      podemos: 'POD',
      erc: 'ERC',
      junts: 'JUNTS',
      ciu: 'JUNTS',
      convergencia: 'JUNTS',
      bildu: 'BILDU',
      pnv: 'PNV',
      bng: 'BNG',
      cc: 'CC',
      coalicion: 'CC',
      upn: 'UPN',
      ciudadanos: 'CS',
      cs: 'CS',
    };
    const vlist = (l, v) =>
      COLS.filter(k => l.v[k] === v)
        .map(k => PARTIDOS[k].n)
        .join(', ') || 'ninguno';

    const CAND = [];
    FAQ.forEach(f => CAND.push({ t: f.t, keys: f.k, tt: toks(f.t), a: () => f.a, w: 1, faq: 1 }));
    BULOS_REDES.forEach(b =>
      CAND.push({
        t: `¿Es verdad «${strip(b.said)
          .replace(/^«|»\.?$/g, '')
          .slice(0, 70)}»?`,
        keys: [],
        tt: toks(b.said),
        a: () =>
          `**${strip(b.said)}**\n\n**Veredicto: ${b.v}.** ${strip(b.real)}\n\nVerificado por ${b.src[0]}. Más en [Bulos y datos falsos](#bulos).`,
        w: 1.5,
      })
    );
    VOTACIONES.forEach(l =>
      CAND.push({
        t: `¿Qué se votó en «${strip(l.t)}»?`,
        keys: [],
        tt: toks(l.t),
        area: toks(l.area),
        core: nrm(strip(l.t).replace(/\(.*?\)/g, '')),
        law: 1,
        a: () =>
          `**${strip(l.t)}**\n${fdate(l.d)} · Gobierno de ${l.gov} · Efecto: ${DIR[l.dir]}\n\n${strip(l.easy)}\n\n**Resultado:** ${strip(l.res)}\n- **Sí:** ${vlist(l, 'S')}\n- **No:** ${vlist(l, 'N')}\n- **Abstención:** ${vlist(l, 'A')}\n\n**Quien votó a favor decía:** ${strip(l.pro)}\n\n**Quien votó en contra decía:** ${strip(l.con)}\n\nMás en [Votaciones](#votaciones).`,
        w: 1.4,
      })
    );
    CASOS.forEach(c =>
      CAND.push({
        t: `¿Qué es el ${c.name}?`,
        keys: [c.name],
        tt: toks(c.name).map(x => x),
        strong: toks(c.name.replace(/^Caso /, '')),
        a: () =>
          `**${c.name}** (${c.lbl || (PARTIDOS[c.p] ? PARTIDOS[c.p].n : HLAB[c.p] || c.p)}, ${c.yrs})\n**Situación:** ${c.stx || STX[c.st]}${c.conf ? '' : ' — ⚠️ no está probado: es una causa abierta y puede acabar en absolución o archivo.'}\n\n${strip(c.what)}\n\n${strip(c.note)}\n\nMás en [Corrupción](#corrupcion).`,
        w: 1,
      })
    );
    const caseNames = CASOS.map(c => nrm(c.name));
    CONDENAS_HISTORICAS.filter(r => !caseNames.some(n => n.includes(nrm(r[1]).split(' ')[0]))).forEach(r =>
      CAND.push({
        t: `¿Qué fue el caso ${r[1]}?`,
        keys: [r[1]],
        tt: toks(r[1]),
        strong: toks(r[1]),
        a: () =>
          `**Caso ${r[1]}** (${HLAB[r[2]]}, destapado en ${r[0]})\n**Situación:** ${r[4] ? 'condena, con la firmeza por confirmar' : 'condena firme'}\n\n${strip(r[3])}\n\nMás en [Corrupción](#corrupcion).`,
        w: 1,
      })
    );
    BULOS_POLITICOS.forEach(b =>
      CAND.push({
        t: `¿Es verdad lo que dijo ${b.who}?`,
        keys: [b.who],
        tt: toks(b.said),
        strong: toks(b.who.split(',')[0]),
        a: () =>
          `**${b.who}** (${b.lbl || b.p.map(k => PARTIDOS[k].n).join(' y ')}, ${b.when}) dijo: ${strip(b.said)}\n\n**Veredicto: ${b.v}.** ${strip(b.real)}\n\nVerificado por ${b.src[0]}. Más en [Bulos y datos falsos](#bulos).`,
        w: 1,
      })
    );
    GLOSARIO.forEach(g =>
      CAND.push({
        t: `¿Qué significa «${g[0]}»?`,
        keys: [g[0]],
        tt: toks(g[0]),
        a: () => `**${g[0]}:** ${g[1]}\n\nMás palabras en el [Glosario](#glosario).`,
        w: 1.2,
      })
    );
    capE.forEach(([p, l]) =>
      l.forEach(n => {
        const city = n.replace(/\*|\s*\(.*\)/g, '').trim(),
          sub = (n.match(/\((.*)\)/) || [])[1];
        CAND.push({
          t: `¿Quién gobierna en ${city}?`,
          keys: [city],
          tt: toks(city),
          city: 1,
          a: () =>
            `En **${city}** gobierna ${p === 'Otros' ? 'una candidatura local' + (sub ? ' (' + sub + ')' : '') : 'el ' + p + (sub ? ' (' + sub + ')' : '')}. Tu ayuntamiento decide sobre vivienda pública municipal, pisos turísticos, autobuses o ayudas de urgencia. Las próximas municipales son el 23 de mayo de 2027.\n\nMás en [Ayuntamientos](#ayuntamientos).`,
          w: 1,
        });
      })
    );
    function partyAnswer(k) {
      const c = { uS: 0, uN: 0, uA: 0, dS: 0, dN: 0, dA: 0, n: 0 };
      for (const l of VOTACIONES) {
        const v = l.v[k];
        if (!v) continue;
        c.n++;
        if (l.dir === 'up') c['u' + v]++;
        if (l.dir === 'down') c['d' + v]++;
      }
      return `**${PARTIDOS[k].n}** en las ${VOTACIONES.length} votaciones de la web (tiene voto registrado en ${c.n}):\n- Medidas que **amplían** sueldos, pensiones o protección: ${c.uS} a favor, ${c.uN} en contra, ${c.uA} abstenciones.\n- Medidas que **recortan**: ${c.dS} a favor, ${c.dN} en contra, ${c.dA} abstenciones.\n\nOjo: esto no es una nota. Quien vota «No» a una medida puede hacerlo porque cree que a medio plazo cuesta empleo, porque el decreto mezclaba cosas o por competencias autonómicas. Lee los argumentos de cada votación en [Cada partido frente a cada votación](#matriz).\n\nPregúntame por una ley concreta, por ejemplo «¿qué votó el ${PARTIDOS[k].n.split(' ')[0]} en la reforma laboral?».`;
    }
    function score(c, qt, qn) {
      let s = 0,
        hit = 0;
      for (const k of c.keys) {
        const kn = nrm(k);
        if (!kn) continue;
        if (kn.includes(' ')) {
          if (qn.includes(' ' + kn + ' ')) {
            s += 4;
            hit++;
          } else {
            const kt = toks(kn);
            if (kt.length > 1 && kt.every(x => qt.includes(x))) {
              s += 3;
              hit++;
            }
          }
        } else if (qt.includes(stem(kn))) {
          s += 2.5;
          hit++;
        }
      }
      const ov = c.tt.filter(x => qt.includes(x));
      s += ov.length * c.w;
      if (c.strong && c.strong.some(x => x.length > 3 && qt.includes(x))) s += 3;
      if (c.law) {
        const yr = ov.filter(x => /^\d{4}$/.test(x)).length;
        s += yr * 1.5 + c.area.filter(x => qt.includes(x)).length * 0.5;
        if (c.core && qn.includes(' ' + c.core + ' ')) s += 3;
        if (ov.length < 2) s = 0;
        else s += 1.5;
      }
      if (c.faq && !hit && ov.length < 2) s = 0;
      if (c.city) s *= 1.6;
      return s;
    }
    function answer(q) {
      const qn = ' ' + nrm(q) + ' ',
        qt = toks(q);
      const party = Object.keys(ALIAS).find(a => qn.includes(' ' + a + ' '));
      const ranked = CAND.map(c => ({ c, s: score(c, qt, qn) }))
        .filter(x => x.s > 0)
        .sort((a, b) => b.s - a.s);
      const best = ranked[0];
      if (best && best.c.law && party && best.s >= 4) {
        const l = VOTACIONES.find(x => best.c.t.includes(strip(x.t)));
        const k = ALIAS[party];
        const v = l && l.v[k];
        return {
          a:
            `En **${strip(l.t)}** (${fdate(l.d)}), ${PARTIDOS[k].n} votó **${v ? VT[v] : 'sin dato (no tenía escaños o no consta)'}**.\n\n` +
            best.c.a(),
          rel: ranked
            .slice(1, 4)
            .filter(x => x.s >= 4)
            .map(x => x.c),
        };
      }
      if (party && (!best || best.s < 5) && /vot|apoy|defiend|hace|hech/.test(qn))
        return { a: partyAnswer(ALIAS[party]), rel: [] };
      if (best && best.s >= 4)
        return {
          a: best.c.a(),
          rel: ranked
            .slice(1, 6)
            .filter(x => x.s >= Math.max(3.5, best.s * 0.55) && x.c.t !== best.c.t)
            .slice(0, 3)
            .map(x => x.c),
        };
      return {
        a: null,
        rel: ranked
          .slice(0, 3)
          .filter(x => x.s >= 2)
          .map(x => x.c),
      };
    }
    function fallback(q, rel) {
      const qt = toks(q);
      const secs = [...document.querySelectorAll('section[data-screen]')]
        .map(s => {
          const tx = nrm(s.textContent);
          return { s, n: qt.filter(t => tx.includes(t)).length };
        })
        .filter(x => x.n >= Math.min(2, qt.length) && x.n > 0)
        .sort((a, b) => b.n - a.n)
        .slice(0, 2);
      const names = {
        actualidad: 'Actualidad',
        inicio: 'Inicio',
        queviene: 'Tras el 29N',
        cambios: 'Qué cambia tras el 29N',
        votos: 'Votos y escaños',
        votaciones: 'Votaciones',
        matriz: 'Cada partido frente a cada votación',
        corrupcion: 'Corrupción',
        bulos: 'Bulos y datos falsos',
        bolsillo: 'Tu bolsillo',
        entender: 'Entender',
        ayuntamientos: 'Ayuntamientos',
        glosario: 'Glosario',
        fuentes: 'Método y fuentes',
      };
      return `No tengo una respuesta comprobada para eso, y **prefiero no inventármela**.\n\n${secs.length ? 'Puede que encuentres algo aquí: ' + secs.map(x => `[${names[x.s.id] || x.s.id}](#${x.s.id})`).join(' · ') + '.\n\n' : ''}Prueba con otras palabras (por ejemplo: «paguita», «alquiler», «okupas», «corrupción», «reforma laboral») o pregunta a un verificador como Maldita (WhatsApp +34 644 229 319).`;
    }

    const box = $('#chat'),
      log = $('#chatLog'),
      inp = $('#chatIn'),
      send = $('#chatSend');
    const escH = s =>
      s.replace(
        /[&<>"']/g,
        c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
      );
    const IDS = [
      'actualidad',
      'inicio',
      'queviene',
      'cambios',
      'votos',
      'votaciones',
      'matriz',
      'corrupcion',
      'bulos',
      'bolsillo',
      'entender',
      'ayuntamientos',
      'glosario',
      'fuentes',
    ];
    function fmt(t) {
      let h = escH(t);
      h = h.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
      h = h.replace(/\[([^\]]{1,80})\]\(#([a-z-]+)\)/g, (m, a, id) =>
        IDS.includes(id) || (id.startsWith('t-') && TEMAS.some(t => 't-' + t.id === id))
          ? `<a href="#${id}" class="chatlink">${a}</a>`
          : a
      );
      return h
        .split(/\n{2,}/)
        .map(p => '<p>' + p.replace(/\n/g, '<br>') + '</p>')
        .join('');
    }
    function add(who, html, raw) {
      const d = document.createElement('div');
      d.className = 'msg ' + who;
      if (raw) d.innerHTML = html;
      else d.textContent = html;
      log.appendChild(d);
      log.scrollTop = log.scrollHeight;
      return d;
    }
    $('#chatSug').hidden = true;
    $('#chatSug').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b) ask(SUGERENCIAS[+b.dataset.i]);
    });
    $('#chatForm').addEventListener('submit', e => {
      e.preventDefault();
      const q = inp.value.trim();
      if (q) ask(q);
    });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        $('#chatForm').requestSubmit();
      }
    });
    let busy = false,
      shown = [];

    const byT = t => {
      const c = CAND.find(x => x.t === t);
      return c ? c.a() : '';
    };
    const Q = (l, t) => ({ l, a: () => byT(t || l) });
    const QL = (l, frag) => ({
      l,
      a: () => {
        const c = CAND.find(x => x.law && x.t.includes(frag));
        return c ? c.a() : '';
      },
    });
    const QC = (l, name) => ({ l, a: () => byT(`¿Qué es el ${name}?`) || byT(`¿Qué fue el caso ${name}?`) });
    const QP = k => ({ l: `¿Qué ha votado ${PARTIDOS[k].n.split(' ')[0]}?`, a: () => partyAnswer(k) });
    const QY = c => ({ l: c, a: () => byT(`¿Quién gobierna en ${c}?`) });
    const MENU = [
      {
        l: '🏠 Vivienda y alquiler',
        q: [
          Q('¿Por qué está tan cara la vivienda?'),
          Q('¿La especulación y los fondos buitre suben los precios?'),
          Q('¿Por qué sube tanto el alquiler?'),
          Q('¿Hay muchas viviendas vacías?'),
          Q('¿La inmigración es la culpable de que la vivienda esté tan cara?'),
          Q('¿Qué es la «prioridad nacional»?'),
          QL('¿Qué se votó en la Ley de Vivienda?', 'Ley de Vivienda (Ley 12/2023)'),
        ],
      },
      {
        l: '🔑 Okupación e impagos',
        q: [
          Q('¿Me pueden okupar la casa si me voy de vacaciones?'),
          Q('¿Puede tardar dos años echar a un okupa?'),
          Q('Mi inquilino no paga, ¿qué puedo hacer?'),
          Q('¿Qué es el «escudo social» o la moratoria de desahucios?'),
          QL(
            '¿Qué se votó en los juicios rápidos contra la okupación?',
            'Juicios rápidos contra la okupación'
          ),
        ],
      },
      {
        l: '🌍 Inmigración',
        q: [
          Q('¿Dan una paguita a los inmigrantes que llegan en patera?'),
          Q('¿Les dan papeles nada más llegar?'),
          Q('¿Los inmigrantes reciben ayudas antes que los españoles?'),
          Q('¿Los inmigrantes nos quitan el trabajo o bajan los sueldos?'),
          Q('¿Obligan a los niños a comer halal en el colegio?'),
          Q('¿Pueden votar los inmigrantes regularizados?'),
          Q('¿Qué es la «prioridad nacional»?'),
        ],
      },
      {
        l: '💶 Sueldo, paro y pensiones',
        q: [
          Q('¿Cuánto es el salario mínimo?'),
          Q('¿Cómo están el paro y la pobreza?'),
          Q('¿Qué ha pasado con las pensiones?'),
          QL('¿Qué se votó en la reforma laboral de 2021?', 'Reforma laboral de 2021'),
          QL('¿Qué se votó en la jornada de 37,5 horas?', 'Jornada de 37,5 horas'),
          QL('¿Qué se votó en el Ingreso Mínimo Vital?', 'Ingreso Mínimo Vital'),
        ],
      },
      {
        l: '🗳️ Qué votó cada partido',
        q: [
          ...['PSOE', 'PP', 'VOX', 'SUM', 'POD', 'JUNTS', 'ERC', 'PNV', 'BILDU'].map(QP),
          QL('Reforma laboral de 2012', 'Reforma laboral de 2012'),
          QL('Recortes de 2012: IVA y paga extra', 'Recortes de 2012'),
        ],
      },
      {
        l: '⚖️ Corrupción',
        q: [
          Q('¿Qué partido es el más corrupto?'),
          QC('Caso Koldo / Ábalos', 'Caso Koldo / Ábalos'),
          QC('Gürtel', 'Gürtel'),
          QC('Caja B del PP', 'Caja B del PP (sede de Génova)'),
          QC('ERE de Andalucía', 'ERE de Andalucía'),
          QC('Caso Palau', 'Caso Palau'),
          Q('¿El caso de Begoña Gómez está probado?'),
        ],
      },
      {
        l: '🚨 Bulos',
        q: [
          Q('¿Ha dicho Feijóo que nunca prometió el millón de viviendas?'),
          Q('¿Se reunió Feijóo con el fiscal Luzón para imputar a Zapatero?'),
          Q('¿Dan una paguita a los inmigrantes que llegan en patera?'),
          Q('¿Obligan a los niños a comer halal en el colegio?'),
          Q('¿Los inmigrantes reciben ayudas antes que los españoles?'),
          {
            l: '¿La UCO ha detenido a Sánchez?',
            a: () => {
              const c = CAND.find(x => x.t.includes('UCO ha detenido'));
              return c ? c.a() : '';
            },
          },
          Q('¿Cómo sé si un mensaje es un bulo?'),
        ],
      },
      {
        l: '🧭 Tras el 29N: qué cambia',
        q: [
          Q('¿Qué va a cambiar tras el 29N?'),
          Q('¿Hubo pucherazo en el voto del extranjero el 29N?'),
          Q('¿Pueden derogar la Ley de Memoria Democrática?'),
          Q('¿Va a haber un ICE como en Estados Unidos?'),
          Q('¿Me pueden quitar los papeles de la regularización?'),
          Q('¿Me pueden quitar la nacionalidad de la Ley de Nietos?'),
        ],
      },
      {
        l: '📊 Elecciones del 29N',
        q: [
          Q('¿Quién ha ganado las elecciones del 29N?'),
          Q('¿Ganó la izquierda en votos?', '¿Ganó la izquierda en votos el 29N?'),
          Q('¿Qué ha prometido el PP?'),
          Q('¿Qué ha prometido Vox?'),
          Q('¿Qué es la «prioridad nacional»?'),
          Q('¿A quién debería votar?'),
          Q('¿La web es de izquierdas o de algún partido?'),
        ],
      },
      {
        l: '🏙️ Quién gobierna mi ciudad',
        q: [
          'Madrid',
          'Barcelona',
          'Valencia',
          'Sevilla',
          'Zaragoza',
          'Málaga',
          'Bilbao',
          'Palma',
          'Las Palmas',
          'Murcia',
        ].map(QY),
        note: '¿No sale la tuya? Están todas las capitales en «Más → Ayuntamientos».',
      },
    ];
    function chips(intro, items) {
      const w = document.createElement('div');
      w.className = 'msg bot relq';
      const s = document.createElement('span');
      s.textContent = intro;
      w.appendChild(s);
      items.forEach(it => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'pill' + (it.home ? ' home' : '');
        b.textContent = it.l;
        b.onclick = () => {
          if (busy) return;
          w.querySelectorAll('button').forEach(x => (x.disabled = true));
          b.classList.add('picked');
          it.f();
        };
        w.appendChild(b);
      });
      log.appendChild(w);
    }
    FAQ.filter(f => f.menu).forEach(f => {
      let grupo = MENU.find(m => m.l === f.menu);
      if (!grupo) MENU.push((grupo = { l: f.menu, q: [] }));
      if (!grupo.q.some(x => x.l === f.t)) grupo.q.push(Q(f.t));
    });
    const HOME = {
      l: '↩ Otros temas',
      home: 1,
      f: () => {
        add('me', 'Otros temas');
        say('¿De qué más quieres saber?', () => menu(true));
      },
    };
    function say(text, after) {
      busy = true;
      send.disabled = true;
      const d = add('bot', '…');
      d.classList.add('wait');
      setTimeout(() => {
        d.classList.remove('wait');
        d.innerHTML = fmt(text);
        after && after();
        const me = d.previousElementSibling;
        log.scrollTo({
          top: Math.max(0, (me && me.classList.contains('me') ? me : d).offsetTop - log.offsetTop - 10),
          behavior: 'smooth',
        });
        busy = false;
        send.disabled = false;
      }, 350);
    }
    function menu(silent) {
      chips(
        silent ? 'Elige un tema:' : '¿De qué quieres saber? Elige un tema:',
        MENU.map(m => ({ l: m.l, f: () => openTopic(m) }))
      );
    }
    function openTopic(m) {
      add('me', m.l);
      m.done = m.done || [];
      say(m.note ? 'Elige una opción. ' + m.note : 'Elige una pregunta:', () => topicChips(m));
    }
    function topicChips(m, intro) {
      const rest = m.q.filter(x => !m.done.includes(x.l));
      chips(intro || 'Elige una pregunta:', [...rest.map(x => ({ l: x.l, f: () => pick(m, x) })), HOME]);
    }
    function pick(m, x) {
      add('me', x.l);
      m.done.push(x.l);
      const t = x.a() || fallback(x.l, []);
      say(t, () => {
        const rest = m.q.filter(y => !m.done.includes(y.l));
        rest.length ? topicChips(m, 'Sigue con:') : chips('Ya has visto todo este tema.', [HOME]);
      });
    }
    function relChips(rel) {
      const items = (rel || []).map(c => ({
        l: c.t,
        f: () => {
          add('me', c.t);
          say(c.a(), () => chips('¿Algo más?', [HOME]));
        },
      }));
      items.push(HOME);
      chips(rel && rel.length ? 'Quizá te interesa:' : '¿Seguimos?', items);
    }
    function reply(text, rel) {
      say(text, () => relChips(rel));
    }
    function ask(q) {
      if (busy) return;
      busy = true;
      send.disabled = true;
      inp.value = '';
      $('#chatSug').hidden = true;
      add('me', q);
      let r;
      try {
        r = answer(q);
      } catch (e) {
        r = { a: null, rel: [] };
      }
      reply(r.a || fallback(q, r.rel), r.a ? r.rel : r.rel);
    }

    let menuShown = false;
    function open() {
      box.hidden = false;
      document.body.classList.add('chatopen');
      if (!menuShown) {
        menuShown = true;
        menu();
      }
      if (matchMedia('(hover:hover)').matches) setTimeout(() => inp.focus(), 50);
    }
    function close() {
      box.hidden = true;
      document.body.classList.remove('chatopen');
      $('#askBtn').focus();
    }
    $('#askBtn').onclick = open;
    $('#chatX').onclick = close;
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && !box.hidden) close();
    });
    log.addEventListener('click', e => {
      if (e.target.closest('a[href^="#"]')) close();
    });
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-openchat]');
      if (a) {
        e.preventDefault();
        open();
      }
    });
  }

  {
    const btn = $('#themeBtn'),
      root = document.documentElement,
      meta = document.querySelector('meta[name=theme-color]');
    const apply = d => {
      if (d) root.dataset.theme = 'dark';
      else delete root.dataset.theme;
      btn.setAttribute('aria-pressed', d);
      btn.setAttribute('aria-label', d ? 'Volver al modo claro' : 'Activar modo oscuro');
      meta && meta.setAttribute('content', d ? '#111113' : '#ecebe6');
    };
    apply(root.dataset.theme === 'dark');
    btn.addEventListener('click', () => {
      const d = root.dataset.theme !== 'dark';
      apply(d);
      try {
        localStorage.setItem('oav-theme', d ? 'dark' : 'light');
      } catch (e) {}
    });
  }

  {
    const KEY = 'oav-alertas-vistas';
    const avisosVigentes = vigentes(AVISOS);
    let seen = [];
    try {
      seen = JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch (e) {}
    const btn = $('#alertBtn'),
      panel = $('#alertPanel'),
      badge = $('#alertBadge');
    const unseen = () => avisosVigentes.filter(a => !seen.includes(a.id)).length;
    function paint() {
      const n = unseen();
      badge.hidden = !n;
      badge.textContent = n;
      btn.classList.toggle('new', n > 0);
      btn.setAttribute(
        'aria-label',
        n ? `Alerta de bulos: ${n} nuevo${n > 1 ? 's' : ''}` : 'Alerta de bulos'
      );
    }
    $('#alertList').innerHTML = avisosVigentes
      .map(
        a =>
          `<a class="apitem${seen.includes(a.id) ? '' : ' unread'}" href="${a.href || '#bulos'}" data-anchor="${a.anchor}"><span class="apdate">${fdate(a.date)}${seen.includes(a.id) ? '' : ' · <b>Nuevo</b>'}</span><span class="apsaid">${a.said}</span><span class="st ${a.cls || vcls(a.v)}">${a.v}</span><span class="apmore">${a.href && a.href !== '#' + a.anchor ? 'Leer la sección →' : 'Ver la explicación →'}</span></a>`
      )
      .join('');
    const close = () => {
      panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    };
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (open) {
        seen = [...new Set([...seen, ...avisosVigentes.map(a => a.id)])];
        try {
          localStorage.setItem(KEY, JSON.stringify(seen));
        } catch (e) {}
        paint();
      }
    });
    $('#alertX').onclick = close;
    document.addEventListener('click', e => {
      if (!panel.hidden && !panel.contains(e.target) && e.target !== btn) close();
    });
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && !panel.hidden) {
        close();
        btn.focus();
      }
    });
    panel.addEventListener('click', e => {
      const a = e.target.closest('[data-anchor]');
      close();
      if (!a) return;
      setTimeout(() => {
        const el = document.getElementById(a.dataset.anchor);
        if (el) {
          el.scrollIntoView({
            behavior: 'smooth',
            block: el.offsetHeight > innerHeight * 0.7 ? 'start' : 'center',
          });
          el.classList.remove('flash');
          void el.offsetWidth;
          el.classList.add('flash');
        }
      }, 450);
    });
    paint();
  }
}
