import { ref } from "vue";

function detectInitialTheme() {
  try {
    const saved = localStorage.getItem("fuelcoder-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch (_) {
    /* ignore */
  }
  return "light";
}

const theme = ref(detectInitialTheme());

export function applyThemeToDocument(mode = theme.value) {
  const normalized = mode === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", normalized);
  document.documentElement.style.colorScheme = normalized;

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute(
      "content",
      normalized === "dark" ? "#0B0B0D" : "#FFFFFF"
    );
  }
}

export function useTheme() {
  function setTheme(next) {
    theme.value = next === "dark" ? "dark" : "light";
    try {
      localStorage.setItem("fuelcoder-theme", theme.value);
    } catch (_) {
      /* ignore */
    }
    applyThemeToDocument(theme.value);
  }

  function toggleTheme() {
    setTheme(theme.value === "dark" ? "light" : "dark");
  }

  return {
    theme,
    setTheme,
    toggleTheme,
    applyThemeToDocument,
  };
}
