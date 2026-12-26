// Loaded only after a visitor agrees at /analytics-choice. Nothing else on this site talks to Google. Ported from the consent work in the abandoned site fix.
(function () {
  var ID = 'G-00Q1GM3YQP';
  var KEY = 'oa-analytics-consent';
  // The visitor may have refused while this script was in flight.
  function allowed() {
    if (window.oaAnalyticsAllowed) return window.oaAnalyticsAllowed();
    try { return localStorage.getItem(KEY) === 'granted'; } catch (e) { return false; }
  }
  if (window.oaStartAnalytics) { window.oaStartAnalytics(); return; }
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  var active = false;
  var loaded = false;
  function start() {
    if (active || !allowed()) return;
    active = true;
    window['ga-disable-' + ID] = false;
    gtag('consent', loaded ? 'update' : 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    if (!loaded) gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    if (loaded) return;
    loaded = true;
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(script);
  }

  // Refusing must stop this page too, and every other tab, with nothing left in the queue.
  function stop() {
    active = false;
    window['ga-disable-' + ID] = true;
    gtag('consent', 'update', { analytics_storage: 'denied' });
    dataLayer.length = 0;
    var labels = location.hostname.split('.');
    document.cookie.split(';').forEach(function (cookie) {
      var name = cookie.split('=')[0].trim();
      if (!/^(_ga(_.*)?|_gid|_gat.*)$/.test(name)) return;
      for (var i = 0; i <= labels.length - 1; i += 1) {
        var domain = i === 0 ? '' : '; domain=' + labels.slice(i - 1).join('.');
        document.cookie = name + '=; Max-Age=0; path=/' + domain;
      }
    });
  }
  // The badges point to our own redirect, so GA4's outbound-link event misses them.
  // Count an explicit store choice, never the generic picker or an assumed install.
  document.addEventListener('click', function (event) {
    if (!active || !allowed() || event.defaultPrevented || !(event.target instanceof Element)) return;
    var link = event.target.closest('a[href]');
    if (!link || link.origin !== location.origin || link.pathname !== '/download-app') return;
    var store = new URL(link.href).searchParams.get('to');
    if (store === 'android' || store === 'ios') gtag('event', 'store_link_click', { store: store });
  });
  window.oaStopAnalytics = stop;
  window.oaStartAnalytics = start;
  if (allowed()) start(); else stop();
  addEventListener('storage', function (event) {
    if (event.key !== KEY && event.key !== null) return;
    if (allowed()) start(); else stop();
  });
})();
