// The app pins Korean with ?lang=ko. Translated URLs always keep their language.
(() => {
  const current = new URL(location.href);
  if (document.documentElement.lang === 'ko' && current.searchParams.get('lang') !== 'ko') {
    // Alternate links are already in the head. Match the first supported preference.
    const translations = new Map();
    for (const link of document.querySelectorAll('link[rel="alternate"][hreflang]')) {
      translations.set(link.hreflang, link.href);
    }
    const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
    const language = preferred
      .map(tag => tag.toLowerCase().split(/[-_]/)[0])
      .find(code => translations.has(code)) || 'en';

    if (language !== 'ko' && translations.has(language)) {
      const destination = new URL(translations.get(language));
      destination.search = current.search;
      destination.hash = current.hash;
      location.replace(destination.href);
      return;
    }
  }

  // Keep a linked section in view when the reader switches languages.
  function syncSection() {
    const section = document.getElementById(location.hash.slice(1));
    if (section?.matches('details')) section.open = true;
    for (const link of document.querySelectorAll('.languages a')) {
      link.hash = section ? location.hash : '';
    }
  }

  document.addEventListener('DOMContentLoaded', syncSection);
  window.addEventListener('hashchange', syncSection);
})();
