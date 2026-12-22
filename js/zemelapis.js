/* Žemėlapis drobėje: Merkatoriaus projekcija, pasaulio vienetas = 1/20 ilgumos laipsnio nuo 3° r. ilg. */
(() => {
  const merc = la => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) * 180 / Math.PI;
  const M60 = merc(60);
  const proj = ([lo, la]) => [(lo - 3) * 20, (M60 - merc(la)) * 20];
  const SP = { jura: '#a9c4b8', banga: '#7fa497', zeme: '#f4ecdb', rasalas: '#16232b', blankus: '#5a6064', cinoberis: '#b8241a' };

  const kelias2d = (rinkinys, uzdaryti) => {
    const p = new Path2D();
    for (const r of rinkinys) {
      let x = r[0], y = r[1]; p.moveTo(x / 100, y / 100);
      for (let i = 2; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; p.lineTo(x / 100, y / 100); }
      if (uzdaryti) p.closePath();
    }
    return p;
  };
  const GEO2 = { ezerai: kelias2d(GEO.lakes, 1), upes: kelias2d(GEO.rivers) };
  const taskai = rinkinys => rinkinys.map(r => {
    const t = new Float32Array(r.length); let x = 0, y = 0;
    for (let i = 0; i < r.length; i += 2) { t[i] = (x += r[i]) / 100; t[i + 1] = (y += r[i + 1]) / 100; }
    return t;
  });
  const KRANTAI = { hi: taskai(GEO.hi), lo: taskai(GEO.lo) };
  // Pakrantė ekrano taškais: praleidžia tai, kas už kadro ar smulkiau nei taškas, kad animacija būtų sklandi
  const krantas = (ziedai, { v, w, h }) => {
    const p = new Path2D(), m = v.m, dx = w / 2 - v.x * m, dy = h / 2 - v.y * m, K = 24;
    for (const t of ziedai) {
      let lx, ly, lk = 0, X, Y, pk = 0, laukia = false, yra = false;
      for (let i = 0; i < t.length; i += 2) {
        const x = t[i] * m + dx, y = t[i + 1] * m + dy, k = (x < -K ? 1 : x > w + K ? 2 : 0) | (y < -K ? 4 : y > h + K ? 8 : 0);
        if (yra) {
          if ((k & lk & (laukia ? pk : 15)) || (!k && !lk && Math.abs(x - lx) + Math.abs(y - ly) < 1.1)) { X = x; Y = y; pk = k; laukia = true; continue; }
          if (laukia && (pk || k || lk)) p.lineTo(X, Y);
          p.lineTo(x, y);
        } else { p.moveTo(x, y); yra = true; }
        lx = x; ly = y; lk = k; laukia = false;
      }
      if (laukia) p.lineTo(X, Y); // be paskutinio taško žiedas užsidarytų skersai kadro
      p.closePath();
    }
    return p;
  };

  const VANDENYS = [['Viduržemio jūra', [[18.6, 33.35], [18.6, 32.6], [18.5, 34.6], [30, 33.4]], 0, 0], ['Adrijos jūra', 15.6, 42.75, 1.6], ['Baltijos jūra', 19.2, 56, 0], ['Juodoji jūra', 34, 43.3, 0], ['Egėjo jūra', 25, 38.9, 2], ['Raudonoji jūra', 36.6, 25, 0], ['Negyvoji jūra', 35.46, 31.45, 60], ['Galilėjos ež.', 35.6, 32.83, 60]];
  // mn, mx – masteliai, kuriais užrašas rodomas; kelios vietos – atsarginės, jei pirmoji užimta
  const SALYS = [['Lombardija', [[10.45, 45.88], [9.9, 44.75]], 0, 3], ['Abiejų Tautų Respublika', [[23.4, 51.7], [24.5, 51], [22.5, 52.4], [26, 50.5]], 0, 0, 1.7], ['Lietuvos Didžioji Kunigaikštystė', [[27.4, 54.3], [26.4, 54.15], [27, 52.4]], 0, 1.7], ['Lenkijos Karalystė', [[20, 51.7], [19.4, 51.2], [22.5, 51]], 0, 1.7], ['Osmanų imperija', [[33.8, 39.1], [33, 38.7], [32.2, 39.6], [31.5, 39]], 0], ['Egiptas', 29.4, 28.7], ['Šventoji Romos imperija', 11.5, 50.2], ['Neapolio karalystė', 15.3, 40.6, 3]];
  const VIETOS = [['Vilnius', 25.28, 54.69, 0], ['Gardinas', 23.83, 53.68, 2.5], ['Krokuva', 19.94, 50.06, 0], ['Viena', 16.37, 48.21, 0], ['Insbrukas', 11.4, 47.27, 3], ['Verona', 10.99, 45.44, 2.5, 1], ['Roma', 12.48, 41.9, 0], ['Konstantinopolis', 28.97, 41.01, 0], ['Otrantas', 18.49, 40.15, 4], ['Famagusta', 33.94, 35.12, 8], ['Limasolis', 33.04, 34.68, 8], ['Larnaka', 33.62, 34.92, 8], ['Beirutas', 35.5, 33.89, 10], ['Ramla', 34.87, 31.93, 14], ['Nablusas', 35.26, 32.21, 12], ['Dženinas', 35.3, 32.46, 16], ['Taboras', 35.39, 32.69, 16], ['Betsaida', 35.55, 32.89, 16], ['Jerichas', 35.45, 31.86, 22], ['Mar Saba', 35.33, 31.705, 26], ['Betliejus', 35.2, 31.7, 26], ['Rozeta', 30.42, 31.4, 8], ['Sitija', 26.1, 35.2, 8], ['Retimnas', 24.47, 35.37, 9], ['Chanija', 24.02, 35.51, 7], ['Zadaras', 15.22, 44.12, 6], ['Salis', 15.16, 43.94, 10], ['Porečas', 13.59, 45.23, 7], ['Lečė', 18.17, 40.35, 9], ['Barleta', 16.28, 41.32, 8], ['Peskara', 14.21, 42.46, 8], ['Loretas', 13.61, 43.44, 9], ['Ravena', 12.2, 44.42, 7], ['Ferara', 11.62, 44.84, 7], ['Ehdenas', 35.97, 34.31, 18], ['Karpatas', 27.15, 35.55, 6], ['Rodas', 28.1, 36.2, 6], ['Fanas', 19.4, 39.85, 9]];

  // Glotni kreivė per tarpinius taškus (Catmull–Rom)
  const glotninti = t => {
    if (t.length < 3) return t;
    const o = [];
    for (let i = 0; i < t.length - 1; i++) {
      const a = t[i - 1] || t[i], b = t[i], c = t[i + 1], d = t[i + 2] || c;
      for (let k = 0; k < 14; k++) {
        const u = k / 14, u2 = u * u, u3 = u2 * u;
        const f = j => b[j] + .5 * .8 * (u * (c[j] - a[j]) + u2 * (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * 1 + u3 * (3 * b[j] - a[j] - 3 * c[j] + d[j])) + (1 - .8) * (c[j] - b[j]) * (3 * u2 - 2 * u3);
        o.push([f(0), f(1)]);
      }
    }
    o.push(t[t.length - 1]);
    return o;
  };
  const vieta = s => proj(s.vieta || s.c);
  const ATKARPOS = STOTYS.slice(1).map((s, i) => {
    const t = [vieta(STOTYS[i]), ...(s.kelias || []).map(proj), vieta(s)].filter((p, k, a) => !k || Math.hypot(p[0] - a[k - 1][0], p[1] - a[k - 1][1]) > 1e-3);
    const pts = glotninti(t), ilg = [0];
    for (let k = 1; k < pts.length; k++) ilg.push(ilg[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    return { pts, ilg, viso: ilg[ilg.length - 1], ap: s.ap };
  });
  const taske = p => {
    p = Math.max(0, p); const i = Math.min(Math.floor(p), ATKARPOS.length - 1), f = p - i, a = ATKARPOS[i];
    if (!a.viso) return a.pts[0];
    const L = f * a.viso; let k = 1; while (k < a.ilg.length - 1 && a.ilg[k] < L) k++;
    const u = (L - a.ilg[k - 1]) / (a.ilg[k] - a.ilg[k - 1] || 1), A = a.pts[k - 1], B = a.pts[k];
    return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u];
  };

  class Zemelapis {
    constructor(drobe, { zenklai = true } = {}) {
      this.d = drobe; this.x = drobe.getContext('2d'); this.zenklai = zenklai;
      this.v = { x: 420, y: 560, m: 1 }; this.p = 0; this.akt = 0; this.pvz = null; this.eile = 0;
      new ResizeObserver(() => { this.dydis(); this.kaiDydis && this.kaiDydis(); this.piesti(); }).observe(drobe);
      this.dydis();
      document.fonts.ready.then(() => this.piesti());
    }
    dydis() {
      const r = this.d.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2);
      this.w = r.width; this.h = r.height; this.k = k;
      this.d.width = Math.round(r.width * k); this.d.height = Math.round(r.height * k);
    }
    i(pt) { return [(pt[0] - this.v.x) * this.v.m + this.w / 2, (pt[1] - this.v.y) * this.v.m + this.h / 2]; }
    is(px, py) { return [(px - this.w / 2) / this.v.m + this.v.x, (py - this.h / 2) / this.v.m + this.v.y]; }
    stotiesVaizdas(s) {
      const [x, y] = proj(s.c), sp = s.z * 20;
      return { x, y, m: Math.min(this.w / sp, this.h / (sp * .8)) };
    }
    viso(par = [0, 0, 0, 0]) { // viršus, dešinė, apačia, kairė (px)
      let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
      for (const s of ATKARPOS) for (const [x, y] of s.pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
      const W = this.w - par[1] - par[3], H = this.h - par[0] - par[2], m = Math.min(W / (c - a), H / (d - b));
      return { m, x: (a + c) / 2 - (par[3] - par[1]) / 2 / m, y: (b + d) / 2 - (par[0] - par[2]) / 2 / m };
    }
    piesti() { if (!this.eile) this.eile = requestAnimationFrame(() => { this.eile = 0; this._piesti(); }); }
    _piesti() {
      const { x: c, v, w, h, k } = this; if (!w) return;
      const pasaulis = () => c.setTransform(k * v.m, 0, 0, k * v.m, k * (w / 2 - v.x * v.m), k * (h / 2 - v.y * v.m));
      const ekranas = () => c.setTransform(k, 0, 0, k, 0, 0);
      ekranas(); c.fillStyle = SP.jura; c.fillRect(0, 0, w, h);
      // Vėjų rožės spinduliai, kaip portolanuose
      const [rx, ry] = this.i(proj([18.6, 35.2]));
      c.strokeStyle = 'rgba(22,35,43,.13)'; c.lineWidth = 1; c.beginPath();
      for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16; c.moveTo(rx, ry); c.lineTo(rx + Math.cos(a) * 9000, ry + Math.sin(a) * 9000); }
      c.stroke();
      const Z = krantas(v.m > 2.2 ? KRANTAI.hi : KRANTAI.lo, this), px = 1 / v.m;
      c.lineJoin = 'round'; c.lineCap = 'round';
      // Pakrantės bangelės, kaip vario raižiniuose
      for (const [pl, sp] of [[19, 'rgba(93,135,123,.35)'], [17.6, SP.jura], [12, 'rgba(93,135,123,.6)'], [10.4, SP.jura], [6, SP.banga], [4.2, SP.jura]]) { c.strokeStyle = sp; c.lineWidth = pl * Math.min(1, .35 + v.m * .5); c.stroke(Z); }
      c.fillStyle = SP.zeme; c.fill(Z);
      c.strokeStyle = SP.rasalas; c.lineWidth = 1.1; c.stroke(Z); pasaulis();
      c.strokeStyle = SP.banga; c.lineWidth = Math.min(2.2, .7 + v.m * .12) * px; c.stroke(GEO2.upes);
      c.fillStyle = SP.jura; c.fill(GEO2.ezerai); c.strokeStyle = SP.rasalas; c.lineWidth = .7 * px; c.stroke(GEO2.ezerai);
      // Vėjų rožė spindulių centre
      ekranas(); const R = Math.min(46, Math.max(17, 24 * Math.sqrt(v.m)));
      c.lineWidth = 1; c.strokeStyle = SP.rasalas; c.fillStyle = SP.jura; c.beginPath(); c.arc(rx, ry, R * .62, 0, 7); c.fill(); c.stroke();
      for (const [pr, ilg] of [[Math.PI / 4, .7], [0, 1]]) for (let i = 0; i < 4; i++) for (const s of [1, -1]) {
        const a = pr + i * Math.PI / 2, q = a + s * Math.PI / 4;
        c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + Math.sin(a) * R * ilg, ry - Math.cos(a) * R * ilg); c.lineTo(rx + Math.sin(q) * R * .24, ry - Math.cos(q) * R * .24); c.closePath();
        c.fillStyle = s > 0 ? SP.rasalas : SP.zeme; c.fill(); c.stroke();
      }
      pasaulis();
      // Kelias: visas – blankus, nueitas – cinoberis
      const linija = (iki, sp, pl, br) => {
        c.strokeStyle = sp; c.lineWidth = pl * px;
        ATKARPOS.forEach((a, i) => {
          if (iki <= i || !a.viso) return;
          c.setLineDash((br || (a.ap && [7, 6]) || []).map(z => z * px)); c.beginPath();
          const L = Math.min(1, iki - i) * a.viso; c.moveTo(...a.pts[0]);
          for (let j = 1; j < a.pts.length; j++) { if (a.ilg[j] > L) break; c.lineTo(...a.pts[j]); }
          c.lineTo(...taske(Math.min(iki, i + 1 - 1e-9))); c.stroke();
        });
        c.setLineDash([]);
      };
      if (this.zenklai) linija(99, 'rgba(22,35,43,.5)', 1.2, [1.5, 5]);
      linija(this.p, SP.zeme, 5.5); linija(this.p, SP.cinoberis, 2.8);
      ekranas();
      this.uzrasai(c);
      const [mx, my] = this.i(taske(this.p));
      const [jx, jy] = this.i(proj([35.23, 31.78]));
      if (Math.hypot(mx - jx, my - jy) < 7) { this.kryzius(jx, jy, 15); return; }
      c.beginPath(); c.arc(mx, my, 8.5, 0, 7); c.fillStyle = SP.zeme; c.fill();
      c.beginPath(); c.arc(mx, my, 6, 0, 7); c.fillStyle = SP.cinoberis; c.fill();
      c.lineWidth = 1.2; c.strokeStyle = SP.rasalas; c.beginPath(); c.arc(mx, my, 8.5, 0, 7); c.stroke();
    }
    kryzius(x, y, r) {
      const c = this.x; c.fillStyle = SP.zeme; c.beginPath(); c.arc(x, y, r * 1.45, 0, 7); c.fill();
      c.fillStyle = SP.cinoberis; const s = r * .24;
      c.fillRect(x - s / 2, y - r, s, 2 * r); c.fillRect(x - r, y - s / 2, 2 * r, s);
      for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) a ? c.fillRect(x + a * r - s / 2, y - r * .38, s, r * .76) : c.fillRect(x - r * .38, y + b * r - s / 2, r * .76, s);
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const X = x + a * r * .56, Y = y + b * r * .56, q = r * .2; c.fillRect(X - q, Y - s * .3, 2 * q, s * .6); c.fillRect(X - s * .3, Y - q, s * .6, 2 * q); }
    }
    uzrasai(c) {
      const uzimta = [], { w, h, v } = this, mazas = w < 560;
      const telpa = b => b[0] > 4 && b[1] > 4 && b[2] < w - 4 && b[3] < h - 4 && !uzimta.some(u => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]);
      const tekstas = (t, x, y, sriftas, sp, dydis, apacioje, halo = SP.zeme) => {
        c.font = sriftas; const W = c.measureText(t).width, tarp = dydis > 19 ? 24 : 11;
        for (const [ax, ay] of [...(apacioje ? [[-W / 2, dydis * .95]] : []), [tarp, 0], [-tarp - W, 0], [-W / 2, -dydis * .95], [-W / 2, dydis * .95], [-W * .25, dydis * 1.1]]) {
          const b = [x + ax - 2, y + ay - dydis * .55, x + ax + W + 2, y + ay + dydis * .55];
          if (!telpa(b)) continue;
          uzimta.push(b); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = halo; c.strokeText(t, x + ax, y + ay); c.fillStyle = sp; c.fillText(t, x + ax, y + ay); return true;
        }
      };
      c.lineJoin = 'round';
      const [zx, zy] = this.i(taske(this.p)); const J = this.i(proj([35.23, 31.78])), zr = Math.hypot(zx - J[0], zy - J[1]) < 7 ? 20 : 9;
      uzimta.push([zx - zr, zy - zr, zx + zr, zy + zr]); const jr = v.m > 14 ? 11 : 9;
      this.kryzius(...J, jr);
      { const [rx, ry] = this.i(proj([18.6, 35.2])), R = Math.min(46, Math.max(17, 24 * Math.sqrt(v.m))); uzimta.push([rx - R, ry - R, rx + R, ry + R]); }
      this.taskai = [];
      const buvo = new Set(), pagrindines = !this.zenklai && mazas && new Set(['isvykimas', 'venecija', 'zantas', 'kreta', 'jeruzale', 'kairas', 'aleksandrija', 'baris']);
      for (const s of STOTYS) { const [x, y] = this.i(vieta(s)); uzimta.push([x - 4, y - 4, x + 4, y + 4]); }
      const eile = STOTYS.map((s, i) => [s, i]).sort((a, b) => (b[1] === this.akt) - (a[1] === this.akt) || (b[0].id === 'jeruzale') - (a[0].id === 'jeruzale'));
      for (const [s, i] of eile) {
        const [x, y] = this.i(vieta(s)); if (x < -20 || y < -20 || x > w + 20 || y > h + 20) continue;
        this.taskai.push([x, y, i]);
        const rakt = Math.round(x) + ':' + Math.round(y); const pirmas = !buvo.has(rakt); buvo.add(rakt);
        if (!pirmas) continue;
        if (!(Math.hypot(x - J[0], y - J[1]) < 6)) { c.beginPath(); c.arc(x, y, 3.6, 0, 7); c.fillStyle = i <= this.p ? SP.cinoberis : SP.zeme; c.fill(); c.lineWidth = 1.2; c.strokeStyle = SP.rasalas; c.stroke(); }
        if (pagrindines && !pagrindines.has(s.id)) continue;
        const pav = s.zyma || s.t;
        const D = i === this.akt && this.zenklai ? 21 : s.id === 'jeruzale' ? 20 : mazas ? 15 : 16;
        tekstas(pav, x, y, `${D > 16 ? 700 : 500} ${D}px Alegreya, serif`, D === 20 || s.svarbi ? SP.cinoberis : SP.rasalas, D);
      }
      for (const [t, lo, la, mn, apacioje] of VIETOS) {
        if (v.m < mn) continue; const [x, y] = this.i(proj([lo, la])); if (x < 0 || y < 0 || x > w || y > h) continue;
        if (this.taskai.some(q => Math.hypot(q[0] - x, q[1] - y) < 10)) continue;
        if (tekstas(t, x, y, `400 ${mazas ? 13 : 14}px Alegreya, serif`, SP.blankus, 14, apacioje)) { c.beginPath(); c.arc(x, y, 2, 0, 7); c.fillStyle = SP.blankus; c.fill(); }
      }
      const placiai = (t, lo, la, sr, sp, halo) => {
        c.font = sr; c.letterSpacing = '2px'; const W = c.measureText(t).width;
        for (const v of Array.isArray(lo) ? lo : [[lo, la]]) {
          const [x, y] = this.i(proj(v)), b = [x - W / 2, y - 10, x + W / 2, y + 10]; if (!telpa(b)) continue;
          uzimta.push(b); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = halo; c.strokeText(t, x, y); c.fillStyle = sp; c.fillText(t, x, y); break;
        }
        c.letterSpacing = '0px';
      };
      for (const [t, lo, la, mn] of VANDENYS) if (v.m >= mn && (v.m < 9 || mn > 9)) placiai(t, lo, la, `italic 400 ${mazas ? 14 : 17}px Alegreya, serif`, '#2f5a50', SP.jura);
      if (v.m < 5) for (const [t, lo, la, mn = 0, mx = 99] of SALYS) if (v.m >= mn && v.m < mx) placiai(t, lo, la, `400 ${mazas ? 12 : 14}px "Alegreya Sans", sans-serif`, '#6f6b5c', SP.zeme);
    }
    // Perėjimas prie stoties: žymeklis eina keliu, kamera seka
    eiti(i, { greitai = false, vaizdas = null, trukme } = {}) {
      const nuo = { ...this.v }, p0 = this.p, iki = vaizdas || this.stotiesVaizdas(STOTYS[i]);
      this.akt = i; cancelAnimationFrame(this.pvz);
      if (greitai || matchMedia('(prefers-reduced-motion:reduce)').matches) { this.v = iki; this.p = i; this.piesti(); return; }
      const tol = Math.hypot(iki.x - nuo.x, iki.y - nuo.y) * Math.min(nuo.m, iki.m) / this.w;
      const T = trukme || Math.min(2600, 1100 + tol * 900 + Math.abs(Math.log(iki.m / nuo.m)) * 180), t0 = performance.now();
      const kupra = Math.min(1.4, Math.max(0, tol - .5) * .6);
      const zingsnis = t => {
        const u = Math.min(1, Math.max(0, (t - t0) / T)), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        const m = Math.exp(Math.log(nuo.m) + (Math.log(iki.m) - Math.log(nuo.m)) * e - kupra * Math.sin(Math.PI * e));
        // centras slenka derinant su masteliu, kad skrydis būtų tolygus
        const r = iki.m / nuo.m, ec = Math.abs(r - 1) < .02 ? e : (1 - Math.pow(r, -e)) / (1 - 1 / r);
        this.v = { x: nuo.x + (iki.x - nuo.x) * ec, y: nuo.y + (iki.y - nuo.y) * ec, m }; this.p = p0 + (i - p0) * e;
        this._piesti();
        if (u < 1) this.pvz = requestAnimationFrame(zingsnis); else { this.v = iki; this.p = i; this._piesti(); }
      };
      this.pvz = requestAnimationFrame(zingsnis);
    }
    keisti(k, px = this.w / 2, py = this.h / 2) {
      cancelAnimationFrame(this.pvz); this.p = this.akt; const a = this.is(px, py), m = Math.min(400, Math.max(.6, this.v.m * k));
      this.v = { m, x: a[0] - (px - this.w / 2) / m, y: a[1] - (py - this.h / 2) / m }; this.piesti();
    }
  }
  window.Zemelapis = Zemelapis; window.ATKARPU = ATKARPOS.length;
})();
