window.__ModuleLoader__.load({
  id: 'dsh-bing-wallpaper-theme',
  factory(require) {
    const PLUGIN_ID = 'dsh-bing-wallpaper-theme';
    const URL_ROUTE = '/api/bing-wallpaper/url';
    const REFRESH_MS = 6 * 60 * 60 * 1000;

    const SURFACE_OVERRIDES = {
      // Conversation page background becomes fully transparent so the wallpaper
      // IS the background — full strength, not a translucent wash over it.
      '--dsw-alias-bg-base': {
        light: 'rgb(0 0 0 / 0%)',
        dark: 'rgb(0 0 0 / 0%)',
      },
      // Sidebar keeps a light veil so its dense small text stays readable while
      // the wallpaper still shows through.
      '--dsw-specific-sidebar-fill': {
        light: 'rgb(249 250 251 / 50%)',
        dark: 'rgb(33 33 35 / 45%)',
      },
      // Adaptive readability scrim over the photo. A theme token, so the theme
      // presenter writes it to body and re-picks it when the user switches
      // light <-> dark (white scrim keeps dark text readable in light mode;
      // black scrim keeps light text readable in dark mode). The photo
      // underneath stays at full opacity.
      '--bing-wallpaper-scrim': {
        light: 'rgba(255,255,255,0.34)',
        dark: 'rgba(0,0,0,0.38)',
      },
    };

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(
          () => ctx.theme.overrideTokens(PLUGIN_ID, SURFACE_OVERRIDES),
          'bing-wallpaper: image-as-background surfaces',
        );

        ctx.effect(() => {
          let disposed = false;
          let timer = null;
          let styleEl = null;

          function applyBackground(imageUrl) {
            if (!imageUrl) return;
            if (styleEl === null) {
              styleEl = document.createElement('style');
              styleEl.dataset.plugin = PLUGIN_ID;
              document.head.appendChild(styleEl);
            }
            // The scrim comes from the theme token above (with a fallback), so
            // it flips white/black automatically when the color scheme changes.
            styleEl.textContent =
              'body,html{' +
              'background-image:linear-gradient(var(--bing-wallpaper-scrim, rgba(0,0,0,0.25)), var(--bing-wallpaper-scrim, rgba(0,0,0,0.25))),url(' + JSON.stringify(imageUrl) + ');' +
              'background-size:cover;' +
              'background-position:center center;' +
              'background-repeat:no-repeat;' +
              'background-attachment:fixed;' +
              '}';
          }

          async function refresh() {
            try {
              const res = await fetch(new URL(URL_ROUTE, document.baseURI), { cache: 'no-store' });
              if (!res.ok) throw new Error('wallpaper route HTTP ' + res.status);
              const data = await res.json();
              if (data && data.ok && data.value && data.value.url) {
                if (!disposed) applyBackground(data.value.url);
              } else if (data && data.error) {
                throw new Error(data.error);
              }
            } catch (err) {
              if (typeof console !== 'undefined') console.warn('[bing-wallpaper-theme]', err);
            }
          }

          void refresh();
          timer = setInterval(refresh, REFRESH_MS);

          return () => {
            disposed = true;
            if (timer !== null) clearInterval(timer);
            if (styleEl !== null) styleEl.remove();
          };
        }, 'bing-wallpaper: daily background');
      },
    };
  },
});
