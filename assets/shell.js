(function(){
  // ---- Edit NAV here to add/remove/reorder sidebar links. Icons are simple stroke-only SVG paths. ----
  // Hrefs are written as "category/file.html" — the ROOT prefix below resolves them
  // correctly no matter which page injects this file (every content page is 1 folder deep).
  var NAV = [
    { group: "Getting Started", items: [
      { href: "/", label: "Welcome", icon: '<path d="M3 11l9-8 9 8"/><path d="M9 22V12h6v10"/>' },
      { href: "getting-started/joining.html", label: "Joining the Server", icon: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>' },
      { href: "getting-started/rules.html", label: "Server Rules", icon: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/>' }
    ]},
    { group: "Gameplay", items: [
      { href: "gameplay/survival.html", label: "Survival Basics", icon: '<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>' },
      { href: "gameplay/economy.html", label: "Economy & Shops", icon: '<circle cx="12" cy="12" r="9"/><path d="M9 12h6M12 9v6"/>' },
      { href: "gameplay/claims.html", label: "Land Claims", icon: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>' },
      { href: "gameplay/enchantments.html", label: "Enchantments", icon: '<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 13l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"/>' },
      { href: "gameplay/limits.html", label: "Server Limits", icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
      { href: "gameplay/tv.html", label: "Time & Weather Voting", icon: '<path d="M17.5 19H7a5 5 0 1 1 1.5-9.77A6 6 0 0 1 20 11a4 4 0 0 1-2.5 8z"/>' }
    ]},
    { group: "Fishing", items: [
      { href: "fishing/index.html", label: "Fishing", icon: '<path d="M3 12c3-3.5 7-5 11-5 3 0 5.5 2 7 5-1.5 3-4 5-7 5-4 0-8-1.5-11-5z"/><circle cx="8.5" cy="11" r=".6" fill="currentColor" stroke="none"/><path d="M21 12l2-3M21 12l2 3"/>' },
      { href: "fishing/selling.html", label: "How to Sell Fish", icon: '<path d="M20.59 13.41 12 22l-9-9V4h9l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/>' },
      { href: "fishing/augments.html", label: "Augments", icon: '<path d="M13 2 3 14h7l-1 8 11-14h-7l1-6z"/>' },
      { href: "fishing/baits.html", label: "Baits", icon: '<path d="M4 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M20 12v3a2 2 0 0 1-2 2"/>' }
    ]},
    { group: "Restaurant Tycoon", items: [
      { href: "tycoon/restaurant-tycoon.html", label: "Restaurant Tycoon", icon: '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v7M10 3v7M7 13v8"/><path d="M15 3v18M15 3c3 0 5 2 5 5s-2 5-5 5"/>' }
    ]},
    { group: "Community", items: [
      { href: "community/ranks.html", label: "Ranks & Perks", icon: '<path d="M12 2l3 6.5 7 .8-5 5 1.3 7-6.3-3.4L6.7 21.3 8 14.3l-5-5 7-.8L12 2z"/>' },
      { href: "community/events.html", label: "Events", soon: true, icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>' },
      { href: "community/faq.html", label: "FAQ", soon: true, icon: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4"/><path d="M12 17h.01"/>' }
    ]}
  ];

  // ---- Edit the links below (Store / Vote / Vote) for the top-right dropdown ----
  var DROPDOWN_LINKS = [
    { label: "Store", href: "http://store.mokoko.org/" },
    { label: "Vote \u2014 minecraft-mp.com", href: "https://minecraft-mp.com/server/362210/vote/" },
    { label: "Vote \u2014 minecraftservers.org", href: "https://minecraftservers.org/vote/692405" }
  ];

  var DISCORD_URL = "https://discord.gg/2gbfRfr4DE";
  var DISCORD_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.618-1.25.077.077 0 0 0-.078-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.028C.533 9.046-.319 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.01c.12.099.246.198.373.292a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.04.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.056c.501-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029ZM8.02 15.331c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.419 0 1.333-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.211 0 2.176 1.096 2.157 2.419 0 1.333-.946 2.419-2.157 2.419Z"/></svg>';

  // Content pages live one folder deep (e.g. /fishing/index.html); the welcome
  // page is the site root. "../" reaches the root correctly from both.
  var ROOT = "../";

  function icon(d){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
  }

  var TOPBAR_HTML = ''
    + '<header class="topbar" role="banner">'
    + '  <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false">'
    + '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line class="ham-line l1" x1="3" y1="6" x2="21" y2="6"/><line class="ham-line l2" x1="3" y1="12" x2="21" y2="12"/><line class="ham-line l3" x1="3" y1="18" x2="21" y2="18"/></svg>'
    + '  </button>'
    + '  <a class="brand" href="/">'
    + '    <span class="logo-mark"><img src="' + ROOT + 'assets/icon-192.png" alt=""></span>'
    + '    <span class="brand-text">'
    + '      <span class="brand-name"><span class="brand-hl">Mokoko!</span> Wiki</span>'
    + '      <span class="brand-sub">Community guides</span>'
    + '    </span>'
    + '  </a>'
    + '  <div class="searchwrap">'
    + '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>'
    + '    <input id="searchInput" type="search" placeholder="Search this page\u2026" autocomplete="off" aria-label="Search this page">'
    + '    <kbd>/</kbd>'
    + '  </div>'
    + '  <div class="topbar-right">'
    + '    <a class="icon-btn" href="' + DISCORD_URL + '" target="_blank" rel="noopener" aria-label="Join the Mokoko Discord" title="Join the Discord">' + DISCORD_ICON + '</a>'
    + '    <button class="icon-btn holiday-snow-btn" id="snowBtn" type="button" aria-label="Toggle snowfall" aria-pressed="true" title="Toggle snowfall">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1"/><path d="M12 6 9.5 3.5M12 6l2.5-2.5M12 18l-2.5 2.5M12 18l2.5 2.5M6 12 3.5 9.5M6 12l-2.5 2.5M18 12l2.5-2.5M18 12l2.5 2.5"/></svg>'
    + '    </button>'
    + '    <div class="menu-wrap">'
    + '      <button class="icon-btn menu-toggle" id="linksBtn" aria-label="More links" aria-haspopup="true" aria-expanded="false">'
    + '        ' + icon('<path d="M6 9l6 6 6-6"/>')
    + '      </button>'
    + '      <div class="dropdown" id="linksDropdown">'
    +          DROPDOWN_LINKS.map(function(l){
                 return '<a href="'+l.href+'" target="_blank" rel="noopener">'+l.label+'</a>';
               }).join('')
    + '      </div>'
    + '    </div>'
    + '  </div>'
    + '</header>';

  function sidebarInner(){
    return NAV.map(function(g){
      var items = g.items.map(function(it){
        var href = it.href.charAt(0) === '/' ? it.href : ROOT + it.href;
        var badge = it.soon ? '<span class="soon-badge">Soon</span>' : '';
        return '<a class="navlink" href="'+href+'">'+icon(it.icon)+'<span>'+it.label+'</span>'+badge+'</a>';
      }).join('');
      return '<div class="navgroup"><div class="navgroup-title">'+g.group+'</div>'+items+'</div>';
    }).join('')
      + '<div class="sidebar-foot">'
      + '  <div class="sidebar-foot-title">Need a hand?</div>'
      + '  <p>Ask the community, share builds and hear about updates.</p>'
      + '  <a href="' + DISCORD_URL + '" target="_blank" rel="noopener">Join the Discord ' + icon('<path d="M5 12h14M13 6l6 6-6 6"/>') + '</a>'
      + '</div>';
  }

  var SIDEBAR_HTML = ''
    + '<nav class="sidebar" id="sidebar" aria-label="Wiki navigation" aria-hidden="false">'
    + '  <div class="sidebar-head">'
    + '    <a class="sidebar-brand" href="/">'
    + '      <img src="' + ROOT + 'assets/icon-192.png" alt="">'
    + '      <span class="sidebar-brand-text">'
    + '        <span class="sidebar-brand-name"><span class="brand-hl">Mokoko!</span> Wiki</span>'
    + '        <span class="sidebar-brand-sub">Browse the wiki</span>'
    + '      </span>'
    + '    </a>'
    + '    <button class="sidebar-close" id="sidebarClose" type="button" aria-label="Close navigation">'
    + '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
    + '    </button>'
    + '  </div>'
    + '  <div class="sidebar-body">' + sidebarInner() + '</div>'
    + '</nav>';
  var BACKDROP_HTML = '<div class="sidebar-backdrop" id="sidebarBackdrop"></div>';

  var topbarSlot = document.getElementById('topbarSlot');
  var sidebarSlot = document.getElementById('sidebarSlot');
  var backdropSlot = document.getElementById('backdropSlot');
  var shell = document.querySelector('.shell');
  if(topbarSlot) topbarSlot.outerHTML = TOPBAR_HTML;
  if(sidebarSlot) sidebarSlot.outerHTML = SIDEBAR_HTML;
  if(backdropSlot) backdropSlot.remove();

  // The backdrop must live inside .shell's stacking context, otherwise it
  // paints above the mobile drawer and blurs the navigation itself.
  if(shell) shell.insertAdjacentHTML('afterbegin', BACKDROP_HTML);
  else document.body.insertAdjacentHTML('beforeend', BACKDROP_HTML);
})();
