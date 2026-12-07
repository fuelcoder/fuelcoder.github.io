import { ref } from "vue";
import { TRANSLATIONS } from "../data/i18n";

function detectInitialLang() {
  try {
    const saved = localStorage.getItem("fuelcoder-lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch (_) {
    /* ignore */
  }
  const browserLang = (navigator.language || "zh").toLowerCase();
  return browserLang.startsWith("zh") ? "zh" : "en";
}

const lang = ref(detectInitialLang());

export function syncDocumentMeta(pageKey = "home") {
  const dict = TRANSLATIONS[lang.value] || TRANSLATIONS.zh;
  const pageMeta = (dict.meta && dict.meta[pageKey]) || dict.meta.home;

  document.documentElement.lang = lang.value === "zh" ? "zh-CN" : "en";
  document.title = pageMeta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", pageMeta.description);
  }
}

export function useI18n() {
  function setLang(nextLang, currentPageKey = "home") {
    lang.value = nextLang === "en" ? "en" : "zh";
    try {
      localStorage.setItem("fuelcoder-lang", lang.value);
    } catch (_) {
      /* ignore */
    }
    syncDocumentMeta(currentPageKey);
  }

  function t(key) {
    const dict = TRANSLATIONS[lang.value] || TRANSLATIONS.zh;
    return dict[key] || key;
  }

  return {
    lang,
    setLang,
    t,
    syncDocumentMeta,
  };
}
