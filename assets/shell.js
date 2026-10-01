(function(){
  // ---- Edit NAV here to add/remove/reorder sidebar links. Icons are simple stroke-only SVG paths. ----
<<<<<<< HEAD
  // Hrefs are written as "category/file.html" — the ROOT prefix below resolves them
  // correctly no matter which page injects this file (every content page is 1 folder deep).
  var NAV = [
    { group: "Getting Started", items: [
      { href: "getting-started/welcome.html", label: "Welcome", icon: '<path d="M3 11l9-8 9 8"/><path d="M9 22V12h6v10"/>' },
      { href: "getting-started/joining.html", label: "Joining the Server", icon: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>' },
      { href: "getting-started/rules.html", label: "Server Rules", icon: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/>' }
    ]},
    { group: "Gameplay", items: [
      { href: "gameplay/survival.html", label: "Survival Basics", icon: '<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>' },
      { href: "gameplay/economy.html", label: "Economy & Shops", icon: '<circle cx="12" cy="12" r="9"/><path d="M9 12h6M12 9v6"/>' },
      { href: "gameplay/claims.html", label: "Land Claims", icon: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>' },
      { href: "gameplay/enchantments.html", label: "Enchantments", icon: '<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 13l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"/>' },
      { href: "gameplay/limits.html", label: "Server Limits", icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' }
    ]},
    { group: "Fishing", items: [
      { href: "fishing/index.html", label: "Fishing", icon: '<path d="M3 12c3-3.5 7-5 11-5 3 0 5.5 2 7 5-1.5 3-4 5-7 5-4 0-8-1.5-11-5z"/><circle cx="8.5" cy="11" r=".6" fill="currentColor" stroke="none"/><path d="M21 12l2-3M21 12l2 3"/>' },
      { href: "fishing/selling.html", label: "How to Sell Fish", icon: '<path d="M20.59 13.41 12 22l-9-9V4h9l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/>' },
      { href: "fishing/augments.html", label: "Augments", icon: '<path d="M13 2 3 14h7l-1 8 11-14h-7l1-6z"/>' },
      { href: "fishing/baits.html", label: "Baits", icon: '<path d="M4 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M20 12v3a2 2 0 0 1-2 2"/>' }
    ]},
    { group: "Community", items: [
      { href: "community/ranks.html", label: "Ranks & Perks", icon: '<path d="M12 2l3 6.5 7 .8-5 5 1.3 7-6.3-3.4L6.7 21.3 8 14.3l-5-5 7-.8L12 2z"/>' },
      { href: "community/events.html", label: "Events", icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>' },
      { href: "community/faq.html", label: "FAQ", icon: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4"/><path d="M12 17h.01"/>' }
=======
  var NAV = [
    { group: "Getting Started", items: [
      { href: "index.html", label: "Welcome", icon: '<path d="M3 11l9-8 9 8"/><path d="M9 22V12h6v10"/>' },
      { href: "joining.html", label: "Joining the Server", icon: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>' },
      { href: "rules.html", label: "Server Rules", icon: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/>' }
    ]},
    { group: "Gameplay", items: [
      { href: "survival.html", label: "Survival Basics", icon: '<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>' },
      { href: "economy.html", label: "Economy & Shops", icon: '<circle cx="12" cy="12" r="9"/><path d="M9 12h6M12 9v6"/>' },
      { href: "claims.html", label: "Land Claims", icon: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>' },
      { href: "fishing.html", label: "Fishing", icon: '<path d="M3 12c3-3.5 7-5 11-5 3 0 5.5 2 7 5-1.5 3-4 5-7 5-4 0-8-1.5-11-5z"/><circle cx="8.5" cy="11" r=".6" fill="currentColor" stroke="none"/><path d="M21 12l2-3M21 12l2 3"/>' },
      { href: "enchantments.html", label: "Enchantments", icon: '<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 13l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"/>' },
      { href: "limits.html", label: "Server Limits", icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' }
    ]},
    { group: "Community", items: [
      { href: "ranks.html", label: "Ranks & Perks", icon: '<path d="M12 2l3 6.5 7 .8-5 5 1.3 7-6.3-3.4L6.7 21.3 8 14.3l-5-5 7-.8L12 2z"/>' },
      { href: "events.html", label: "Events", icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>' },
      { href: "faq.html", label: "FAQ", icon: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4"/><path d="M12 17h.01"/>' }
>>>>>>> defdfb2a00981b5699719f69c80afdac13c0cda3
    ]}
  ];

  // ---- Edit the 4 links below (Store / Discord / Vote / Vote) for the top-right dropdown ----
  var DROPDOWN_LINKS = [
    { label: "Store", href: "http://store.mokoko.org/" },
    { label: "Discord", href: "#" },
    { label: "Vote \u2014 minecraft-mp.com", href: "https://minecraft-mp.com/server/362210/vote/" },
    { label: "Vote \u2014 minecraftservers.org", href: "https://minecraftservers.org/vote/692405" }
  ];

<<<<<<< HEAD
  // Every content page lives exactly one folder deep (e.g. /fishing/index.html),
  // so "../" always reaches the site root from any page that loads this file.
  var ROOT = "../";

=======
>>>>>>> defdfb2a00981b5699719f69c80afdac13c0cda3
  function icon(d){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
  }

  var TOPBAR_HTML = ''
    + '<div class="topbar">'
    + '  <button class="icon-btn menu-btn" id="menuBtn" aria-label="Toggle menu">'
    + '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line class="ham-line l1" x1="3" y1="6" x2="21" y2="6"/><line class="ham-line l2" x1="3" y1="12" x2="21" y2="12"/><line class="ham-line l3" x1="3" y1="18" x2="21" y2="18"/></svg>'
    + '  </button>'
<<<<<<< HEAD
    + '  <a class="brand" href="' + ROOT + 'getting-started/welcome.html">'
    + '    <div class="logo-mark"><img src="' + ROOT + 'assets/logo.png" alt="Mokoko!"></div>'
=======
    + '  <a class="brand" href="index.html">'
    + '    <div class="logo-mark"><img src="assets/logo.png" alt="Mokoko!"></div>'
>>>>>>> defdfb2a00981b5699719f69c80afdac13c0cda3
    + '    <div class="brand-text">'
    + '      <div class="brand-name"><span class="brand-hl">Mokoko!</span> Community</div>'
    + '      <div class="brand-sub">Documentation</div>'
    + '    </div>'
    + '  </a>'
    + '  <div class="searchwrap">'
    + '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>'
    + '    <input id="searchInput" placeholder="Search this page\u2026" autocomplete="off">'
    + '    <kbd>/</kbd>'
    + '  </div>'
    + '  <div class="topbar-right">'
    + '    <button class="icon-btn" id="themeBtn" aria-label="Toggle theme">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
    + '    </button>'
    + '    <div class="menu-wrap">'
    + '      <button class="icon-btn menu-toggle" id="linksBtn" aria-label="More links">'
    + '        ' + icon('<path d="M6 9l6 6 6-6"/>')
    + '      </button>'
    + '      <div class="dropdown" id="linksDropdown">'
    +          DROPDOWN_LINKS.map(function(l){
                 return '<a href="'+l.href+'" target="_blank" rel="noopener">'+l.label+'</a>';
               }).join('')
    + '      </div>'
    + '    </div>'
    + '  </div>'
    + '</div>';

  function sidebarInner(){
    return NAV.map(function(g){
      var items = g.items.map(function(it){
<<<<<<< HEAD
        return '<a class="navlink" href="'+ROOT+it.href+'">'+icon(it.icon)+'<span>'+it.label+'</span></a>';
=======
        return '<a class="navlink" href="'+it.href+'">'+icon(it.icon)+'<span>'+it.label+'</span></a>';
>>>>>>> defdfb2a00981b5699719f69c80afdac13c0cda3
      }).join('');
      return '<div class="navgroup"><div class="navgroup-title">'+g.group+'</div>'+items+'</div>';
    }).join('');
  }

  var SIDEBAR_HTML = '<nav class="sidebar" id="sidebar">' + sidebarInner() + '</nav>';
  var BACKDROP_HTML = '<div class="sidebar-backdrop" id="sidebarBackdrop"></div>';

  var topbarSlot = document.getElementById('topbarSlot');
  var sidebarSlot = document.getElementById('sidebarSlot');
  var backdropSlot = document.getElementById('backdropSlot');
  if(topbarSlot) topbarSlot.outerHTML = TOPBAR_HTML;
  if(sidebarSlot) sidebarSlot.outerHTML = SIDEBAR_HTML;
  if(backdropSlot) backdropSlot.outerHTML = BACKDROP_HTML;
})();
<<<<<<< HEAD
=======
      
>>>>>>> defdfb2a00981b5699719f69c80afdac13c0cda3
