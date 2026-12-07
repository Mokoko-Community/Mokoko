/* ============================================================================
   Mokoko! Community Wiki — shared behaviour
   ============================================================================

   THEME
   ----------------------------------------------------------------------------
   The wiki uses one cohesive Holiday/Christmas theme. Snowfall is rendered
   once on load and skipped automatically when the visitor prefers reduced
   motion. There are no alternate themes or theme switcher.
   ========================================================================== */
(function(){
  // Let each page start at its own top instead of briefly restoring the
  // previous document's scroll position. Hash links still resolve normally.
  if('scrollRestoration' in history){
    try{ history.scrollRestoration = 'manual'; }catch(e){}
  }
  if(!location.hash){
    try{ window.scrollTo(0, 0); }catch(e){}
  }

  function flakeLayer(count, minSize, maxSize, minDur, maxDur, minOpacity, maxOpacity){
    var out = '';
    for(var i = 0; i < count; i++){
      var left = Math.round(Math.random() * 100);
      var size = (Math.random() * (maxSize - minSize) + minSize).toFixed(1);
      var duration = (Math.random() * (maxDur - minDur) + minDur).toFixed(1);
      var delay = (-Math.random() * duration).toFixed(1);
      var drift = Math.round(Math.random() * 160 - 80);
      var opacity = (Math.random() * (maxOpacity - minOpacity) + minOpacity).toFixed(2);
      out += '<span class="flake" style="left:' + left
        + '%;width:' + size + 'px;height:' + size + 'px;--fall-dur:' + duration
        + 's;--fall-delay:' + delay + 's;--fall-drift:' + drift
        + 'px;opacity:' + opacity + '"></span>';
    }
    return out;
  }

  function setupSnowfall(){
    if(prefersReducedMotion()) return;
    if(document.getElementById('holidayDecor')) return;

    var decor = document.createElement('div');
    decor.id = 'holidayDecor';
    decor.className = 'holiday-decor';
    decor.setAttribute('aria-hidden', 'true');

    // Two layers give the snowfall depth: fine distant flakes and larger,
    // faster flakes closer to the viewer.
    decor.innerHTML =
      flakeLayer(34, 1.4, 3.0, 18, 30, .22, .52)
      + flakeLayer(24, 3.0, 6.2, 10, 20, .48, .9);

    document.body.appendChild(decor);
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

  setupSnowfall();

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

  // ---- Enchantment table filter --------------------------------------------
  // Large data tables can opt in with [data-filter-table]. The shared topbar
  // search then filters rows instead of only highlighting text.
  function setupTableFilter(){
    var table = document.querySelector('table[data-filter-table]');
    if(!table) return null;

    var rows = Array.prototype.slice.call(table.querySelectorAll('tr')).filter(function(row){
      return row.querySelector('td');
    });
    var total = rows.length;
    var headerRow = table.querySelector('tr');
    var colCount = headerRow ? headerRow.cells.length : 4;
    var count = document.querySelector('[data-filter-count]');
    var body = table.tBodies[0] || table;

    var empty = document.createElement('tr');
    empty.className = 'filter-empty';
    var emptyCell = document.createElement('td');
    emptyCell.colSpan = colCount;
    empty.appendChild(emptyCell);
    empty.hidden = true;
    body.appendChild(empty);

    var timer;
    function run(value){
      var q = (value || '').trim().toLowerCase();
      var shown = 0;
      rows.forEach(function(row){
        var match = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
        row.hidden = !match;
        if(match) shown++;
      });
      empty.hidden = shown !== 0;
      if(q) emptyCell.textContent = 'No enchantments match \u201c' + value.trim() + '\u201d.';
      if(count) count.textContent = q
        ? shown + ' of ' + total + ' enchantments'
        : total + ' enchantments';
    }

    run('');
    return function(value){
      clearTimeout(timer);
      timer = setTimeout(function(){ run(value); }, 70);
    };
  }

  // ---- In-page search: filter/highlight this page's content only ------------
  var searchInput = document.getElementById('searchInput');
  var tableFilter = setupTableFilter();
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
      if(tableFilter){
        tableFilter(v);
        return;
      }
      debounceT = setTimeout(function(){ doSearch(v); }, 250);
    });
    if(tableFilter){
      searchInput.addEventListener('keydown', function(e){
        if(e.key === 'Escape' && searchInput.value){
          searchInput.value = '';
          tableFilter('');
          searchInput.blur();
        }
      });
    }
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

  // Small helper used by the content reveal system and page scripts.
  window.MOKOKO_WIKI = {
    revealAll: function(){ if(revealAll) revealAll(); }
  };
})();
