(() => {
  'use strict';

  const key = 'laser-view-language';
  const supported = new Set(['en', 'zh-Hans']);
  const root = document.documentElement;

  function preferredLanguage() {
    try {
      const preference = localStorage.getItem(key);
      if (supported.has(preference)) return preference;
    } catch (_) {
      // The site remains usable when storage is unavailable.
    }
    const browserLanguage = navigator.language || 'en';
    return /^zh(?:-|$)/i.test(browserLanguage) ? 'zh-Hans' : 'en';
  }

  function useLanguage(language, remember = false) {
    if (!supported.has(language)) return;
    root.lang = language;
    root.dataset.language = language;
    if (remember) {
      try { localStorage.setItem(key, language); } catch (_) { /* private browsing */ }
    }

    const suffix = language === 'zh-Hans' ? 'Zh' : 'En';
    for (const element of document.querySelectorAll('[data-title-en]')) {
      element.textContent = element.dataset[`title${suffix}`];
    }
    for (const element of document.querySelectorAll('[data-content-en]')) {
      element.setAttribute('content', element.dataset[`content${suffix}`]);
    }
    for (const element of document.querySelectorAll('[data-alt-en]')) {
      element.alt = element.dataset[`alt${suffix}`];
    }
    for (const element of document.querySelectorAll('[data-aria-en]')) {
      element.setAttribute('aria-label', element.dataset[`aria${suffix}`]);
    }
    for (const toggle of document.querySelectorAll('[data-language-toggle]')) {
      toggle.hidden = false;
      toggle.setAttribute('aria-label', language === 'en' ? 'Switch to Simplified Chinese' : '切换至英文');
    }
  }

  const initial = preferredLanguage();
  useLanguage(initial);
  document.addEventListener('DOMContentLoaded', () => {
    useLanguage(initial);
    document.querySelectorAll('[data-language-toggle]').forEach(toggle => {
      toggle.addEventListener('click', () => {
        useLanguage(root.dataset.language === 'en' ? 'zh-Hans' : 'en', true);
      });
    });
  });
})();
