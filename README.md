# Mokoko! Community Wiki

A small static documentation site for the **Mokoko! Community** Minecraft server.

## Structure

```
assets/        shared CSS, JS, logo, icons
getting-started/
gameplay/
fishing/
tycoon/
community/
index.html     welcome page (served at /)
_redirects     Cloudflare Pages redirect: old welcome URL -> /
sw.js          service worker (offline cache)
```

The welcome content lives at `/` (`index.html`). The old
`/getting-started/welcome.html` URL redirects to the root, so the main page URL
stays `https://heyojayy-mk.pages.dev/`.

Every content page loads `assets/style.css`, the shared topbar/sidebar from
`assets/shell.js`, and the shared behaviour from `assets/app.js`.

## Design and themes

The site uses a warm, guide-first design inspired by the DaisyDreams wiki:
Bebas Neue headings, Barlow body text, a fixed topbar, a sticky sidebar, a
right-hand page outline and festive accents. **Holiday is the default theme**
(pine, gold, crimson and ice), with gentle snowfall while it is active.

Dark, Light and Halloween are still available. Holiday and Halloween are
optional custom features and can be turned on or off entirely in code.

Open `assets/app.js` and look at the `FEATURES` block near the top:

```js
var FEATURES = {
  holidayTheme: true,       // Holiday theme + snowfall (default)
  holidayDecorations: true, // Gentle snowfall while Holiday is active
  halloweenTheme: true,     // Halloween theme + theme-button cycle
  spookyDecorations: true,  // Cobwebs and bats while Halloween is active
  themeToast: true          // Small confirmation toast on theme change
};
```

- Set `holidayTheme: false` to remove Holiday and fall back to Dark.
- Set `holidayDecorations: false` to keep the Holiday palette but hide snow.
- Set `halloweenTheme: false` to remove Halloween from the theme cycle.
- Set `spookyDecorations: false` to keep the Halloween palette but hide the
  cobwebs and bats.
- The topbar theme button cycles **Holiday → Dark → Light → Halloween**. The
  choice is saved in `localStorage` under `mokoko-theme`.

You can also preview themes from the browser console:

```js
MOKOKO_WIKI.applyTheme('holiday');
MOKOKO_WIKI.applyTheme('halloween');
MOKOKO_WIKI.applyTheme('light');
```

The site also uses progressive motion: page entrances, a soft fade between
internal pages, scroll reveals, card hover effects and a circular theme wipe
from the theme button. Reveals reset once they leave the bottom of the viewport
while scrolling up, so the same section fades in again on the next pass. The
welcome page has a short branded loading screen; content pages use the lighter
page veil. Everything respects `prefers-reduced-motion`, and
`MOKOKO_WIKI.revealAll()` reveals any content still waiting below the fold.

The topbar and sidebar labels live in `assets/shell.js`. Events and FAQ are
currently marked **Soon** in the sidebar and link to dedicated coming-soon
pages.
