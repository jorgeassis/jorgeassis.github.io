/* Quiet moving drawings: the kelp forest that closes the home page and the waves of the podcast page. */
(function () {
  'use strict';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Draws only while in view; the button next to the canvas pauses it. draw(g, W, H, seconds)
  function ambient(id, draw, rest) {
    var canvas = document.getElementById(id), button = document.getElementById(id + '-pause');
    if (!canvas || !canvas.getContext || !window.IntersectionObserver) return;
    var g = canvas.getContext('2d'), W = 0, H = 0, t = still ? rest : 0, before = 0, frame = 0, paused = still, seen = false;
    function paint() { g.clearRect(0, 0, W, H); draw(g, W, H, t); }
    function resize() {
      var box = canvas.getBoundingClientRect(), ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (!box.width || (box.width === W && box.height === H)) return;
      W = box.width; H = box.height;
      canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
      g.setTransform(ratio, 0, 0, ratio, 0, 0); paint();
    }
    function loop(now) {
      frame = 0;
      if (paused || !seen || document.hidden) return;
      t += Math.min(100, now - before) / 1000; before = now; paint();
      frame = requestAnimationFrame(loop);
    }
    function wake() { if (!paused && seen && !frame) { before = performance.now(); frame = requestAnimationFrame(loop); } }
    resize(); window.addEventListener('resize', resize);
    if (still) return;
    button.hidden = false;
    button.addEventListener('click', function () { paused = !paused; button.textContent = paused ? 'Play animation' : 'Pause animation'; wake(); });
    new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; wake(); }, { threshold: 0.15 }).observe(canvas);
    document.addEventListener('visibilitychange', wake);
  }
  function chance(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function ease(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }

  ambient('kelp', function (g, W, H, t) {
    var random = chance(21), size = Math.min(1, 0.62 + W / 3000);
    // One slow swell crosses the forest, with a longer one under it, so neighbours move together and it never looks repeated
    function current(x, h, phase) { return 0.7 * Math.sin(t * 0.55 - x / 330 - h * 1.3 + phase) + 0.3 * Math.sin(t * 0.31 - x / 610 - h * 0.8 + phase * 2); }
    [['#d3c7f3', 76, 0.95], ['#ab91ef', 100, 0.8], ['#4b2d92', 118, 0.72]].forEach(function (layer, l) {
      var gap = layer[1] * size, n = Math.ceil(W / gap) + 1;
      g.fillStyle = g.strokeStyle = layer[0]; g.lineCap = 'round'; g.lineWidth = (3 + l) * size;
      for (var i = 0; i < n; i++) {
        var x = (i + random() * 0.7) * gap, high = H * layer[2] * (0.5 + random() * 0.45), phase = random() * 0.8;
        // The dark kelp in front leaves an opening in the middle
        if (l === 2) high *= 0.45 + 0.55 * Math.min(1, Math.abs(x / W - 0.42) * 2.6);
        var swing = function (v) { return current(x, v, phase) * high * 0.2 * Math.pow(v, 1.6); };
        g.beginPath(); g.moveTo(x, H);
        for (var v = 1; v <= 24; v++) g.lineTo(x + swing(v / 24), H - v / 24 * high);
        g.stroke();
        var blades = Math.max(3, Math.round(high / (22 * size)));
        for (var k = 1; k <= blades; k++) {
          var h = k / blades, side = k % 2 ? 1 : -1, z = (62 + l * 12) * size * Math.min(1, 0.4 + high / 300) * (1.1 - h * 0.45), w = z * 0.09;
          g.save(); g.translate(x + swing(h), H - h * high);
          g.rotate(-Math.PI / 2 + side * (1 - h * 0.5) + current(x, h + 0.5, phase) * (0.16 + 0.16 * h));   // the blades follow the stem a little later
          g.beginPath(); g.moveTo(0, 0);
          g.bezierCurveTo(z * 0.3, -w - side * z * 0.1, z * 0.65, -w + side * z * 0.16, z, side * z * 0.2);
          g.bezierCurveTo(z * 0.65, w + side * z * 0.2, z * 0.3, w - side * z * 0.05, 0, 0); g.fill();
          g.beginPath(); g.ellipse(5 * size, 0, 7 * size, 4 * size, 0, 0, 7); g.fill();
          g.restore();
        }
      }
    });
  }, 5);

  // A sound wave that slowly becomes the sea
  ambient('waves', function (g, W, H, t) {
    var sea = ease((t - 2.2) / 4), gap = 14;
    [['#f6b1bb', 0.36], ['#ab91ef', 0.52], ['#6d40c6', 0.7]].forEach(function (layer, l) {
      function wave(x) { return H * layer[1] + Math.sin(x / 170 + t * 0.7 + l * 1.4) * H * 0.09 + Math.sin(x / 67 - t * 0.9 + l) * H * 0.03; }
      function sound(x) { var u = x / 1100 + l * 0.13; return H * 0.42 * (0.1 + Math.abs(Math.sin(u * 41 + t * 2.4) * Math.sin(u * 17 + 2) * Math.sin(u * 7 + t * 1.1))); }
      g.fillStyle = layer[0]; g.globalAlpha = 0.8 + 0.2 * sea;
      if (sea >= 1) {
        g.beginPath(); g.moveTo(0, H);
        for (var x = 0; x <= W + 8; x += 8) g.lineTo(x, wave(x));
        g.lineTo(W + 8, H); g.fill(); return;
      }
      for (var b = l * 4.5; b < W + gap; b += gap) {
        var half = 2 + sea * (gap / 2 - 1.6), s = sound(b) * (1 - sea), up = H / 2 * (1 - sea) - s, low = (H / 2 + sound(b)) * (1 - sea) + H * sea;
        g.beginPath(); g.moveTo(b - half, up + wave(b - half) * sea); g.lineTo(b + half, up + wave(b + half) * sea);
        g.lineTo(b + half, low); g.lineTo(b - half, low); g.fill();
      }
    });
    g.globalAlpha = 1;
  }, 7);
})();
