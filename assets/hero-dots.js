/* OneHumanity — start page hero: Yusu's real CAD head as a slowly turning
   cloud of dots behind the headline. The dots follow the crisp facet edges
   of the low-poly shell (tools-dev/head_points.py → assets/models/yusu-head-dots.bin).
   Dots facing the viewer are stronger, the ones behind fade out.
   Light: one canvas, ~3,800 dots in a few batched paths, paused when the hero
   is off screen or the tab is hidden, a still frame for reduced motion. */
(function () {
  var hero = document.querySelector('[data-hero-dots]');
  if (hero && hero.getAttribute('data-angle')) var START = parseFloat(hero.getAttribute('data-angle'));
  if (!hero || !window.fetch || !window.requestAnimationFrame) return;
  var canvas = document.createElement('canvas');
  canvas.className = 'hero-dots';
  canvas.setAttribute('aria-hidden', 'true');
  hero.insertBefore(canvas, hero.firstChild);
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  // bounding box of the CAD head in mm (printed by head_points.py)
  var LO = [-75.0, -90.1, -139.0], HI = [75.0, 67.0, 115.7];
  var SQUASH = 0.92;            // same proportion as in the 3D gallery
  var TURN = 2 * Math.PI / 40;  // one full turn every 40 s
  var BUCKETS = 7;
  var GAIN = parseFloat(hero.getAttribute('data-hero-dots')) || 1;  // alpha multiplier
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var px = null, kind = null, headH = 230, n = 0, w = 0, h = 0, dpr = 1, color = '#1d1d1f';
  var running = false, visible = true, angle = typeof START === 'number' ? START : -0.5, last = 0;

  function readColor() {
    color = getComputedStyle(hero).getPropertyValue('--dot') || getComputedStyle(hero).color;
    color = color.trim() || '#1d1d1f';
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  }

  function draw() {
    if (!px) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color;
    var size = Math.min(h * 0.88, w * 1.15);      // head height on screen
    var scale = size / headH;                     // px per mm
    var cx = w / 2, cy = h * 0.5;
    var ca = Math.cos(angle), sa = Math.sin(angle);
    var tilt = 0.12 + Math.sin(angle * 0.5) * 0.03, ct = Math.cos(tilt), st = Math.sin(tilt);
    var D = 520;                                  // camera distance in mm
    // two sets of depth buckets: dots on the facet edges, and the lighter surface cloud
    var paths = [];
    for (var b = 0; b < BUCKETS * 3; b++) paths.push(new Path2D());
    for (var i = 0; i < n; i++) {
      var x = px[i * 3], y = px[i * 3 + 1], z = px[i * 3 + 2];
      // turn around the vertical axis, then nod forward a little
      var xr = x * ca - y * sa, yr = x * sa + y * ca;
      var yt = yr * ct - z * st, zt = yr * st + z * ct;
      var f = D / (D + yt);                       // −y faces the viewer
      var sx = cx + xr * f * scale, sy = cy - zt * f * scale;
      var depth = (yt + 110) / 220;               // 0 front … 1 back
      depth = depth < 0 ? 0 : depth > 1 ? 1 : depth;
      var bucket = Math.min(BUCKETS - 1, (depth * BUCKETS) | 0);
      var kd = kind[i], set = kd === 4 ? 2 : kd < 2 ? 0 : 1;   // face, edges, surface
      var r = (set === 2 ? 2.0 : set === 0 ? 1.6 : 1.2) * (1 - depth * 0.45) * Math.max(0.8, size / 700);
      paths[bucket + set * BUCKETS].rect(sx - r / 2, sy - r / 2, r, r);
    }
    var SET_ALPHA = [1, 0.5, 1.7];
    for (var k = 0; k < BUCKETS * 3; k++) {
      var d = ((k % BUCKETS) + 0.5) / BUCKETS;
      var a = (0.04 + Math.pow(1 - d, 1.6) * 0.30) * SET_ALPHA[(k / BUCKETS) | 0];
      ctx.globalAlpha = Math.min(1, a * 1.7 * GAIN);
      ctx.fill(paths[k]);
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    if (!running) return;
    if (!last) last = now;
    // ~30 frames a second is plenty for a slow turn and saves battery
    if (now - last >= 32) {
      var dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      angle += TURN * dt;
      draw();
    }
    requestAnimationFrame(frame);
  }
  function start() {
    if (running || reduce || !visible || document.hidden || !px) return;
    running = true; last = 0;
    requestAnimationFrame(frame);
  }
  function stop() { running = false; }

  function load() {
    fetch('assets/models/yusu-head-dots.bin?v=6').then(function (r) {
      if (!r.ok) throw new Error('dots');
      return r.arrayBuffer();
    }).then(function (buf) {
      var q = new Uint16Array(buf);
      n = q.length / 4 | 0;
      px = new Float32Array(n * 3);
      kind = new Uint8Array(n);
      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      for (var i = 0; i < n; i++) {
        kind[i] = q[i * 4 + 3];
        for (var a = 0; a < 3; a++) {
          var v = LO[a] + q[i * 4 + a] / 65535 * (HI[a] - LO[a]);
          if (a === 2) v *= SQUASH;
          px[i * 3 + a] = v;
          if (v < mn[a]) mn[a] = v;
          if (v > mx[a]) mx[a] = v;
        }
      }
      // centre the head on its own dots and remember its height
      for (var j = 0; j < n * 3; j++) px[j] -= (mn[j % 3] + mx[j % 3]) / 2;
      headH = mx[2] - mn[2];
      readColor(); resize(); draw();
      canvas.classList.add('is-on');
      start();
    }).catch(function () { canvas.remove(); });
  }

  window.addEventListener('resize', function () { resize(); draw(); });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      visible ? start() : stop();
    }).observe(hero);
  }
  // follow the light/dark switch
  new MutationObserver(function () { readColor(); draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'tone'] });
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', function () { readColor(); draw(); });
  }

  if (/[?&]debug/.test(location.search)) window.OH_HERO_DOTS = { draw: draw, step: function (a) { angle += a; draw(); } };

  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load);
})();
