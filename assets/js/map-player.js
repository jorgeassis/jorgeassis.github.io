/* Shared by the animated maps: draws the land, and runs the play button and the time slider.
   mapPlayer(id, { last, seconds, colours, view(W, H, wide), label(t), prepare(data), draw(g, map, t) }) */
window.mapPlayer = function (id, o) {
  'use strict';
  var root = document.getElementById(id);
  if (!root || !window.fetch || !window.IntersectionObserver) return;
  var canvas = root.querySelector('canvas'), g = canvas.getContext('2d');
  var time = root.querySelector('.map-time'), controls = root.querySelector('.map-controls');
  var button = controls.querySelector('button'), slider = controls.querySelector('input');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var map = {}, base, t = 0, frame = 0, before = 0, playing = false, seen = false;

  function mercator(lat) { return Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI; }
  map.x = function (lon) { return map.x0 + lon * map.k; };
  map.y = function (lat) { return map.y0 - mercator(lat) * map.k; };

  function resize() {
    var box = canvas.getBoundingClientRect(), ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (!map.data || !box.width) return;
    var W = map.W = box.width, H = map.H = box.height, wide = map.wide = W > 700;
    canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    var v = o.view(W, H, wide, mercator);
    map.k = v.k; map.x0 = v.x0; map.y0 = v.y0;
    // The land does not change, so it is drawn once and reused
    base = document.createElement('canvas'); base.width = canvas.width; base.height = canvas.height;
    var b = base.getContext('2d'); b.setTransform(ratio, 0, 0, ratio, 0, 0);
    b.fillStyle = o.colours.sea; b.fillRect(0, 0, W, H);
    b.fillStyle = o.colours.land;
    map.data.land.forEach(function (ring) {
      b.beginPath();
      for (var i = 0; i < ring.length; i += 2) b.lineTo(map.x(ring[i]), map.y(ring[i + 1]));
      b.fill();
    });
    if (wide) { // the map fades out behind the text
      var fade = b.createLinearGradient(W * 0.36, 0, W * 0.5, 0);
      fade.addColorStop(0, o.colours.sea); fade.addColorStop(1, o.colours.clear);
      b.fillStyle = fade; b.fillRect(0, 0, W * 0.5, H);
    }
    draw();
  }

  function draw() {
    if (!base) return;
    g.globalAlpha = 1; g.drawImage(base, 0, 0, map.W, map.H);
    o.draw(g, map, t);
    g.globalAlpha = 1;
    var label = o.label(t);
    if (time.textContent !== label) { time.textContent = label; slider.setAttribute('aria-valuetext', label); }
  }

  function name() { button.textContent = playing ? 'Pause' : t >= o.last ? 'Play again' : 'Play'; }
  function loop(now) {
    frame = 0;
    if (!playing || !seen || document.hidden) return;
    t = Math.min(o.last, t + Math.min(100, now - before) / 1000 * o.last / o.seconds); before = now;
    slider.value = t; draw();
    if (t >= o.last) { playing = false; name(); } else frame = requestAnimationFrame(loop);
  }
  function wake() { if (playing && seen && !frame) { before = performance.now(); frame = requestAnimationFrame(loop); } }

  button.addEventListener('click', function () { if (!playing && t >= o.last) t = 0; playing = !playing; name(); wake(); });
  slider.addEventListener('input', function () { playing = false; t = +slider.value; name(); draw(); });
  document.addEventListener('visibilitychange', wake);

  // Load the map only when the reader gets near it, and start once a good part of it is in view
  var near = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return;
    near.disconnect();
    fetch(root.getAttribute('data-src')).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (json) {
      map.data = json; if (o.prepare) o.prepare(json);
      controls.hidden = false;
      if (still) t = o.last; else playing = true;
      slider.value = t; name(); resize();
      window.addEventListener('resize', resize);
      new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; wake(); }, { threshold: 0.35 }).observe(canvas);
    }).catch(function () { canvas.hidden = true; });
  }, { rootMargin: '400px' });
  near.observe(root);
};
