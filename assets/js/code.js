/* Code pages: R / Python tabs, copy and download. The chosen language is remembered on this device. */
(function () {
  'use strict';
  function remembered() { try { return localStorage.getItem('code-language'); } catch (e) { return null; } }
  document.querySelectorAll('.code-tabs').forEach(function (box) {
    var tabs = box.querySelectorAll('[role="tab"]'), panels = box.querySelectorAll('.code-panel');
    function pick(lang, focus) {
      tabs.forEach(function (t) {
        var on = t.dataset.lang === lang;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      panels.forEach(function (p) { p.hidden = p.dataset.lang !== lang; });
      box.dataset.lang = lang;
    }
    function text() { return box.querySelector('.code-panel:not([hidden]) pre').textContent.replace(/\s+$/, '') + '\n'; }
    var asked = new URLSearchParams(location.search).get('lang');
    pick(asked === 'python' ? 'py' : asked === 'r' ? 'R' : remembered() === 'py' ? 'py' : 'R');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { pick(t.dataset.lang); try { localStorage.setItem('code-language', t.dataset.lang); } catch (e) {} });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') pick(t.dataset.lang === 'R' ? 'py' : 'R', true); });
    });
    var copy = box.querySelector('[data-code-copy]');
    copy.addEventListener('click', function () {
      var say = function (s) { copy.textContent = s; setTimeout(function () { copy.textContent = 'Copy'; }, 1800); };
      if (!navigator.clipboard) return say('Copy not available');
      navigator.clipboard.writeText(text()).then(function () { say('Copied'); }, function () { say('Copy failed'); });
    });
    box.querySelector('[data-code-download]').addEventListener('click', function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text()], { type: 'text/plain' }));
      a.download = box.dataset.name + '.' + box.dataset.lang;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
  });
})();
