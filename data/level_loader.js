/**
 * المنصة التعليمية الجزائرية المفتوحة — محمّل حزم الأطوار الكسول (Dynamic Level Lazy Loader)
 * يحمّل ملفات البيانات الخاصة بالطور النشط فقط عند الحاجة لتقليل حجم التحميل الأولي بأكثر من 80%
 * متوافق كلياً مع بيئات الاختبار التي تحمّل البيانات مسبقاً بشكل متزامن (Node VM)
 */

(function () {
  'use strict';

  const DEFAULT_BUNDLES = {
    '3as': [
      'data/philosophy.js',
      'data/islamic.js',
      'data/history.js',
      'data/english.js',
      'data/french.js',
      'data/arabic.js',
      'data/math.js',
      'data/registry.js'
    ],
    '4am': [
      'data/four_am.js',
      'data/registry_4am.js'
    ],
    '1am': [
      'data/one_am.js',
      'data/registry_1am.js'
    ],
    '2am': [
      'data/two_am.js',
      'data/registry_2am.js'
    ],
    '3am': [
      'data/three_am.js',
      'data/registry_3am.js'
    ],
    '1as': [
      'data/one_as_lettres.js',
      'data/registry_1as_lettres.js'
    ]
  };

  const pendingLoads = new Map();
  const loadedScripts = new Set();

  function getBundles() {
    return (typeof window !== 'undefined' && window.LEVEL_BUNDLES) ? window.LEVEL_BUNDLES : DEFAULT_BUNDLES;
  }

  function isLoaded(levelId) {
    if (typeof window === 'undefined') return true;
    const lvl = levelId || '3as';
    if (lvl === '3am') {
      return !!(window.PlatformData3AM && Object.keys(window.PlatformData3AM).length > 0 && window.PlatformRegistry3AM);
    }
    if (lvl === '4am') {
      return !!(window.PlatformData4AM && Object.keys(window.PlatformData4AM).length > 0 && window.PlatformRegistry4AM);
    }
    if (lvl === '1as') {
      return !!(window.PlatformData1AS && Object.keys(window.PlatformData1AS).length > 0 && window.PlatformRegistry1AS);
    }
    if (lvl === '1am') {
      return !!(window.PlatformData1AM && Object.keys(window.PlatformData1AM).length > 0 && window.PlatformRegistry1AM);
    }
    if (lvl === '2am') {
      return !!(window.PlatformData2AM && Object.keys(window.PlatformData2AM).length > 0 && window.PlatformRegistry2AM);
    }
    // 3as default
    return !!(window.PlatformData && window.PlatformData['الفلسفة'] && window.PlatformRegistry && Object.keys(window.PlatformRegistry).length > 0);
  }

  function loadScriptOnce(src) {
    if (loadedScripts.has(src)) return Promise.resolve();
    if (typeof document === 'undefined' || !document.createElement) return Promise.resolve();

    const existing = document.querySelector && document.querySelector(`script[data-lazy-src="${src}"]`);
    if (existing && existing.getAttribute('data-loaded') === 'true') {
      loadedScripts.add(src);
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.setAttribute('data-lazy-src', src);
      s.onload = () => {
        s.setAttribute('data-loaded', 'true');
        loadedScripts.add(src);
        resolve();
      };
      s.onerror = () => reject(new Error(`تعذر تحميل ملف البيانات: ${src}`));
      (document.body || document.head).appendChild(s);
    });
  }

  function ensureLevelLoaded(levelId) {
    const lvl = levelId || '3as';
    if (isLoaded(lvl)) {
      return Promise.resolve(true);
    }
    if (pendingLoads.has(lvl)) {
      return pendingLoads.get(lvl);
    }

    const bundles = getBundles();
    const files = bundles[lvl] || [];
    if (files.length === 0) {
      return Promise.resolve(false);
    }

    // تحميل متسلسل لضمان توفر PlatformData قبل تنفيذ ملف السجل Registry
    const promise = files.reduce(
      (chain, src) => chain.then(() => loadScriptOnce(src)),
      Promise.resolve()
    )
      .then(() => true)
      .catch((err) => {
        pendingLoads.delete(lvl);
        throw err;
      });

    pendingLoads.set(lvl, promise);
    return promise;
  }

  if (typeof window !== 'undefined') {
    window.LevelLoader = {
      getBundles,
      isLoaded,
      ensureLevelLoaded
    };
  }
})();
