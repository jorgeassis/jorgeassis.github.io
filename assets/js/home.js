/* Home page: the drifting currents behind the headline, and the services list. */
(function () {
  'use strict';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Currents: particles carried by a slowly changing flow, an illustration rather than real data ---------- */
  (function () {
    var canvas = document.getElementById('currents'), button = document.getElementById('currents-pause');
    if (!canvas || !canvas.getContext) return;
    var g = canvas.getContext('2d', { alpha: false });
    var BASE = '#0c1730', COLOURS = ['#7fb4e6', '#7fb4e6', '#4f86c9', '#a98af0', '#f7c531', '#f6b1bb'];
    var W, H, parts = [], t = 40, frame = 0, paused = false, seen = true;
    var pointer = { x: -9999, y: -9999, on: 0 };

    function place(p) { p.x = Math.random() * W; p.y = Math.random() * H; p.life = 80 + Math.random() * 260; }
    function resize() {
      var ratio = Math.min(window.devicePixelRatio || 1, 2), box = canvas.getBoundingClientRect();
      if (!box.width || (box.width === W && box.height === H)) return;
      W = box.width; H = box.height;
      canvas.width = W * ratio; canvas.height = H * ratio;
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.fillStyle = BASE; g.fillRect(0, 0, W, H);
      var n = Math.min(1500, Math.round(W * H / 750));
      parts = [];
      for (var i = 0; i < n; i++) { var p = { c: COLOURS[i % COLOURS.length], w: i % 9 === 0 ? 1.9 : 1 }; place(p); parts.push(p); }
      for (var k = 0; k < (still ? 260 : 70); k++) step();
    }
    // Water does not pile up, so the flow is the curl of a smooth surface: this gives eddies and jets
    function step() {
      t += 0.0022;
      g.fillStyle = 'rgba(12, 23, 48, 0.055)'; g.fillRect(0, 0, W, H);
      g.lineCap = 'round';
      var s = 1 / 330;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i], x = p.x * s, y = p.y * s;
        var u = 0.75 + 0.9 * Math.cos(y * 2.1 + Math.sin(x * 0.9 + t) * 1.4) + 0.55 * Math.cos(y * 4.3 - x * 1.7 + t * 1.6);
        var v = 0.85 * Math.sin(x * 1.8 + Math.cos(y * 1.1 - t) * 1.5) + 0.4 * Math.cos(y * 4.3 - x * 1.7 + t * 1.6);
        if (pointer.on > 0.01) {
          var dx = p.x - pointer.x, dy = p.y - pointer.y, pull = 3.2 * pointer.on * Math.exp(-(dx * dx + dy * dy) / 22000);
          u += -dy / 90 * pull; v += dx / 90 * pull;
        }
        var nx = p.x + u * 0.95, ny = p.y + v * 0.95;
        g.strokeStyle = p.c; g.globalAlpha = 0.75; g.lineWidth = p.w;
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(nx, ny); g.stroke();
        p.x = nx; p.y = ny;
        if (--p.life < 0 || nx < -5 || nx > W + 5 || ny < -5 || ny > H + 5) place(p);
      }
      g.globalAlpha = 1;
      pointer.on *= 0.985;
    }
    function loop() { frame = 0; if (paused || !seen || document.hidden) return; step(); frame = requestAnimationFrame(loop); }
    function wake() { if (!frame && !still) frame = requestAnimationFrame(loop); }

    resize();
    window.addEventListener('resize', resize);
    if (still) return;
    button.hidden = false;
    button.addEventListener('click', function () { paused = !paused; button.textContent = paused ? 'Play animation' : 'Pause animation'; wake(); });
    canvas.parentNode.addEventListener('pointermove', function (e) {
      var box = canvas.getBoundingClientRect(); pointer.x = e.clientX - box.left; pointer.y = e.clientY - box.top; pointer.on = 1;
    }, { passive: true });
    new IntersectionObserver(function (es) { seen = es[0].isIntersecting; wake(); }).observe(canvas);
    document.addEventListener('visibilitychange', wake);
    wake();
  })();

  /* ---------- Services: the row in use shows its summary and its picture ---------- */
  var rows = document.querySelectorAll('.svc-list a'), shots = document.querySelectorAll('.svc-show img');
  function pick(i) {
    rows.forEach(function (r, k) { r.classList.toggle('on', k === i); });
    shots.forEach(function (s, k) { if (k === i && s.dataset.src) { s.src = s.dataset.src; s.removeAttribute('data-src'); } s.classList.toggle('on', k === i); });
  }
  rows.forEach(function (r, i) {
    r.addEventListener('mouseenter', function () { pick(i); });
    r.addEventListener('focus', function () { pick(i); });
  });
})();
