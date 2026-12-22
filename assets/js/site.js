/* Site behaviour. No libraries needed: this replaces jQuery, plugins.js and functions.js. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ---------- Entrance animations: any element with data-sal ---------- */
  var animated = document.querySelectorAll('[data-sal]');
  var show = function (el) { el.classList.add('sal-animate'); };
  if (reduceMotion || !('IntersectionObserver' in window)) {
    document.body.classList.add('sal-disabled');
    each(animated, show);
  } else {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); reveal.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    each(animated, function (el) { reveal.observe(el); });
  }

  /* ---------- Background pictures (data-bg-src): loaded shortly before they are seen ---------- */
  var setBackground = function (el) {
    el.style.backgroundImage = 'url("' + encodeURI(decodeURI(el.getAttribute('data-bg-src'))) + '")';
  };
  var pictures = document.querySelectorAll('[data-bg-src]');
  if ('IntersectionObserver' in window) {
    var loader = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { setBackground(e.target); loader.unobserve(e.target); }
      });
    }, { rootMargin: '600px 0px' });
    each(pictures, function (el) { loader.observe(el); });
  } else {
    each(pictures, setBackground);
  }

  /* ---------- Phone menu ---------- */
  var wrapper = document.querySelector('.wrapper');
  var menu = document.getElementById('site-menu');
  var openButton = document.querySelector('.m-toggle');
  var closeButton = document.querySelector('.close-button');
  var setMenu = function (open) {
    menu.classList.toggle('show', open);
    wrapper.classList.toggle('overlay', open);
    openButton.setAttribute('aria-expanded', String(open));
    if (open) closeButton.focus();
  };
  openButton.addEventListener('click', function (e) { e.stopPropagation(); setMenu(true); });
  closeButton.addEventListener('click', function () { setMenu(false); openButton.focus(); });

  /* ---------- "Data Science Academy" submenu ---------- */
  var subButton = document.querySelector('.m-dropdown-toggle');
  var subMenu = document.getElementById('academy-menu');
  var setSub = function (open) {
    subMenu.classList.toggle('show', open);
    subButton.classList.toggle('active', open);
    subButton.setAttribute('aria-expanded', String(open));
  };
  subButton.addEventListener('click', function () { setSub(!subMenu.classList.contains('show')); });

  document.addEventListener('click', function (e) {
    if (menu.classList.contains('show') && !menu.contains(e.target)) setMenu(false);
    if (!subButton.parentNode.contains(e.target)) setSub(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (subMenu.classList.contains('show')) { setSub(false); subButton.focus(); }
    else if (menu.classList.contains('show')) { setMenu(false); openButton.focus(); }
  });

  /* ---------- Back to top ---------- */
  var toTop = document.querySelector('.scrolltotop');
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      toTop.classList.toggle('scrolltotop-show', window.pageYOffset > 700);
      ticking = false;
    });
  }, { passive: true });

  /* ---------- Copy buttons: <button data-copy="text"> ---------- */
  document.addEventListener('click', function (e) {
    var button = e.target.closest ? e.target.closest('[data-copy]') : null;
    if (!button) return;
    var label = button.getAttribute('data-label') || button.textContent;
    button.setAttribute('data-label', label);
    var say = function (text) {
      button.textContent = text;
      setTimeout(function () { button.textContent = label; }, 1800);
    };
    if (!navigator.clipboard) { say('Copy not available'); return; }
    navigator.clipboard.writeText(button.getAttribute('data-copy')).then(
      function () { say('Copied'); },
      function () { say('Copy failed'); }
    );
  });
})();
