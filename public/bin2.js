(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function prefersReducedMotion() { return motionQuery.matches; }

  var liveRegion = document.getElementById('srStatus');
  var announceTimer = 0;
  function announce(message) {
    if (!liveRegion) return;
    clearTimeout(announceTimer);
    liveRegion.textContent = '';
    announceTimer = setTimeout(function () { liveRegion.textContent = message; }, 40);
  }

  /* ---------------------------------------------------------
     Clipboard
     --------------------------------------------------------- */
  function normalizeSnippet(text) {
    return text.split('\n')
      .map(function (line) { return line.replace(/[ \t]+$/, ''); })
      .join('\n')
      .replace(/^\n+/, '')
      .trimEnd() + '\n';
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) { /* fall back to the selection-based path below */ }
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '0';
      area.style.left = '0';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  function initCopy() {
    $$('.copy-btn').forEach(function (btn) {
      btn.dataset.label = btn.getAttribute('aria-label') || 'Copy';
    });

    document.addEventListener('click', async function (event) {
      var target = event.target instanceof Element ? event.target.closest('.copy-btn') : null;
      if (!target) return;

      var text = target.dataset.copy || '';
      if (!text && target.dataset.copyTarget) {
        var source = document.getElementById(target.dataset.copyTarget);
        if (source) text = normalizeSnippet(source.textContent || '');
      }
      if (!text) return;

      var ok = await copyText(text);
      if (!ok) {
        announce('Copy failed. Select the text and copy it manually.');
        return;
      }

      target.classList.remove('copied');
      void target.offsetWidth;
      target.classList.add('copied');
      target.setAttribute('aria-label', 'Copied');
      announce('Copied to clipboard');

      clearTimeout(target._copyTimer);
      target._copyTimer = setTimeout(function () {
        target.classList.remove('copied');
        target.setAttribute('aria-label', target.dataset.label);
      }, 1800);
    });
  }

  /* ---------------------------------------------------------
     Header hairline on scroll
     --------------------------------------------------------- */
  function initHeader() {
    var header = document.getElementById('siteHeader');
    if (!header) return;
    function sync() { header.classList.toggle('scrolled', window.scrollY > 8); }
    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  /* ---------------------------------------------------------
     Theme toggle (follows prefers-color-scheme until overridden)
     --------------------------------------------------------- */
  function initTheme() {
    var root = document.documentElement;
    var toggle = document.getElementById('themeToggle');
    var lightQuery = window.matchMedia('(prefers-color-scheme: light)');
    var storageKey = 'bin2-theme';

    function effectiveTheme() {
      var forced = root.getAttribute('data-theme');
      if (forced === 'light' || forced === 'dark') return forced;
      return lightQuery.matches ? 'light' : 'dark';
    }

    function syncToggle() {
      if (!toggle) return;
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      var label = next === 'light' ? 'Switch to light theme' : 'Switch to dark theme';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
    }

    syncToggle();

    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(storageKey, next); } catch (error) { /* storage unavailable */ }
        syncToggle();
        announce(next === 'light' ? 'Light theme enabled' : 'Dark theme enabled');
      });
    }

    if (lightQuery.addEventListener) lightQuery.addEventListener('change', syncToggle);
    else if (lightQuery.addListener) lightQuery.addListener(syncToggle);
  }

  /* ---------------------------------------------------------
     Scroll reveal
     --------------------------------------------------------- */
  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------------------------------------------------------
     "Inspect Bytes" accordion in the hero code card
     --------------------------------------------------------- */
  function initBytePreview() {
    var fold = document.getElementById('bytefold');
    var btn = document.getElementById('bytesToggle');
    var panel = document.getElementById('bytesPreview');
    if (!fold || !btn || !panel) return;
    var inner = panel.firstElementChild;
    if (!inner) return;

    var open = false;
    var settleTimer = 0;

    function contentHeight() { return inner.offsetHeight; }

    function setOpen(next) {
      open = next;
      btn.setAttribute('aria-expanded', String(open));
      clearTimeout(settleTimer);

      if (open) {
        panel.style.overflow = 'hidden';
        panel.style.height = contentHeight() + 'px';
        fold.classList.add('open');
        settleTimer = setTimeout(function () {
          if (!open) return;
          panel.style.height = 'auto';
          panel.style.overflow = 'visible';
        }, 440);
      } else {
        panel.style.overflow = 'hidden';
        panel.style.height = contentHeight() + 'px';
        void panel.offsetHeight;
        fold.classList.remove('open');
        panel.style.height = '0px';
      }
    }

    btn.addEventListener('click', function () { setOpen(!open); });

    window.addEventListener('resize', function () {
      if (open) {
        panel.style.height = 'auto';
        panel.style.overflow = 'visible';
      }
    });
  }

  /* ---------------------------------------------------------
     Examples tabs: sliding underline + crossfading code panels
     --------------------------------------------------------- */
  function initTabs() {
    var tabbar = $('.tabbar');
    if (!tabbar) return;

    var tabs = $$('.tab', tabbar);
    var indicator = $('.tab-ind', tabbar);
    var wrap = $('.tab-panels');
    if (!tabs.length || !wrap) return;

    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute('aria-controls')); });

    function activeTab() {
      return tabs.filter(function (tab) { return tab.classList.contains('is-active'); })[0] || tabs[0];
    }

    function moveIndicator() {
      var active = activeTab();
      if (!active || !indicator) return;
      var barRect = tabbar.getBoundingClientRect();
      var rect = active.getBoundingClientRect();
      var x = rect.left - barRect.left - tabbar.clientLeft + tabbar.scrollLeft;
      indicator.style.width = rect.width + 'px';
      indicator.style.transform = 'translateX(' + x + 'px)';
    }

    function sizeWrap() {
      var panel = panels[tabs.indexOf(activeTab())];
      if (panel) wrap.style.height = panel.offsetHeight + 'px';
    }

    function selectTab(tab, moveFocus) {
      tabs.forEach(function (current, i) {
        var on = current === tab;
        current.classList.toggle('is-active', on);
        current.setAttribute('aria-selected', String(on));
        current.tabIndex = on ? 0 : -1;
        var panel = panels[i];
        if (!panel) return;
        panel.hidden = false;
        panel.classList.toggle('is-active', on);
      });
      sizeWrap();
      moveIndicator();
      if (moveFocus) {
        tab.focus();
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    }

    panels.forEach(function (panel) { if (panel) panel.hidden = false; });
    tabs.forEach(function (tab, i) {
      var on = tab.getAttribute('aria-selected') === 'true';
      tab.classList.toggle('is-active', on);
      tab.tabIndex = on ? 0 : -1;
      if (panels[i]) panels[i].classList.toggle('is-active', on);
    });
    sizeWrap();
    document.documentElement.classList.add('tabs-ready');
    requestAnimationFrame(function () {
      sizeWrap();
      moveIndicator();
    });

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { selectTab(tab, false); });
      tab.addEventListener('keydown', function (event) {
        var current = tabs.indexOf(tab);
        var next = -1;
        if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next >= 0) {
          event.preventDefault();
          selectTab(tabs[next], true);
        }
      });
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { sizeWrap(); moveIndicator(); });
    }
    window.addEventListener('resize', function () { sizeWrap(); moveIndicator(); });
    if ('ResizeObserver' in window) {
      var observer = new ResizeObserver(function () { sizeWrap(); });
      panels.forEach(function (panel) { if (panel) observer.observe(panel); });
    }
  }

  /* ---------------------------------------------------------
     Footer logo easter egg: the dots inside the "2" dodge the
     pointer, and a click makes them fall apart and rebuild.
     --------------------------------------------------------- */
  function initLogoEgg() {
    var svg = document.getElementById('logoEgg');
    if (!svg || !svg.createSVGPoint) return;

    var dotEls = $$('.egg-dots circle', svg);
    if (!dotEls.length) return;

    var dots = dotEls.map(function (el) {
      return {
        el: el,
        homeX: parseFloat(el.getAttribute('cx')),
        homeY: parseFloat(el.getAttribute('cy')),
        x: 0, y: 0,     // offset from home, in SVG units
        vx: 0, vy: 0,
        tx: 0, ty: 0,   // dodge target offset
        delay: 0,
        moved: false
      };
    });

    var AVOID_RADIUS = 74;
    var AVOID_MAX = 58;
    var GRAVITY = 1500;
    var COLLAPSE_MS = 1150;

    var mode = 'idle'; // 'idle' | 'collapse' | 'rebuild'
    var pointer = null;
    var raf = 0;
    var last = 0;
    var stateStart = 0;
    var point = svg.createSVGPoint();

    function localPoint(clientX, clientY) {
      var ctm = svg.getScreenCTM();
      if (!ctm) return null;
      point.x = clientX;
      point.y = clientY;
      var p = point.matrixTransform(ctm.inverse());
      return { x: p.x, y: p.y };
    }

    function render() {
      for (var i = 0; i < dots.length; i += 1) {
        var d = dots[i];
        if (Math.abs(d.x) < 0.03 && Math.abs(d.y) < 0.03) {
          if (d.moved) { d.el.removeAttribute('transform'); d.moved = false; }
        } else {
          d.el.setAttribute('transform', 'translate(' + d.x.toFixed(2) + ' ' + d.y.toFixed(2) + ')');
          d.moved = true;
        }
      }
    }

    function clearTargets() {
      for (var i = 0; i < dots.length; i += 1) { dots[i].tx = 0; dots[i].ty = 0; }
    }

    function tick(now) {
      raf = 0;
      var dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000 || 0.016));
      last = now;
      var active = false;
      var i, d;

      if (mode === 'idle') {
        if (pointer) {
          for (i = 0; i < dots.length; i += 1) {
            d = dots[i];
            var dx = d.homeX + d.x - pointer.x;
            var dy = d.homeY + d.y - pointer.y;
            var dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
            if (dist < AVOID_RADIUS) {
              var mag = Math.min(AVOID_MAX, (AVOID_RADIUS - dist) * 0.95);
              d.tx = (dx / dist) * mag;
              d.ty = (dy / dist) * mag;
            } else {
              d.tx = 0;
              d.ty = 0;
            }
          }
        }
        var damp = Math.exp(-13 * dt);
        for (i = 0; i < dots.length; i += 1) {
          d = dots[i];
          d.vx = (d.vx + (d.tx - d.x) * 190 * dt) * damp;
          d.vy = (d.vy + (d.ty - d.y) * 190 * dt) * damp;
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          if (d.tx || d.ty || Math.abs(d.x) > 0.04 || Math.abs(d.y) > 0.04) active = true;
          else { d.x = 0; d.y = 0; d.vx = 0; d.vy = 0; }
        }
      } else if (mode === 'collapse') {
        var drag = Math.exp(-0.8 * dt);
        for (i = 0; i < dots.length; i += 1) {
          d = dots[i];
          d.vy += GRAVITY * dt;
          d.vx *= drag;
          d.x += d.vx * dt;
          d.y += d.vy * dt;
        }
        active = true;
        if (now - stateStart > COLLAPSE_MS) {
          mode = 'rebuild';
          for (i = 0; i < dots.length; i += 1) {
            d = dots[i];
            d.vx = 0;
            d.vy = 0;
            d.tx = 0;
            d.ty = 0;
            d.delay = (dots.length - 1 - i) * 34 + Math.random() * 110;
          }
        }
      } else {
        var settled = true;
        var back = Math.exp(-16 * dt);
        for (i = 0; i < dots.length; i += 1) {
          d = dots[i];
          if (d.delay > 0) {
            d.delay -= dt * 1000;
            settled = false;
            active = true;
            continue;
          }
          d.vx = (d.vx + (-d.x) * 240 * dt) * back;
          d.vy = (d.vy + (-d.y) * 240 * dt) * back;
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          if (Math.abs(d.x) > 0.3 || Math.abs(d.y) > 0.3 || Math.abs(d.vx) > 1.5 || Math.abs(d.vy) > 1.5) {
            settled = false;
            active = true;
          } else {
            d.x = 0; d.y = 0; d.vx = 0; d.vy = 0;
          }
        }
        if (settled) {
          mode = 'idle';
          active = false;
        }
      }

      render();
      if (active) raf = requestAnimationFrame(tick);
    }

    function wake() {
      if (raf || prefersReducedMotion()) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }

    function release() {
      pointer = null;
      clearTargets();
      if (mode === 'idle') wake();
    }

    function collapse(clientX, clientY) {
      if (prefersReducedMotion()) return;
      var local = localPoint(clientX, clientY) || { x: 500, y: 90 };
      mode = 'collapse';
      stateStart = performance.now();
      pointer = null;
      for (var i = 0; i < dots.length; i += 1) {
        var d = dots[i];
        var dx = d.homeX + d.x - local.x;
        var dy = d.homeY + d.y - local.y;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        var force = 210 + Math.random() * 270;
        d.vx = (dx / dist) * force * 1.15 + (Math.random() - 0.5) * 90;
        d.vy = (dy / dist) * force * 0.85 - (110 + Math.random() * 170);
        d.tx = 0;
        d.ty = 0;
      }
      wake();
    }

    svg.addEventListener('pointermove', function (event) {
      if (prefersReducedMotion() || mode !== 'idle') return;
      var local = localPoint(event.clientX, event.clientY);
      if (!local) return;
      pointer = local;
      wake();
    });
    svg.addEventListener('pointerleave', release);
    svg.addEventListener('pointercancel', release);
    window.addEventListener('blur', release);

    svg.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      collapse(event.clientX, event.clientY);
    });
  }

  initHeader();
  initTheme();
  initCopy();
  initReveal();
  initBytePreview();
  initTabs();
  initLogoEgg();
})();
