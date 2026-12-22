/* Climate change page: where coastal waters of 12 to 17 °C are, from today to the 2090s. */
(function () {
  'use strict';
  var LAST = 8, EDGE = 5; // EDGE: a dot fades in or out over half a degree

  mapPlayer('range-shift', {
    last: LAST, seconds: 11,
    colours: { sea: '#0c1730', land: '#1f2d50', clear: 'rgba(12, 23, 48, 0)' },
    view: function (W, H, wide, mercator) {
      var south = mercator(34.5), north = mercator(70.5);
      var k = wide ? H / (north - south) : Math.max(H / (north - south), W / 46);
      return { k: k, x0: wide ? W - 41 * k : W / 2 - 10 * k, y0: H + south * k };
    },
    label: function (t) { var n = Math.round(t); return n ? 2010 + n * 10 + 's' : '2000–2019'; },
    draw: function (g, map, t) {
      var i = Math.min(LAST - 1, Math.floor(t)), part = t - i, r = Math.max(1.5, map.k * 0.19), left = map.wide ? map.W * 0.42 : 0;
      var low = map.data.range[0] * 10, high = map.data.range[1] * 10;
      // 1 inside the range of temperatures, 0 outside, with a soft edge
      function fit(v) { return Math.max(0, Math.min(1, (v - low) / EDGE + 0.5, (high - v) / EDGE + 0.5)); }
      map.data.dots.forEach(function (d) {
        var x = map.x(d[0]), y = map.y(d[1]);
        if (x < left || x > map.W + r || y < -r || y > map.H + r) return;
        var now = fit(d[2 + i] + (d[3 + i] - d[2 + i]) * part), start = fit(d[2]);
        if (start > 0.5 && now < 1) {
          g.globalAlpha = 0.6 * (1 - now); g.strokeStyle = '#f6b1bb'; g.lineWidth = 1;
          g.beginPath(); g.arc(x, y, r * 0.8, 0, 7); g.stroke();
        }
        if (now > 0) {
          g.globalAlpha = now; g.fillStyle = start > 0.5 ? '#b49cf5' : '#f7c531';
          g.beginPath(); g.arc(x, y, r * (0.5 + 0.5 * now), 0, 7); g.fill();
        }
      });
    }
  });
})();
