// Only the three original, unprefixed URLs negotiate a language. The language
// picker and the app link directly to a translation or pin Korean with ?lang=ko.
(() => {
  const current = new URL(location.href);
  if (current.searchParams.get('lang') === 'ko') return;

  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  const language = preferred
    .map(tag => tag.toLowerCase().split(/[-_]/)[0])
    .find(code => ['ko', 'en', 'ja'].includes(code)) || 'en';
  if (language === 'ko') return;

  const link = document.querySelector('link[rel="alternate"][hreflang="' + language + '"]');
  if (!link) return;
  const destination = new URL(link.href);
  destination.search = current.search;
  destination.hash = current.hash;
  location.replace(destination.href);
})();
