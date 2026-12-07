/* ============================================================================
   Mokoko! Community Wiki — shared behaviour
   ============================================================================

   CUSTOM FEATURES
   ----------------------------------------------------------------------------
   Flip these switches to turn optional features on or off. Everything is
   handled here, so no other files need to change.

     holidayTheme      – adds "holiday" as the seasonal house theme (default)
     holidayDecorations – gentle snowfall while the Holiday theme is active
     halloweenTheme    – adds "halloween" as a fourth theme + theme-button cycle
     spookyDecorations – cobwebs and bats while the Halloween theme is active
     themeToast        – little confirmation toast when switching themes
   ========================================================================== */
var FEATURES = {
  holidayTheme: true,
  holidayDecorations: true,
  halloweenTheme: true,
  spookyDecorations: true,
  themeToast: true
};

(function(){
  var root = document.documentElement;

  // Let each page start at its own top instead of briefly restoring the
  // previous document's scroll position. Hash links still resolve normally.
  if('scrollRestoration' in history){
    try{ history.scrollRestoration = 'manual'; }catch(e){}
  }
  if(!location.hash){
    try{ window.scrollTo(0, 0); }catch(e){}
  }

  var THEMES = {
    holiday:   { name: "Holiday",   meta: "#0F1A14" },
    dark:      { name: "Dark",      meta: "#171310" },
    light:     { name: "Light",     meta: "#F7F2E9" },
    halloween: { name: "Halloween", meta: "#0D0814" }
  };

  var ICONS = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    holiday: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"/><path d="M12 6 9.5 3.5M12 6l2.5-2.5M12 18l-2.5 2.5M12 18l2.5 2.5M6 12 3.5 9.5M6 12l-2.5 2.5M18 12l2.5-2.5M18 12l2.5 2.5"/></svg>',
    halloween: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.3C8 6.3 4.8 8.5 4.8 11.4s3.2 5.1 7.2 5.1 7.2-2.2 7.2-5.1S16 6.3 12 6.3Z"/><path d="M12 6.3V3.8"/><path d="M10.4 3.8c.9.2 1.5.7 1.8 1.4"/><path d="M8.8 10.8h.01M15.2 10.8h.01"/><path d="M9.2 13.8c.8.7 1.7 1 2.8 1s2-.3 2.8-1"/><path d="M8 7.1c-1.2.9-1.9 2.2-1.9 3.8s.7 2.9 1.9 3.8M16 7.1c1.2.9 1.9 2.2 1.9 3.8s-.7 2.9-1.9 3.8"/></svg>'
  };

  var BAT_SVG = '<svg viewBox="0 0 64 32" fill="currentColor" aria-hidden="true"><path d="M32 10.2c-1.8-3.4-5.4-6.1-9.3-6.5 2.5 2.4 3.1 5.5 2.2 8.5-4.6-3.5-10.7-4.3-15.7-2.2 4.6 1.4 7.7 4.9 8.7 9.5 3.2-.9 6.3-.4 8.9 1.4 1.9-2.2 3.6-3.6 5.2-4.2 1.6.6 3.3 2 5.2 4.2 2.6-1.8 5.7-2.3 8.9-1.4 1-4.6 4.1-8.1 8.7-9.5-5-2.1-11.1-1.3-15.7 2.2-.9-3-.3-6.1 2.2-8.5-3.9.4-7.5 3.1-9.3 6.5Z"/></svg>';

  function cobweb(cls){
    return '<svg class="web ' + cls + '" viewBox="0 0 150 150" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">'
      + '<path d="M0 0 150 34M0 0 126 86M0 0 82 128M0 0 36 144M0 0 6 150"/>'
      + '<path d="M24 6Q17 17 6 24"/>'
      + '<path d="M47 11Q35 34 12 47"/>'
      + '<path d="M72 18Q54 55 19 72"/>'
      + '<path d="M101 26Q75 78 27 103"/>'
      + '<path d="M133 36Q97 105 38 135"/>'
      + '</svg>';
  }

  var SPOOKY_HTML = cobweb("web-tl") + cobweb("web-tr")
    + '<div class="bat bat-1">' + BAT_SVG + '</div>'
    + '<div class="bat bat-2">' + BAT_SVG + '</div>'
    + '<div class="bat bat-3">' + BAT_SVG + '</div>';

  function readStoredTheme(){
    try{
      var t = localStorage.getItem('mokoko-theme');
      return (t === 'holiday' || t === 'dark' || t === 'light' || t === 'halloween') ? t : null;
    }catch(e){ return null; }
  }

  function storeTheme(theme){
    try{ localStorage.setItem('mokoko-theme', theme); }catch(e){}
  }

  function themeOrder(){
    var order = ['dark', 'light'];
    if(FEATURES.halloweenTheme) order.push('halloween');
    if(FEATURES.holidayTheme) order.unshift('holiday');
    return order;
  }

  function isThemeAvailable(theme){
    if(!THEMES[theme]) return false;
    if(theme === 'halloween') return FEATURES.halloweenTheme;
    if(theme === 'holiday') return FEATURES.holidayTheme;
    return true;
  }

  function currentTheme(){
    var attr = root.getAttribute('data-theme');
    if(isThemeAvailable(attr)) return attr;
    var stored = readStoredTheme();
    if(isThemeAvailable(stored)) return stored;
    return FEATURES.holidayTheme ? 'holiday' : 'dark';
  }

  function syncThemeColor(theme){
    var meta = document.getElementById('themeColorMeta');
    if(meta) meta.setAttribute('content', (THEMES[theme] || THEMES.dark).meta);
  }

  function updateThemeButton(theme){
    var btn = document.getElementById('themeBtn');
    if(!btn) return;
    var order = themeOrder();
    var idx = order.indexOf(theme);
    var next = order[(idx + 1) % order.length];
    btn.innerHTML = ICONS[theme] || ICONS.light;
    btn.classList.toggle('theme-halloween', theme === 'halloween');
    btn.classList.toggle('theme-holiday', theme === 'holiday');
    btn.setAttribute('aria-label', 'Theme: ' + THEMES[theme].name + '. Click for ' + THEMES[next].name + '.');
    btn.title = 'Theme: ' + THEMES[theme].name + ' — click for ' + THEMES[next].name;
  }

  function syncSpookyDecor(theme){
    var decor = document.getElementById('spookyDecor');
    var show = FEATURES.halloweenTheme && FEATURES.spookyDecorations && theme === 'halloween';

    if(!show){
      if(decor) decor.remove();
      return;
    }
    if(decor) return;

    decor = document.createElement('div');
    decor.id = 'spookyDecor';
    decor.className = 'spooky-decor';
    decor.setAttribute('aria-hidden', 'true');
    decor.innerHTML = SPOOKY_HTML;
    document.body.appendChild(decor);
  }

  function syncHolidayDecor(theme){
    var decor = document.getElementById('holidayDecor');
    var show = FEATURES.holidayTheme && FEATURES.holidayDecorations
      && theme === 'holiday' && !prefersReducedMotion();

    if(!show){
      if(decor) decor.remove();
      return;
    }
    if(decor) return;

    decor = document.createElement('div');
    decor.id = 'holidayDecor';
    decor.className = 'holiday-decor';
    decor.setAttribute('aria-hidden', 'true');

    var flakes = '';
    for(var i = 0; i < 26; i++){
      var left = Math.round(Math.random() * 100);
      var size = (Math.random() * 4 + 3).toFixed(1);
      var duration = (Math.random() * 12 + 14).toFixed(1);
      var delay = (-Math.random() * duration).toFixed(1);
      var drift = Math.round(Math.random() * 120 - 60);
      var opacity = (Math.random() * 0.45 + 0.35).toFixed(2);
      flakes += '<span class="flake" style="left:' + left
        + '%;width:' + size + 'px;height:' + size + 'px;--fall-dur:' + duration
        + 's;--fall-delay:' + delay + 's;--fall-drift:' + drift
        + 'px;opacity:' + opacity + '"></span>';
    }
    decor.innerHTML = flakes;
    document.body.appendChild(decor);
  }

  function showThemeToast(theme){
    if(!FEATURES.themeToast) return;

    var el = document.getElementById('themeToast');
    if(!el){
      el = document.createElement('div');
      el.id = 'themeToast';
      el.className = 'theme-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }

    el.textContent = theme === 'halloween'
      ? 'Happy Halloween! 🎃'
      : theme === 'holiday'
        ? 'Happy Holidays! ❄️'
        : THEMES[theme].name + ' mode';

    el.classList.add('show');
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(function(){ el.classList.remove('show'); }, 1800);
  }

  function applyTheme(theme, opts){
    opts = opts || {};
    if(!isThemeAvailable(theme)) theme = FEATURES.holidayTheme ? 'holiday' : 'dark';

    root.setAttribute('data-theme', theme);
    if(opts.persist !== false) storeTheme(theme);

    syncThemeColor(theme);
    updateThemeButton(theme);
    syncSpookyDecor(theme);
    syncHolidayDecor(theme);
  }

  function prefersReducedMotion(){
    try{ return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch(e){ return false; }
  }

  // ---- Welcome-page loading screen ------------------------------------------
  // Only index.html includes #pageLoader. It covers the first paint (and the
  // page-entrance animations underneath), then lifts away once the document
  // and fonts are ready. With reduced motion, CSS hides it immediately.
  function setupPageLoader(){
    var loader = document.getElementById('pageLoader');
    if(!loader || loader.classList.contains('is-done')) return;
    if(prefersReducedMotion()){
      loader.classList.add('is-done');
      return;
    }

    var progressBar = loader.querySelector('[data-loader-progress]');
    var progressCount = loader.querySelector('[data-loader-count]');
    var started = performance.now();
    var minTime = 900;
    var loaded = document.readyState === 'complete';
    var fontsDone = false;
    var finished = false;

    document.body.classList.add('is-loading');

    function setProgress(value){
      var pct = Math.max(0, Math.min(100, Math.round(value * 100)));
      if(progressBar) progressBar.style.transform = 'scaleX(' + (pct / 100) + ')';
      if(progressCount) progressCount.textContent = ('00' + pct).slice(-3);
    }

    function finish(force){
      if(finished) return;

      var elapsed = performance.now() - started;
      if(!force && elapsed < minTime){
        window.setTimeout(function(){ finish(false); }, minTime - elapsed);
        return;
      }
      if(!force && (!loaded || !fontsDone)) return;

      finished = true;
      setProgress(1);
      document.body.classList.remove('is-loading');
      if(!location.hash){
        try{ window.scrollTo(0, 0); }catch(e){}
      }
      loader.classList.add('is-done');
      loader.setAttribute('aria-hidden', 'true');
      window.setTimeout(function(){ loader.setAttribute('hidden', ''); }, 1100);
    }

    function tick(){
      if(finished) return;
      var elapsed = performance.now() - started;
      var timeProgress = Math.min(elapsed / minTime, 1);
      var value = Math.min(0.94, 0.05 + timeProgress * 0.89);

      if(elapsed >= minTime && loaded && fontsDone){
        setProgress(1);
        finish(false);
        return;
      }
      setProgress(value);
      window.requestAnimationFrame(tick);
    }

    if(document.fonts && document.fonts.ready){
      document.fonts.ready.then(function(){ fontsDone = true; finish(false); },
        function(){ fontsDone = true; finish(false); });
    }else{
      fontsDone = true;
    }

    if(loaded){
      finish(false);
    }else{
      window.addEventListener('load', function(){ loaded = true; finish(false); }, { once: true });
    }

    setProgress(0.04);
    window.requestAnimationFrame(tick);
    // Never leave the welcome page behind a curtain if a font or asset stalls.
    window.setTimeout(function(){ finish(true); }, 6500);
  }

  function pulseThemeButton(){
    if(prefersReducedMotion()) return;
    var btn = document.getElementById('themeBtn');
    if(!btn) return;
    btn.classList.remove('theme-pop');
    void btn.offsetWidth;
    btn.classList.add('theme-pop');
    setTimeout(function(){ btn.classList.remove('theme-pop'); }, 650);
  }

  function cycleTheme(){
    var order = themeOrder();
    var current = currentTheme();
    var idx = order.indexOf(current);
    var next = idx < 0 ? order[0] : order[(idx + 1) % order.length];

    if(document.startViewTransition && !prefersReducedMotion()){
      var btn = document.getElementById('themeBtn');
      var rect = btn ? btn.getBoundingClientRect() : null;
      var x = rect ? rect.left + rect.width / 2 : window.innerWidth - 32;
      var y = rect ? rect.top + rect.height / 2 : 32;
      root.style.setProperty('--theme-x', Math.round(x) + 'px');
      root.style.setProperty('--theme-y', Math.round(y) + 'px');

      var transition;
      try{
        transition = document.startViewTransition(function(){ applyTheme(next); });
      }catch(e){
        applyTheme(next);
        pulseThemeButton();
        showThemeToast(next);
        return;
      }

      // Pop the new icon and show the toast after the reveal so neither is
      // captured in the transition snapshot.
      if(transition && transition.finished){
        transition.finished.then(function(){
          pulseThemeButton();
          showThemeToast(next);
        }, function(){
          pulseThemeButton();
          showThemeToast(next);
        });
      }else{
        applyTheme(next);
        pulseThemeButton();
        showThemeToast(next);
      }
    }else{
      applyTheme(next);
      pulseThemeButton();
      showThemeToast(next);
    }
  }

  // ---- Theme bootstrap ------------------------------------------------------
  // If a seasonal theme is turned off in code, don't leave a stale preference
  // behind in the visitor's browser.
  var stored = readStoredTheme();
  if((stored === 'halloween' && !FEATURES.halloweenTheme)
    || (stored === 'holiday' && !FEATURES.holidayTheme)){
    try{ localStorage.removeItem('mokoko-theme'); }catch(e){}
    stored = null;
  }
  // Holiday is the seasonal house style. Visitors can still cycle to Dark,
  // Light or Halloween; an explicit choice is remembered in localStorage.
  applyTheme(stored || (FEATURES.holidayTheme ? 'holiday' : 'dark'), { persist: false });

  var themeBtn = document.getElementById('themeBtn');
  if(themeBtn) themeBtn.addEventListener('click', cycleTheme);

  setupPageLoader();

  // Solidify the topbar once the page moves so the home hero stays cinematic.
  function syncScrolled(){
    document.body.classList.toggle('scrolled', window.scrollY > 14);
  }
  window.addEventListener('scroll', syncScrolled, { passive: true });
  syncScrolled();

  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('/sw.js').catch(function(){});
    });
  }

  // ---- Header links dropdown ------------------------------------------------
  var linksBtn = document.getElementById('linksBtn');
  var dropdown = document.getElementById('linksDropdown');
  if(linksBtn && dropdown){
    linksBtn.addEventListener('click', function(e){
      e.stopPropagation();
      var isOpen = dropdown.classList.toggle('open');
      linksBtn.classList.toggle('active', isOpen);
      linksBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    document.addEventListener('click', function(e){
      if(!dropdown.contains(e.target) && e.target !== linksBtn){
        dropdown.classList.remove('open');
        linksBtn.classList.remove('active');
        linksBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        dropdown.classList.remove('open');
        linksBtn.classList.remove('active');
        linksBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- Sidebar --------------------------------------------------------------
  var menuBtn = document.getElementById('menuBtn');
  var sidebar = document.getElementById('sidebar');
  var sidebarClose = document.getElementById('sidebarClose');
  var backdrop = document.getElementById('sidebarBackdrop');
  var main = document.querySelector('main');

  function isMobile(){
    try { return window.matchMedia('(max-width:960px)').matches; }
    catch(e){ return window.innerWidth <= 960; }
  }

  function setMenuState(open, returnFocus){
    if(!sidebar) return;

    sidebar.classList.toggle('open', open);
    if(backdrop) backdrop.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);

    if(menuBtn){
      menuBtn.classList.toggle('active', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    }

    if(main) main.inert = open;
    if(isMobile()) sidebar.inert = !open;
    else sidebar.inert = false;
    if(sidebarClose) sidebarClose.tabIndex = open ? 0 : -1;

    if(open){
      // Move focus into the drawer so keyboard users are not left behind it.
      window.setTimeout(function(){
        if(sidebarClose) sidebarClose.focus({preventScroll:true});
      }, 30);
    }else if(returnFocus && menuBtn){
      menuBtn.focus({preventScroll:true});
    }
  }

  function syncSidebarMode(){
    if(!sidebar) return;
    if(isMobile()){
      sidebar.inert = !sidebar.classList.contains('open');
      if(menuBtn) menuBtn.setAttribute('aria-expanded', sidebar.classList.contains('open') ? 'true' : 'false');
    }else{
      setMenuState(false, false);
      sidebar.inert = false;
      if(menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      if(main) main.inert = false;
    }
  }

  if(menuBtn && sidebar){
    menuBtn.addEventListener('click', function(){
      if(isMobile()){
        setMenuState(!sidebar.classList.contains('open'), false);
      }else{
        document.body.classList.toggle('sidebar-collapsed');
      }
    });

    sidebar.addEventListener('click', function(e){
      if(e.target.closest('a')) setMenuState(false, false);
    });
  }

  if(sidebarClose){
    sidebarClose.addEventListener('click', function(){ setMenuState(false, true); });
  }

  if(backdrop){
    backdrop.addEventListener('click', function(){ setMenuState(false, true); });
  }

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && sidebar && sidebar.classList.contains('open')){
      setMenuState(false, true);
    }
  });

  syncSidebarMode();
  window.addEventListener('resize', syncSidebarMode);

  // Mark active nav link by current path (folder+filename, so index.html in
  // different folders doesn't collide). Works with or without .html / trailing slash.
  function normalize(pathStr){
    pathStr = pathStr || '/';
    if(pathStr.charAt(pathStr.length - 1) === '/') pathStr += 'index.html';
    var parts = pathStr.split('/').filter(Boolean).map(function(s){
      return s.toLowerCase().replace(/\.html$/, '');
    });
    return parts.slice(-2).join('/');
  }
  var here = normalize(location.pathname);
  document.querySelectorAll('.navlink').forEach(function(l){
    var href = normalize(l.getAttribute('href'));
    if(href === here){
      l.classList.add('active');
      l.setAttribute('aria-current', 'page');
    }
  });

  // ---- Scroll-in motion -----------------------------------------------------
  // Reveals are intentionally reversible: scrolling back up puts off-screen
  // sections back into their hidden state, so scrolling down fades them in
  // again. Elements above the viewport stay visible.
  var revealAll = null;

  function setupReveals(){
    if(prefersReducedMotion() || !('IntersectionObserver' in window)) return null;
    var pageMain = document.querySelector('main');
    if(!pageMain) return null;

    var targets = [];
    if(document.body.classList.contains('home')){
      targets = Array.prototype.slice.call(pageMain.querySelectorAll(
        '.home-section .section-head, .home-grid > .home-card, '
        + '.home-about > .prose, .home-about > .server-panel, '
        + '.popular-grid > .home-pop, .discord-cta, .vote-strip, .home-pagenav'
      ));
    }else{
      Array.prototype.forEach.call(pageMain.children, function(el){
        if(el.matches('.cards')){
          Array.prototype.forEach.call(el.children, function(card){
            if(card.classList.contains('card')) targets.push(card);
          });
          return;
        }
        if(el.classList.contains('lede')) return;
        if(/^(H2|H3|P|UL|OL|PRE|FIGURE)$/.test(el.tagName)
          || el.matches('.table-wrap, .callout, .pagenav, .coming-soon, .card')){
          targets.push(el);
        }
      });
    }

    if(!targets.length) return null;

    function reveal(el, delay){
      if(!el || !el.classList.contains('reveal-pending')) return;
      el.style.transitionDelay = (delay || 0) + 'ms';
      el.classList.add('reveal-in');
    }

    var observer = new IntersectionObserver(function(entries){
      var visible = entries.filter(function(entry){ return entry.isIntersecting; });
      visible.sort(function(a, b){ return a.boundingClientRect.top - b.boundingClientRect.top; });
      visible.forEach(function(entry, index){
        reveal(entry.target, Math.min(index * 45, 240));
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.08 });

    targets.forEach(function(el){
      el.classList.add('reveal-pending');
      try{ observer.observe(el); }
      catch(e){ el.classList.remove('reveal-pending'); }
    });

    // Reset only fully off-screen content, and only while moving upwards.
    // That is what makes the same section fade in again on the next pass.
    var lastY = window.scrollY || window.pageYOffset || 0;
    var scrollTicking = false;
    function resetBelowViewport(){
      var viewport = window.innerHeight || document.documentElement.clientHeight || 0;
      targets.forEach(function(el){
        if(!el.classList.contains('reveal-in')) return;
        if(el.getBoundingClientRect().top >= viewport){
          el.style.transitionDelay = '0ms';
          el.classList.remove('reveal-in');
        }
      });
    }

    window.addEventListener('scroll', function(){
      if(scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(function(){
        scrollTicking = false;
        var y = window.scrollY || window.pageYOffset || 0;
        if(y < lastY - 2) resetBelowViewport();
        lastY = y;
      });
    }, { passive: true });

    document.addEventListener('focusin', function(e){
      var el = e.target && e.target.closest ? e.target.closest('.reveal-pending') : null;
      if(el) reveal(el, 0);
    });

    return function(){
      targets.forEach(function(el){ reveal(el, 0); });
    };
  }

  // ---- On-page outline + shared document footer -----------------------------
  function slugify(text){
    return String(text || '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section';
  }

  function buildOutline(){
    if(document.body.classList.contains('home')) return;
    var pageMain = document.querySelector('main');
    if(!pageMain) return;

    var headings = Array.prototype.slice.call(pageMain.querySelectorAll('h2, h3')).filter(function(h){
      return !h.closest('.card, .callout, .home-card, .pagenav, .doc-footer');
    });
    if(headings.length < 2) return;

    var aside = document.getElementById('tocPanel');
    if(!aside){
      aside = document.createElement('aside');
      aside.className = 'toc';
      aside.id = 'tocPanel';
      aside.setAttribute('aria-label', 'On this page');
      if(pageMain.parentNode) pageMain.parentNode.appendChild(aside);
    }

    var used = {};
    headings.forEach(function(h){
      var text = h.textContent.replace(/\s+/g, ' ').trim();
      if(!text) return;
      var base = slugify(text);
      var id = base;
      var n = 2;
      while(used[id] || (document.getElementById(id) && document.getElementById(id) !== h)){
        id = base + '-' + n++;
      }
      used[id] = true;
      h.id = id;
    });

    aside.innerHTML = '<div class="toc-title">On this page</div><ul class="toc-list"></ul>';
    var list = aside.querySelector('.toc-list');
    var links = [];

    headings.forEach(function(h){
      if(!h.id) return;
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.replace(/\s+/g, ' ').trim();
      if(h.tagName === 'H3') a.className = 'sub';
      li.appendChild(a);
      list.appendChild(li);
      links.push({ link: a, heading: h });
    });

    if(!links.length) return;

    var ticking = false;
    function updateOutline(){
      ticking = false;
      var marker = window.scrollY + 120;
      var atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8;
      var active = atBottom ? links[links.length - 1] : links[0];
      if(!atBottom){
        links.forEach(function(item){
          if(item.heading.getBoundingClientRect().top + window.scrollY <= marker) active = item;
        });
      }
      links.forEach(function(item){
        var on = item === active;
        item.link.classList.toggle('active', on);
        if(on) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      });
    }

    window.addEventListener('scroll', function(){
      if(ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateOutline);
    }, { passive: true });

    updateOutline();
  }

  function addDocFooter(){
    if(document.body.classList.contains('home')) return;
    var pageMain = document.querySelector('main');
    if(!pageMain || pageMain.querySelector('.doc-footer')) return;

    var footer = document.createElement('div');
    footer.className = 'doc-footer';
    footer.innerHTML = '<span>Mokoko! Community Wiki &middot; made by the community</span>'
      + '<span>Spotted a mistake? <a href="https://discord.gg/2gbfRfr4DE" target="_blank" rel="noopener">Tell us on Discord</a>.</span>';
    pageMain.appendChild(footer);
  }

  function syncScrollableTables(){
    var wraps = document.querySelectorAll('.table-wrap');
    Array.prototype.forEach.call(wraps, function(wrap){
      var scrollable = wrap.scrollWidth > wrap.clientWidth + 1;
      if(scrollable && wrap.dataset.scrollable !== 'true'){
        var heading = wrap.previousElementSibling;
        while(heading && !/^H[1-6]$/.test(heading.tagName)) heading = heading.previousElementSibling;
        var label = heading ? heading.textContent.replace(/\s+/g, ' ').trim() : 'Table';
        wrap.setAttribute('tabindex', '0');
        wrap.setAttribute('role', 'region');
        wrap.setAttribute('aria-label', label + ' (scrollable)');
        wrap.dataset.scrollable = 'true';
      }else if(!scrollable && wrap.dataset.scrollable === 'true'){
        wrap.removeAttribute('tabindex');
        wrap.removeAttribute('role');
        wrap.removeAttribute('aria-label');
        delete wrap.dataset.scrollable;
      }
    });
  }

  // ---- Soft page-to-page fade ----------------------------------------------
  function setupPageTransitions(){
    if(prefersReducedMotion()) return;

    // The fade curtain is pointer-events:none so it never changes the mouse
    // cursor (hand -> arrow) during the hand-off. Stop any second click at the
    // capture phase instead; the first click has already scheduled navigation.
    document.addEventListener('click', function(e){
      if(document.body.classList.contains('is-leaving')){
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);

    document.addEventListener('click', function(e){
      if(e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if(!link) return;
      if(link.target && link.target !== '_self') return;
      if(link.hasAttribute('download') || link.hasAttribute('data-no-transition')) return;

      var raw = link.getAttribute('href');
      if(!raw || raw.charAt(0) === '#') return;

      var url;
      try{ url = new URL(link.href, location.href); }catch(err){ return; }
      if(url.origin !== location.origin) return;
      if(url.pathname === location.pathname && url.search === location.search){
        if(url.hash) return;
        if(url.href === location.href) return;
      }

      if(document.body.classList.contains('is-leaving')){
        e.preventDefault();
        return;
      }

      e.preventDefault();
      document.body.classList.add('is-leaving');
      window.setTimeout(function(){ window.location.href = link.href; }, 190);
      // If the browser refuses the navigation, do not leave the page covered.
      window.setTimeout(function(){ document.body.classList.remove('is-leaving'); }, 4000);
    });

    // Returning through the back/forward cache must not restore the curtain.
    window.addEventListener('pageshow', function(){
      document.body.classList.remove('is-leaving');
    });
  }

  setupPageTransitions();
  buildOutline();
  addDocFooter();
  syncScrollableTables();
  revealAll = setupReveals();

  var tableSyncT;
  window.addEventListener('resize', function(){
    clearTimeout(tableSyncT);
    tableSyncT = setTimeout(syncScrollableTables, 100);
  });
  window.addEventListener('load', syncScrollableTables);
  if(document.fonts && document.fonts.ready){
    document.fonts.ready.then(syncScrollableTables);
  }

  // ---- In-page search: filter/highlight this page's content only ------------
  var searchInput = document.getElementById('searchInput');
  var allMarks = [];

  function clearMarks(){
    allMarks.forEach(function(m){
      var parent = m.parentNode;
      if(!parent) return;
      parent.replaceChild(document.createTextNode(m.textContent), m);
      parent.normalize();
    });
    allMarks = [];
  }

  function doSearch(q){
    clearMarks();
    if(!q || q.length < 2) return;
    var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&') + ')', 'gi');
    var walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT, null);
    var textNodes = [];
    var node;
    while(node = walker.nextNode()){
      if(node.parentNode.closest('script,style')) continue;
      if(re.test(node.nodeValue)) textNodes.push(node);
      re.lastIndex = 0;
    }
    var first = null;
    textNodes.forEach(function(tn){
      var frag = document.createDocumentFragment();
      var parts = tn.nodeValue.split(re);
      parts.forEach(function(part){
        if(re.test(part)){
          var mark = document.createElement('mark');
          mark.textContent = part;
          frag.appendChild(mark);
          allMarks.push(mark);
          if(!first) first = mark;
        } else if(part){
          frag.appendChild(document.createTextNode(part));
        }
        re.lastIndex = 0;
      });
      tn.parentNode.replaceChild(frag, tn);
    });
    if(revealAll) revealAll();
    if(first) first.scrollIntoView({behavior:'smooth', block:'center'});
  }

  var debounceT;
  if(searchInput && !document.body.classList.contains('home')){
    searchInput.addEventListener('input', function(){
      clearTimeout(debounceT);
      var v = searchInput.value;
      debounceT = setTimeout(function(){ doSearch(v); }, 250);
    });
    document.addEventListener('keydown', function(e){
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
      if((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'){
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
        return;
      }
      if(e.key === '/' && !typing){
        e.preventDefault();
        searchInput.focus();
      }
    });
  }

  // Handy for tweaking the custom theme live from the browser console:
  //   MOKOKO_WIKI.applyTheme('halloween')
  window.MOKOKO_WIKI = {
    features: FEATURES,
    applyTheme: applyTheme,
    themes: THEMES,
    revealAll: function(){ if(revealAll) revealAll(); }
  };
})();
