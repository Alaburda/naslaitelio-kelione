(() => {
  const $ = s => document.querySelector(s), D0 = Date.UTC(1582, 8, 26), PARA = 864e5, VISO = 645;
  const diena = s => Math.round((Date.parse(s + 'T00:00:00Z') - D0) / PARA);
  const isDienos = n => new Date(D0 + n * PARA);
  const MEN = ['sausio', 'vasario', 'kovo', 'balandžio', 'gegužės', 'birželio', 'liepos', 'rugpjūčio', 'rugsėjo', 'spalio', 'lapkričio', 'gruodžio'];
  const TR = ['saus.', 'vas.', 'kov.', 'bal.', 'geg.', 'birž.', 'liep.', 'rugpj.', 'rugs.', 'spal.', 'lapkr.', 'gruod.'];
  const data = d => `${d.getUTCFullYear()} m. ${MEN[d.getUTCMonth()]} ${d.getUTCDate()} d.`;
  const tarpas = (a, b) => {
    const A = new Date(a), B = new Date(b); if (a === b) return data(A);
    if (A.getUTCFullYear() !== B.getUTCFullYear()) return `${data(A)} – ${data(B)}`;
    if (A.getUTCMonth() !== B.getUTCMonth()) return `${data(A).replace(' d.', '')} – ${data(B).slice(8)}`;
    return `${data(A).replace(' d.', '')}–${B.getUTCDate()} d.`;
  };
  const dienu = n => n % 10 === 1 && n % 100 !== 11 ? 'diena' : n % 10 === 0 || (n % 100 > 10 && n % 100 < 20) ? 'dienų' : 'dienos';
  const maza = matchMedia('(max-width:860px)');

  /* Vaizdai */
  // Nepavykus įkelti vaizdo, dar kartą bandoma po sekundės
  document.addEventListener('error', e => {
    const i = e.target; if (i.tagName !== 'IMG' || i.dataset.k || !i.getAttribute('src')) return;
    i.dataset.k = 1; setTimeout(() => { i.loading = 'eager'; i.src = i.getAttribute('src') + '?k=' + Date.now(); }, 1000);
  }, true);
  const autorius = v => `${v.a}${v.n ? ' ' + v.n : ''}`;
  const img = (id, tingiai = true) => { const v = VAIZDAI[id]; return `<img src="img/${id}.webp" width="${v.w}" height="${v.h}" alt="${v.t}" ${tingiai ? 'loading="lazy"' : ''} decoding="async">`; };
  const figura = id => `<figure><button type="button" data-vaizdas="${id}" aria-label="Padidinti: ${VAIZDAI[id].t}">${img(id)}</button><figcaption>${VAIZDAI[id].t}. ${autorius(VAIZDAI[id])}</figcaption></figure>`;
  document.querySelectorAll('button[data-vaizdas]').forEach(b => {
    const v = VAIZDAI[b.dataset.vaizdas]; b.innerHTML = img(b.dataset.vaizdas); b.setAttribute('aria-label', 'Padidinti: ' + v.t);
    b.nextElementSibling.textContent = `${v.t}. ${autorius(v)}`;
  });
  const langas = $('#perziura');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-vaizdas]'); if (!b) return;
    const id = b.dataset.vaizdas, v = VAIZDAI[id], im = langas.querySelector('img');
    delete im.dataset.k; im.src = `img/${id}.webp`; im.alt = v.t; im.width = v.w; im.height = v.h;
    $('.perziura-apie').innerHTML = `<p>${v.t}. ${autorius(v)} <a href="${v.url}" target="_blank" rel="noopener">Didesnis vaizdas „Wikimedia Commons“ svetainėje</a> (${v.lic})</p>`;
    langas.showModal();
  });
  langas.addEventListener('click', e => { if (e.target === langas || e.target.closest('.uzdaryti')) langas.close(); });
  $('#kreditai').innerHTML = Object.values(VAIZDAI).map(v => `<li><a href="${v.url}" target="_blank" rel="noopener">${v.t}</a>. ${v.a} ${v.lic}.</li>`).join('');

  /* Stotys */
  const VARDAI = { 'Andrius Skorulskis': 'Skorulskis', 'Jurgis Kosas': 'Kosas', 'Jeremijas Giermekas': 'virėjas Giermekas', 'Petras Bylina': 'Bylina', 'Baronas Abraomas Dona': 'baronas Dona', 'Mykolas Konarskis': 'Konarskis', 'Leonardas Pacifikas ir bendrabrolis': 'du jėzuitai', 'Hanusas Scholtzas': 'chirurgas Scholtzas', 'Janyčaras Achmetas': 'janyčaras Achmetas', 'Kunigas Simonas Albimontanas': 'kunigas Simonas', 'Aleksandras Cesarini': 'Cesarini' };
  const palydoje = s => ZMONES.filter(z => !z.r && z.nuo <= s.a && z.iki >= s.a).map(z => VARDAI[z.v]);
  $('#stotys').innerHTML = STOTYS.map(s => {
    const n = diena(s.b) - diena(s.a), su = palydoje(s);
    const im = s.im.length === 2 ? `<div class="pora">${s.im.map(figura).join('')}</div>` : s.im.map(figura).join('');
    return `<article class="stotis${s.svarbi ? ' svarbi' : ''}" id="${s.id}">
      <p class="kada">${s.data || tarpas(s.a, s.b)}${n > 1 ? `, ${n} ${dienu(n)}` : ''}${s.pastaba ? `<small>${s.pastaba}</small>` : ''}</p>
      <h2>${s.t}</h2><p class="kur">${s.p}</p>${im}
      ${s.txt.map(t => `<p>${t}</p>`).join('')}
      ${s.q.map(q => `<blockquote>${q.kas ? `<p class="kas">${q.kas}:</p>` : ''}<p class="lt">${/^„/.test(q.lt) ? q.lt.replace(/^„(.*)“$/, '„$1“') : `„${q.lt}“`}</p><details><summary>Originalas ${q.la ? 'lotyniškai' : 'lenkiškai'}</summary><p lang="${q.la ? 'la' : 'pl'}">${q.pl}</p><p>Czubek 1925, p. ${q.p}</p></details></blockquote>`).join('')}
      ${su.length || s.sarga ? `<p class="su">${su.length ? `Kartu keliavo: ${su.join(', ')}.` : ''}${s.sarga ? ` Apsauga: ${s.sarga}.` : ''}</p>` : ''}
    </article>`;
  }).join('');

  /* Laiko liniuotė */
  const pr = d => d / VISO * 100, lin = $('#liniuote');
  const stovi = [['venecija', 0], ['kreta', 0], ['kipras', 0], ['damaskas', 0], ['tripolis-2', 0], ['kairas', 0], ['aleksandrija', 0], ['kreta-2', 0], ['venecija-2', 0]].map(([id]) => { const s = STOTYS.find(z => z.id === id); return `<i class="stovi" style="left:${pr(diena(s.a))}%;width:${pr(diena(s.b) - diena(s.a))}%"></i>`; }).join('');
  let men = ''; for (let y = 1582, m = 9; y < 1584 || m < 7; m++) { if (m > 11) { m = 0; y++; } const d = (Date.UTC(y, m, 1) - D0) / PARA; if (d > 0 && d < VISO) men += `<i class="men" style="left:${pr(d)}%">${m % 3 === 0 && d < 600 ? `<b>${m === 0 ? y : TR[m]}</b>` : ''}</i>`; }
  lin.innerHTML = `<i class="takas"></i>${stovi}<i class="stovi j" style="left:${pr(272)}%;width:${pr(14)}%"></i>${men}<i class="rodykle"></i>`;
  const rod = lin.querySelector('.rodykle');
  lin.addEventListener('click', e => {
    const r = lin.getBoundingClientRect(), d = (e.clientX - r.left) / r.width * VISO; let g = 0;
    STOTYS.forEach((s, i) => { if (Math.abs(diena(s.a) - d) < Math.abs(diena(STOTYS[g].a) - d)) g = i; }); siektiStoties(g);
  });

  /* Žemėlapis ir slinktis */
  const el = STOTYS.map(s => document.getElementById(s.id)), zem = new Zemelapis($('#zemelapis'));
  let akt = -1, laisvas = false;
  zem.v = zem.stotiesVaizdas(STOTYS[0]);
  zem.kaiDydis = () => { if (!laisvas) { cancelAnimationFrame(zem.pvz); zem.p = zem.akt; zem.v = zem.stotiesVaizdas(STOTYS[zem.akt]); } };
  const nustatyti = i => {
    if (i === akt) return; const pirmas = akt < 0; akt = i; laisvas = false; const s = STOTYS[i], n = diena(s.a);
    zem.eiti(i, { greitai: pirmas && i === 0 });
    $('#data').textContent = s.data || data(new Date(s.a));
    $('#diena').textContent = n < 0 ? 'Prieš kelionę' : n ? `Praėjo ${n} ${dienu(n)} iš ${VISO}` : `Laukia ${VISO} dienos kelio`;
    rod.style.left = pr(Math.max(0, n)) + '%'; $('#atgal').disabled = !i; $('#pirmyn').disabled = i === STOTYS.length - 1;
  };
  const siektiStoties = i => { el[i].scrollIntoView(); };
  $('#atgal').onclick = () => siektiStoties(Math.max(0, akt - 1));
  $('#pirmyn').onclick = () => siektiStoties(Math.min(STOTYS.length - 1, akt + 1));
  let lauk = false;
  const tikrinti = () => {
    lauk = false; const riba = innerHeight * (maza.matches ? .72 : .5); let g = 0;
    for (let i = 0; i < el.length; i++) { if (el[i].getBoundingClientRect().top < riba) g = i; else break; }
    nustatyti(g);
  };
  addEventListener('scroll', () => { if (!lauk) { lauk = true; requestAnimationFrame(tikrinti); } }, { passive: true });
  addEventListener('resize', tikrinti); tikrinti();
  if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); }

  $('#arciau').onclick = () => { laisvas = true; zem.keisti(1.6); };
  $('#toliau').onclick = () => { laisvas = true; zem.keisti(1 / 1.6); };
  $('#visas').onclick = () => { laisvas = true; const p = maza.matches ? 24 : 60; zem.eiti(akt, { vaizdas: zem.viso([p, p, p, p]) }); };
  const dr = zem.d, zen = $('#zenklas'); let tr = null;
  const arti = e => { const r = dr.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let g = null, a = 15; for (const [X, Y, i] of zem.taskai || []) { const q = Math.hypot(X - x, Y - y) - (i === akt ? .01 : 0); if (q < a) { a = q; g = [X, Y, i]; } } return g; };
  dr.addEventListener('pointerdown', e => { if (e.button) return; tr = { x: e.clientX, y: e.clientY, v: { ...zem.v }, j: 0, t: e.pointerType === 'touch' }; if (!tr.t) dr.setPointerCapture(e.pointerId); });
  dr.addEventListener('pointermove', e => {
    if (tr && !tr.t) {
      const dx = e.clientX - tr.x, dy = e.clientY - tr.y; if (Math.hypot(dx, dy) > 4) tr.j = 1;
      if (tr.j) { cancelAnimationFrame(zem.pvz); zem.p = zem.akt; laisvas = true; dr.classList.add('tempia'); zen.hidden = true; zem.v = { m: tr.v.m, x: tr.v.x - dx / tr.v.m, y: tr.v.y - dy / tr.v.m }; zem.piesti(); }
      return;
    }
    if (e.pointerType === 'touch') return;
    const a = arti(e); dr.classList.toggle('ant', !!a); zen.hidden = !a;
    if (a) { const s = STOTYS[a[2]]; zen.textContent = `${s.t}, ${s.data || tarpas(s.a, s.b)}`; const pl = zen.offsetWidth / 2 + 6; zen.style.left = Math.min(zem.w - pl, Math.max(pl, a[0])) + 'px'; zen.style.top = Math.max(44, a[1]) + 'px'; }
  });
  dr.addEventListener('pointerup', e => { const j = tr && tr.j; tr = null; dr.classList.remove('tempia'); if (!j) { const a = arti(e); if (a) siektiStoties(a[2]); } });
  dr.addEventListener('pointercancel', () => { tr = null; }); dr.addEventListener('pointerleave', () => { zen.hidden = true; });

  /* Pradžios žemėlapis: kelias nusibrėžia pats */
  const pz = new Zemelapis($('#pradzios-zemelapis'), { zenklai: false });
  const sluoksnis = () => { const siaura = maza.matches, kr = document.querySelector('.kartusas').getBoundingClientRect(); return pz.viso(siaura ? [28, 66, 40, 18] : [50, Math.max(60, pz.w * .07), 50, Math.min(kr.right + 40, pz.w * .5)]); };
  pz.akt = -1; pz.v = sluoksnis(); pz.kaiDydis = () => { pz.v = sluoksnis(); };
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { pz.p = ATKARPU; pz.piesti(); }
  else { const t0 = performance.now() + 500, T = 7000; const z = t => { const u = Math.max(0, Math.min(1, (t - t0) / T)); pz.p = (1 - Math.pow(1 - u, 1.6)) * ATKARPU; pz._piesti(); if (u < 1) requestAnimationFrame(z); }; requestAnimationFrame(z); }

  /* 645 langeliai */
  const lang = $('#langeliai'), dz = $('#dienos-zenklas'); let html = '', sum = 0; const kurios = [];
  DIENOS.forEach((f, i) => { for (let j = 0; j < f.d; j++) { html += `<i class="${f.g}" data-n="${sum + j}"></i>`; kurios.push(i); } f.nuo = sum; sum += f.d; });
  lang.innerHTML = html;
  const kiek = g => DIENOS.filter(f => f.g === g).reduce((a, f) => a + f.d, 0);
  $('#legenda').innerHTML = [['j', 'dienų Jeruzalėje ir apylinkėse'], ['s', 'diena Venecijoje ir Kretoje, laukiant arba sergant'], ['k', 'dienų kelyje ir trumpesniuose sustojimuose']].map(([g, t]) => `<li><i class="${g}"></i><span><b>${kiek(g)}</b> ${t}</span></li>`).join('');
  $('#dienu-lentele').innerHTML = DIENOS.map(f => `<tr><td>${f.n}</td><td>${data(isDienos(f.nuo))}</td><td>${f.d}</td></tr>`).join('');
  let pask = -1;
  const rodyti = e => {
    const c = e.target.closest('i[data-n]'); if (!c) return; const n = +c.dataset.n, k = kurios[n];
    if (k !== pask) { lang.querySelectorAll('.sviesus').forEach(x => x.classList.remove('sviesus')); const f = DIENOS[k]; for (let j = f.nuo; j < f.nuo + f.d; j++) lang.children[j].classList.add('sviesus'); pask = k; }
    dz.hidden = false; dz.textContent = `${data(isDienos(n))} ${DIENOS[k].n}`; const pl = dz.offsetWidth / 2; dz.style.left = Math.min(lang.offsetWidth - pl, Math.max(pl, c.offsetLeft + c.offsetWidth / 2)) + 'px'; dz.style.top = c.offsetTop + 'px';
  };
  lang.addEventListener('pointerover', rodyti);
  lang.addEventListener('pointerleave', () => { dz.hidden = true; pask = -1; lang.querySelectorAll('.sviesus').forEach(x => x.classList.remove('sviesus')); });

  /* Palyda */
  const jer = `<i class="jer" style="left:${pr(272)}%;width:${pr(14)}%"></i>`;
  $('#palyda').innerHTML = `<div class="asis"><div><span style="left:0">1582 m. rugsėjis</span><span class="jz" style="left:${pr(279)}%">Jeruzalė</span><span style="right:0">1584 m. liepa</span></div></div>` + ZMONES.map(z => {
    const a = pr(diena(z.nuo)), b = pr(diena(z.iki));
    return `<div class="zmogus${z.r ? ' r' : ''}"><div><h3>${z.v}</h3><p>${z.k[0].toUpperCase() + z.k.slice(1)}. ${z.d}</p></div><div class="eile">${jer}<i class="tarpas" style="left:${a}%;width:${b - a}%"></i>${z.r ? '' : `<span class="pab" style="--b:${b}%">${z.x ? '† ' : ''}${z.pab}</span>`}</div></div>`;
  }).join('');
  const zm = (n, r) => `<svg class="zm ${r}"><use href="#zm-${r === 'sa' ? 'sa' : 'sg'}"/></svg>`.repeat(n || 0);
  const PL = { leopardas: 44, ozys: 36, civeta: 44, mangusta: 40, bezdzione: 26, papuga: 20, antis: 34, mumija: 14 };
  $('#apsauga').innerHTML = APSAUGA.map(r => `<div class="zmogus ${r.s || ''}"><i class="begis" aria-hidden="true"></i><div><h3>${r.k}</h3><p>${r.d.replace(/\.$/, '')}. ${r.t} <span class="psl">(p. ${r.p})</span></p></div>${r.sa ? `<div><div class="zm-eile" aria-hidden="true"><span>${zm(r.sa, 'sa')}${r.nz ? '<b class="nezinia">?</b>' : ''}</span><span>${zm(r.sg, 'sg')}${zm(r.zd, 'zd')}</span>${r.zv ? `<span class="zverys">${r.zv.map(([z, n]) => `<span>${`<svg class="zm zv" style="width:${PL[z]}px"><use href="#zv-${z}"/></svg>`.repeat(n)}</span>`).join('')}</span>` : ''}</div><p>${r.u || `Savi: ${r.sa}.${r.sg === undefined ? '' : ` Apsauga: ${r.sg || 'nėra'}${r.zd ? `, pažadėta dar ${r.zd}` : ''}.`}${r.zv ? ` Kartu plaukė: ${r.zv.map(z => z[2]).join(', ')}.` : ''}`}</p></div>` : ''}</div>`).join('');
})();
