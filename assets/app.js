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
<<<<<<< HEAD
    syncThemeColor();
  });

  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('/sw.js').catch(function(){});
    });
  }

=======
  });

>>>>>>> defdfb2a00981b5699719f69c80afdac13c0cda3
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
<<<<<<< HEAD
=======
  }

  // Mark active nav link by current filename (works with or without .html / trailing slash)
  function normalize(seg){
    return (seg || '').toLowerCase().replace(/\.html$/, '').replace(/\/$/, '') || 'index';
>>>>>>> defdfb2a00981b5699719f69c80afdac13c0cda3
  }

  // Mark active nav link by current path (folder+filename, so index.html in
  // different folders doesn't collide). Works with or without .html / trailing slash.
  function normalize(pathStr){
    var parts = (pathStr || '').split('/').filter(Boolean).map(function(s){
      return s.toLowerCase().replace(/\.html$/, '');
    });
    return parts.slice(-2).join('/');
  }
  var here = normalize(location.pathname);
  document.querySelectorAll('.navlink').forEach(function(l){
    var href = normalize(l.getAttribute('href'));
    if(href === here) l.classList.add('active');
  });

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
