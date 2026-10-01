(function(){
  function syncThemeColor(){
    var meta = document.getElementById('themeColorMeta');
    if(!meta) return;
    var root = document.documentElement;
    var current = root.getAttribute('data-theme');
    var prefersDark = false;
    try{ prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches; }catch(e){}
    var isDark = current === 'dark' || (!current && prefersDark);
    meta.setAttribute('content', isDark ? '#18191C' : '#FAF9F6');
  }
  syncThemeColor();

  var themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', function(){
    var root = document.documentElement;
    var current = root.getAttribute('data-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var effectiveDark = current === 'dark' || (!current && prefersDark);
    var next = effectiveDark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try{ localStorage.setItem('mokoko-theme', next); }catch(e){}
    syncThemeColor();
  });

  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('/sw.js').catch(function(){});
    });
  }

  var linksBtn = document.getElementById('linksBtn');
  var dropdown = document.getElementById('linksDropdown');
  if(linksBtn && dropdown){
    linksBtn.addEventListener('click', function(e){
      e.stopPropagation();
      var isOpen = dropdown.classList.toggle('open');
      linksBtn.classList.toggle('active', isOpen);
    });
    document.addEventListener('click', function(e){
      if(!dropdown.contains(e.target) && e.target !== linksBtn){
        dropdown.classList.remove('open');
        linksBtn.classList.remove('active');
      }
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){ dropdown.classList.remove('open'); linksBtn.classList.remove('active'); }
    });
  }

  var menuBtn = document.getElementById('menuBtn');
  var sidebar = document.getElementById('sidebar');
  var backdrop = document.getElementById('sidebarBackdrop');
  function isMobile(){
    try { return window.matchMedia('(max-width:760px)').matches; }
    catch(e){ return window.innerWidth <= 760; }
  }
  menuBtn.addEventListener('click', function(){
    menuBtn.classList.toggle('active');
    if(isMobile()){
      var willOpen = !sidebar.classList.contains('open');
      sidebar.classList.toggle('open');
      if(backdrop) backdrop.classList.toggle('open');
      document.body.classList.toggle('menu-open', willOpen);
    } else {
      document.body.classList.toggle('sidebar-collapsed');
    }
  });
  sidebar.addEventListener('click', function(e){
    if(e.target.closest('a')){
      sidebar.classList.remove('open');
      menuBtn.classList.remove('active');
      if(backdrop) backdrop.classList.remove('open');
      document.body.classList.remove('menu-open');
    }
  });
  if(backdrop){
    backdrop.addEventListener('click', function(){
      sidebar.classList.remove('open');
      menuBtn.classList.remove('active');
      backdrop.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  }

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
    if(href === here) l.classList.add('active');
  });

  // Build "On this page" from this page's own headings, and highlight the
  // one currently in view as the user scrolls.
  var tocPanel = document.getElementById('tocPanel');
  if(tocPanel){
    var headings = Array.prototype.slice.call(document.querySelectorAll('main h2, main h3'));
    if(headings.length){
      var title = document.createElement('div');
      title.className = 'toc-title';
      title.textContent = 'On this page';
      tocPanel.appendChild(title);
      var tocLinks = {};
      headings.forEach(function(h){
        if(!h.id){ h.id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,''); }
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        if(h.tagName === 'H3') a.className = 'sub';
        tocPanel.appendChild(a);
        tocLinks[h.id] = a;
      });
      function setActiveToc(id){
        Object.keys(tocLinks).forEach(function(k){
          tocLinks[k].classList.toggle('active', k === id);
        });
      }
      try{
        var observer = new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if(entry.isIntersecting){ setActiveToc(entry.target.id); }
          });
        }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
        headings.forEach(function(h){ observer.observe(h); });
      }catch(e){}
      setActiveToc(headings[0].id);
    }
  }

  // In-page search: filter/highlight this page's content only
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
    if(first) first.scrollIntoView({behavior:'smooth', block:'center'});
  }
  var debounceT;
  if(searchInput){
    searchInput.addEventListener('input', function(){
      clearTimeout(debounceT);
      var v = searchInput.value;
      debounceT = setTimeout(function(){ doSearch(v); }, 250);
    });
    document.addEventListener('keydown', function(e){
      if(e.key === '/' && document.activeElement !== searchInput){
        e.preventDefault();
        searchInput.focus();
      }
    });
  }
})();