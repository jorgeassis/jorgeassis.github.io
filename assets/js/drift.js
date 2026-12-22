/* Connectivity page: larvae drift with the currents, and a line joins two coasts when larvae arrive. */
(function () {
  'use strict';
  mapPlayer('drift', {
    last: 60, seconds: 16,
    colours: { sea: '#ece7fa', land: '#d3c8f2', clear: 'rgba(236, 231, 250, 0)' },
    view: function (W, H, wide, mercator) {
      var k = (wide ? W * 0.57 : W) / 31;
      return { k: k, x0: W - (wide ? 19.5 : 20.5) * k, y0: H / 2 + mercator(40) * k };
    },
    label: function (t) { return 'Day ' + Math.round(t); },
    draw: function (g, map, t) {
      var s = map.data.sites, left = map.wide ? map.W * 0.4 : 0, small = map.wide ? 1 : 0.7;
      g.strokeStyle = '#6d40c6'; g.lineCap = 'round';
      map.data.links.forEach(function (l) {
        var on = Math.min(1, (t - l[3]) / 3);
        if (on <= 0) return;
        var ax = map.x(s[l[0]][0]), ay = map.y(s[l[0]][1]), bx = map.x(s[l[1]][0]), by = map.y(s[l[1]][1]);
        if (Math.min(ax, bx) < left) return;
        g.globalAlpha = 0.75 * on; g.lineWidth = small * Math.min(5, 1.2 + Math.sqrt(l[2]) * 0.55);
        g.beginPath(); g.moveTo(ax, ay);
        g.quadraticCurveTo((ax + bx) / 2 - (by - ay) * 0.18, (ay + by) / 2 + (bx - ax) * 0.18, bx, by); g.stroke();
      });
      // Each larva: the day it stops, then its position every 2 days
      map.data.larvae.forEach(function (p) {
        var end = Math.min(t, p[0]), n = (p.length - 1) / 2 - 1, gone = p[0] < 60 ? Math.min(1, Math.max(0, (t - p[0]) / 4)) : 0;
        if (gone >= 1) return;
        function at(day) {
          var f = Math.max(0, Math.min(n, day / 2)), i = Math.min(n - 1, Math.floor(f)), r = f - i, q = 1 + i * 2;
          return [map.x((p[q] + (p[q + 2] - p[q]) * r) / 50), map.y((p[q + 1] + (p[q + 3] - p[q + 1]) * r) / 50)];
        }
        var a = at(end);
        if (a[0] < left) return;
        g.globalAlpha = 0.28 * (1 - gone); g.strokeStyle = '#0c1730'; g.lineWidth = 1;
        g.beginPath(); g.moveTo(a[0], a[1]);
        for (var b = 1; b <= 4; b++) { var q = at(end - b * 1.5); g.lineTo(q[0], q[1]); }
        g.stroke();
        g.globalAlpha = 1 - gone; g.fillStyle = '#f7c531'; g.lineWidth = 0.8;
        g.beginPath(); g.arc(a[0], a[1], 2.8 * small, 0, 7); g.fill(); g.stroke();
      });
      g.globalAlpha = 1; g.fillStyle = '#0c1730';
      s.forEach(function (q) { var x = map.x(q[0]); if (x < left) return; g.beginPath(); g.arc(x, map.y(q[1]), 4.2 * small, 0, 7); g.fill(); });
    }
  });
})();
