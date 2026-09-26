(function(){
  var themeBtn = document.getElementById('themeBtn');
  themeBtn.addEventListener('click', function(){
    var root = document.documentElement;
    var current = root.getAttribute('data-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var effectiveDark = current === 'dark' || (!current && prefersDark);
    root.setAttribute('data-theme', effectiveDark ? 'light' : 'dark');
  });

  var menuBtn = document.getElementById('menuBtn');
  var sidebar = document.getElementById('sidebar');
  function isMobile(){
    try { return window.matchMedia('(max-width:760px)').matches; }
    catch(e){ return window.innerWidth <= 760; }
  }
  menuBtn.addEventListener('click', function(){
    menuBtn.classList.toggle('active');
    if(isMobile()){ sidebar.classList.toggle('open'); }
    else { document.body.classList.toggle('sidebar-collapsed'); }
  });
  sidebar.addEventListener('click', function(e){
    if(e.target.closest('a')){
      sidebar.classList.remove('open');
      menuBtn.classList.remove('active');
    }
  });

  // Mark active nav link by current filename
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlink').forEach(function(l){
    var href = l.getAttribute('href');
    if(href === here) l.classList.add('active');
  });

  // Build "On this page" from this page's own headings
  var tocPanel = document.getElementById('tocPanel');
  if(tocPanel){
    var title = document.createElement('div');
    title.className = 'toc-title';
    title.textContent = 'On this page';
    tocPanel.appendChild(title);
    document.querySelectorAll('main h2, main h3').forEach(function(h){
      if(!h.id){ h.id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,''); }
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      if(h.tagName === 'H3') a.className = 'sub';
      tocPanel.appendChild(a);
    });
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
