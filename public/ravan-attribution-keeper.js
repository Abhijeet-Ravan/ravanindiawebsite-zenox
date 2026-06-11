
(function () {
  if (window.__RAVAN_ATTRIBUTION_KEEPER_LOADED__) return;
  window.__RAVAN_ATTRIBUTION_KEEPER_LOADED__ = true;

  const CONFIG = {
    rootCookieDomain: ".ravan.ai",

    allowedDomains: [
      "ravan.ai",
      "www.ravan.ai",
      "app.ravan.ai"
    ],

    cookieDays: 90,

    storageKeys: {
      firstTouch: "ravan_first_touch_params",
      lastTouch: "ravan_last_touch_params",
      meta: "ravan_attribution_meta"
    },

    cookieNames: {
      firstTouch: "ravan_first_touch_params",
      lastTouch: "ravan_last_touch_params",
      meta: "ravan_attribution_meta"
    }
  };

  const BLOCKED_PARAM_KEYWORDS = [
    "password",
    "pass",
    "pwd",
    "token",
    "secret",
    "auth",
    "session",
    "jwt",
    "access_token",
    "refresh_token",
    "code"
  ];

  function isAllowedDomain(hostname) {
    return (
      CONFIG.allowedDomains.includes(hostname) ||
      hostname.endsWith(".ravan.ai")
    );
  }

  function isBlockedParam(key) {
    const lowerKey = String(key || "").toLowerCase();

    return BLOCKED_PARAM_KEYWORDS.some(function (blocked) {
      return lowerKey.includes(blocked);
    });
  }

  function getCurrentUrlParams() {
    const currentParams = new URLSearchParams(window.location.search);
    const cleanParams = new URLSearchParams();

    currentParams.forEach(function (value, key) {
      if (!key || !value) return;
      if (isBlockedParam(key)) return;

      cleanParams.set(key, value);
    });

    return cleanParams;
  }

  function hasParams(params) {
    return Array.from(params.keys()).length > 0;
  }

  function paramsToString(params) {
    return params ? params.toString() : "";
  }

  function stringToParams(value) {
    return value ? new URLSearchParams(value) : new URLSearchParams();
  }

  function safeLocalStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function safeLocalStorageGet(key) {
    try {
      return localStorage.getItem(key) || "";
    } catch (e) {
      return "";
    }
  }

  function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    const encodedValue = encodeURIComponent(value);

    document.cookie =
      name + "=" + encodedValue +
      "; expires=" + expires +
      "; path=/" +
      "; domain=" + CONFIG.rootCookieDomain +
      "; SameSite=Lax" +
      "; Secure";

    document.cookie =
      name + "=" + encodedValue +
      "; expires=" + expires +
      "; path=/" +
      "; SameSite=Lax" +
      "; Secure";
  }

  function getCookie(name) {
    const cookies = document.cookie ? document.cookie.split("; ") : [];

    for (let i = 0; i < cookies.length; i++) {
      const parts = cookies[i].split("=");
      const cookieName = parts[0];

      if (cookieName === name) {
        return decodeURIComponent(parts.slice(1).join("="));
      }
    }

    return "";
  }

  function saveValue(storageKey, cookieName, value) {
    safeLocalStorageSet(storageKey, value);
    setCookie(cookieName, value, CONFIG.cookieDays);
  }

  function getSavedValue(storageKey, cookieName) {
    return safeLocalStorageGet(storageKey) || getCookie(cookieName) || "";
  }

  function getMetaData() {
    const savedMetaRaw = getSavedValue(CONFIG.storageKeys.meta, CONFIG.cookieNames.meta);

    let savedMeta = {};
    try {
      savedMeta = savedMetaRaw ? JSON.parse(savedMetaRaw) : {};
    } catch (e) {
      savedMeta = {};
    }

    const now = new Date().toISOString();

    const meta = {
      first_landing_page: savedMeta.first_landing_page || window.location.href,
      first_landing_path: savedMeta.first_landing_path || window.location.pathname,
      first_referrer: savedMeta.first_referrer || document.referrer || "",
      first_seen_at: savedMeta.first_seen_at || now,

      last_landing_page: window.location.href,
      last_landing_path: window.location.pathname,
      last_referrer: document.referrer || savedMeta.last_referrer || "",
      last_seen_at: now
    };

    return meta;
  }

  function saveAttribution() {
    const currentParams = getCurrentUrlParams();
    const currentParamString = paramsToString(currentParams);

    const existingFirstTouch = getSavedValue(
      CONFIG.storageKeys.firstTouch,
      CONFIG.cookieNames.firstTouch
    );

    if (hasParams(currentParams)) {
      if (!existingFirstTouch) {
        saveValue(
          CONFIG.storageKeys.firstTouch,
          CONFIG.cookieNames.firstTouch,
          currentParamString
        );
      }

      saveValue(
        CONFIG.storageKeys.lastTouch,
        CONFIG.cookieNames.lastTouch,
        currentParamString
      );
    }

    const meta = getMetaData();

    saveValue(
      CONFIG.storageKeys.meta,
      CONFIG.cookieNames.meta,
      JSON.stringify(meta)
    );
  }

  function getFirstTouchParams() {
    return stringToParams(
      getSavedValue(CONFIG.storageKeys.firstTouch, CONFIG.cookieNames.firstTouch)
    );
  }

  function getLastTouchParams() {
    const currentParams = getCurrentUrlParams();

    if (hasParams(currentParams)) {
      return currentParams;
    }

    return stringToParams(
      getSavedValue(CONFIG.storageKeys.lastTouch, CONFIG.cookieNames.lastTouch)
    );
  }

  function getSavedMeta() {
    const metaRaw = getSavedValue(CONFIG.storageKeys.meta, CONFIG.cookieNames.meta);

    try {
      return metaRaw ? JSON.parse(metaRaw) : {};
    } catch (e) {
      return {};
    }
  }

  function addTrackingToUrl(originalUrl) {
    try {
      const url = new URL(originalUrl, window.location.origin);

      if (!isAllowedDomain(url.hostname)) {
        return originalUrl;
      }

      const lastTouchParams = getLastTouchParams();

      lastTouchParams.forEach(function (value, key) {
        if (!url.searchParams.has(key)) {
          url.searchParams.set(key, value);
        }
      });

      return url.toString();
    } catch (e) {
      return originalUrl;
    }
  }

  function shouldSkipHref(href) {
    if (!href) return true;

    return (
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("javascript:")
    );
  }

  function updateAllLinks() {
    const links = document.querySelectorAll("a[href]");

    links.forEach(function (link) {
      const href = link.getAttribute("href");

      if (shouldSkipHref(href)) return;

      link.href = addTrackingToUrl(href);
    });
  }

  function addHiddenInput(form, name, value) {
    if (!name || value === undefined || value === null || value === "") return;

    let input = form.querySelector('input[name="' + CSS.escape(name) + '"]');

    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      form.appendChild(input);
    }

    input.value = value;
  }

  function updateAllForms() {
    const forms = document.querySelectorAll("form");

    forms.forEach(function (form) {
      const action = form.getAttribute("action");

      if (action && !shouldSkipHref(action)) {
        form.action = addTrackingToUrl(action);
      }

      const firstTouchParams = getFirstTouchParams();
      const lastTouchParams = getLastTouchParams();
      const meta = getSavedMeta();

      lastTouchParams.forEach(function (value, key) {
        addHiddenInput(form, key, value);
        addHiddenInput(form, "last_" + key, value);
      });

      firstTouchParams.forEach(function (value, key) {
        addHiddenInput(form, "first_" + key, value);
      });

      Object.keys(meta).forEach(function (key) {
        addHiddenInput(form, key, meta[key]);
      });
    });
  }

  function updateEverything() {
    updateAllLinks();
    updateAllForms();
  }

  function init() {
    saveAttribution();
    updateEverything();

    document.addEventListener("click", function (event) {
      const link = event.target.closest("a[href]");

      if (link) {
        link.href = addTrackingToUrl(link.href);
      }
    }, true);

    document.addEventListener("submit", function () {
      updateAllForms();
    }, true);

    if (document.body) {
      const observer = new MutationObserver(function () {
        updateEverything();
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
