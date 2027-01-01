/* نقطة ذهن الحية، من أبلكيشن Zehn: دوشة، ثم زحمة مرتبة، ثم شخص واحد، ثم فكرة، ثم الاسم مكتوب بالنقط. */
function Mind(cv) {
  const c = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 1500;
  let W = 0, H = 0, D = 1, on = false, at = 0, to = 0, S = [], word = '', raf = 0;
  const R = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) };
  const E = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), mix = (a, b, k) => a + (b - a) * k;
  function build() {
    D = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
    cv.width = W * D; cv.height = H * D;
    const col = Math.round(Math.sqrt(N * W / H)), gap = W * 1.06 / col, mid = Math.round(N * .5 / col) * col + Math.round(col / 2);
    const s = Math.min(W * .9, 520), o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true }); let pt = [], half = 0, fs = 0;
    if (word) {
      const F = z => `700 ${z}px "IBM Plex Sans Arabic",Outfit,sans-serif`; x.font = F(100);
      fs = Math.min(H * .42, 100 * s * .88 / Math.max(40, x.measureText(word).width)); x.font = F(fs); half = x.measureText(word).width / 2;
      o.width = s; o.height = fs * 2; x.font = F(fs); x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = /[\u0600-\u06ff]/.test(word) ? 'rtl' : 'ltr'; x.fillText(word, s / 2, fs);
      const d = x.getImageData(0, 0, o.width, o.height).data, w = o.width;
      // أوسع شبكة نقط تكفي عدد النقط اللي معانا، عشان الحروف تطلع متساوية
      for (let q = 1.5; q < 12; q += .1) { pt = []; for (let yy = 0; yy < o.height; yy += q) for (let xx = 0; xx < w; xx += q) if (d[((yy | 0) * w + (xx | 0)) * 4 + 3] > 128) pt.push([xx - s / 2, yy - fs]); if (pt.length <= N * 8 / 9) break }
    }
    const rtl = /[\u0600-\u06ff]/.test(word), gx = (half + fs * .17) * (rtl ? -1 : 1), gy = fs * .25; let wi = 0;
    S = Array.from({ length: N }, (_, i) => {
      const th = Math.acos(1 - 2 * (i + .5) / N), ph = i * 2.399963, dot = i % 9 === 0, a = i / 9 * 2.399963, q = Math.sqrt((i + 1) / N) * fs * .08;
      const p = !pt.length ? [0, 0] : dot ? [gx + Math.cos(a) * q, gy + Math.sin(a) * q] : pt[wi++ % pt.length];
      return { n: [(R(i, 1) - .5) * W * 1.35, (R(i, 2) - .5) * H * 1.15, (R(i, 3) - .5) * 420], g: [(i % col - col / 2 + .5) * gap, (Math.floor(i / col) - N / col / 2 + .5) * gap, 0], s: [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)], w: [p[0], p[1], 0], dot, hero: i === mid, r: R(i, 4) };
    });
  }
  function draw(t) {
    const T = calm ? 0 : t / 1000; at += (to - at) * (calm ? 1 : .045);
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * .5, rad = Math.min(W * .36, H * .41, 190) * (1 + Math.sin(T * 1.1) * .012), sph = Math.min(E(at - 2), 1 - E(at - 3));
    const lit = Math.max(.42, sph, E(at - 3) * .7), gl = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rad * 2.1, W * .5));
    gl.addColorStop(0, `rgba(168,44,62,${.52 * lit})`); gl.addColorStop(.45, `rgba(138,36,50,${.22 * lit})`); gl.addColorStop(1, 'rgba(138,36,50,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
    const ry = T * .32, cr = Math.cos(ry), sr = Math.sin(ry), k = Math.floor(at), f = E(at - k), two = E(at - 1) * (1 - E(at - 2));
    let big = null;
    for (let i = 0; i < N; i++) {
      const p = S[i], P = m => {
        if (m <= 0) { const a = T * (.5 + p.r) + p.r * 9; return [p.n[0] + Math.cos(a) * 24, p.n[1] + Math.sin(a * 1.3) * 24, p.n[2]] }
        if (m === 1) return p.g; if (m === 2) return p.hero ? [0, 0, 0] : [p.g[0] * 1.14, p.g[1] * 1.14, 0];
        if (m === 3) { const x = p.s[0] * cr + p.s[2] * sr, z = -p.s[0] * sr + p.s[2] * cr, w = 1 + Math.sin(p.s[1] * 7 + T * 1.7 + p.s[0] * 4) * .045; return [x * rad * w, p.s[1] * rad * w, z * rad * w] }
        return p.w;
      };
      const a = P(k), b = f ? P(k + 1) : a, x = mix(a[0], b[0], f), y = mix(a[1], b[1], f), z = mix(a[2], b[2], f);
      const ps = 700 / (700 - z), de = sph ? (z / rad + 1) / 2 : .5; let sz = mix(1.25, 2.5, de) * ps, al = mix(.16, 1, de), r = 243, g = 238, u = 229;
      if (sph > .01) { const q = Math.min(1, Math.pow(Math.max(0, -p.s[1] * .55 + de - .25), 2.2) * 1.25); r = mix(r, mix(184, 255, q), sph); g = mix(g, mix(50, 226, q), sph); u = mix(u, mix(68, 214, q), sph) }
      if (at < 2.4 && !p.hero) al *= mix(1, .5, two) * mix(mix(.35, 1, p.r), .75, E(at));
      if (at > 3) { const q = E(at - 3); if (p.dot) { r = mix(r, 214, q); g = mix(g, 70, q); u = mix(u, 88, q) } al = mix(al, .95, q); sz = mix(sz, 2.3, q) }
      if (p.hero && two * (1 - E((at - 2) * 2.4)) > 0 || p.hero && at > 1 && at < 2.3) { big = [cx + x, cy + y, E(at - 1) * (1 - E((at - 2) * 2.4))]; continue }
      c.globalAlpha = Math.max(0, al); c.fillStyle = `rgb(${r | 0},${g | 0},${u | 0})`; c.fillRect(cx + x * ps - sz / 2, cy + y * ps - sz / 2, sz, sz);
    }
    c.globalAlpha = 1;
    if (big && big[2] > 0) { const [x, y, q] = big, r0 = mix(2, 34 + Math.sin(T * 2) * 1.5, q), g = c.createRadialGradient(x - r0 * .3, y - r0 * .35, 0, x, y, r0); g.addColorStop(0, '#ee7b87'); g.addColorStop(.5, '#c2414f'); g.addColorStop(1, '#7c1f2d'); const sh = c.createRadialGradient(x, y, r0, x, y, r0 * 2.6); sh.addColorStop(0, `rgba(11,10,12,${.85 * q})`); sh.addColorStop(1, 'rgba(11,10,12,0)'); c.fillStyle = sh; c.beginPath(); c.arc(x, y, r0 * 2.6, 0, 7); c.fill(); c.fillStyle = g; c.beginPath(); c.arc(x, y, r0, 0, 7); c.fill() }
  }
  const loop = t => { if (!on) return; if (W) draw(t); if (!calm || Math.abs(to - at) > .001) raf = requestAnimationFrame(loop) };
  const play = v => { if (v === on) return; on = v; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop) };
  const ro = new ResizeObserver(() => { if (cv.clientWidth !== W || cv.clientHeight !== H) { build(); if (calm) draw(0) } }); ro.observe(cv);
  const io = new IntersectionObserver(e => play(e[e.length - 1].isIntersecting && !document.hidden)); io.observe(cv);
  const vis = () => play(!document.hidden && cv.getBoundingClientRect().bottom > 0); document.addEventListener('visibilitychange', vis);
  return { set(v, w = '', from = null) { to = v; if (from != null) at = from; if (w !== word) { word = w; const go = () => { if (word === w) { build(); if (calm) draw(0) } }; document.fonts?.load ? document.fonts.load('700 40px "IBM Plex Sans Arabic"', w || 'ا').then(go, go) : go() } if (calm && W) { at = to; draw(0) } }, end() { play(false); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis) } };
}
