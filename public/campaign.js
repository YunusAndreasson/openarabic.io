// Only carry a public Search label through this site's reading links.
// No cookies, storage, click IDs, search terms or third-party requests.
(() => {
  const params = new URLSearchParams(location.search);
  const tagged = params.has('utm_source') || params.has('utm_medium') || params.has('utm_campaign');
  const label = tagged
    ? params.get('utm_source') === 'google' && params.get('utm_medium') === 'cpc' && params.get('utm_campaign')
    : params.get('via');
  if (!label || !/^gs-open-arabic-[a-z]{2}-[0-9]{2}$/.test(label)) return;
  function decorate(a) {
    if (!a || a.origin !== location.origin || a.hasAttribute('download')) return;
    const url = new URL(a.href);
    if (url.searchParams.has('via') || [...url.searchParams.keys()].some(k => k.startsWith('utm_'))) return;
    if (url.pathname === '/download-app') {
      url.searchParams.set('utm_source', 'google');
      url.searchParams.set('utm_medium', 'cpc');
      url.searchParams.set('utm_campaign', label);
    } else if (/^\/(?:$|(?:read|word|dictionary|category|author|books)(?:\/|$))/.test(url.pathname)
        && a.getAttribute('href')?.startsWith('/')) {
      url.searchParams.set('via', label);
    } else return;
    a.href = url.href;
  }
  const init = () => document.querySelectorAll('a[href]').forEach(decorate);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  for (const type of ['click', 'auxclick', 'contextmenu']) {
    document.addEventListener(type, event => decorate(event.target.closest?.('a[href]')), true);
  }
})();
