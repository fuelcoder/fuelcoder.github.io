<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "../composables/useI18n";
import { useTheme } from "../composables/useTheme";

const route = useRoute();
const router = useRouter();
const { lang, setLang, t } = useI18n();
const { theme, toggleTheme } = useTheme();
const siteIcon = `${import.meta.env.BASE_URL}assets/site-icon.jpg`;

const isHome = computed(() => route.name === "home");
const isProductPage = computed(
  () =>
    route.name === "codog" ||
    route.name === "catcut" ||
    route.name === "roostime"
);

function goHomeTop(e) {
  e.preventDefault();
  if (isHome.value) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    router.push({ name: "home" });
  }
}

function goProducts(e) {
  e.preventDefault();
  if (isHome.value) {
    const el = document.getElementById("products");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  } else {
    router.push({ name: "home", hash: "#products" });
  }
}

function goIdeas(e) {
  e.preventDefault();
  if (isHome.value) {
    const el = document.getElementById("ideas");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  } else {
    router.push({ name: "home", hash: "#ideas" });
  }
}

function switchLanguage(nextLang) {
  setLang(nextLang, route.meta.pageKey || "home");
}
</script>

<template>
  <header class="nav-bar">
    <div class="nav-inner">
      <a
        class="brand"
        href="#/"
        aria-label="FuelCoder's Zoo Home"
        @click="goHomeTop"
      >
        <img
          class="brand-avatar"
          :src="siteIcon"
          alt="FuelCoder's Zoo icon"
          width="28"
          height="28"
        />
        <span class="brand-name">FuelCoder's Zoo</span>
      </a>

      <nav class="nav-links" aria-label="Primary Navigation">
        <a
          href="#/"
          :class="{ 'is-current': isHome }"
          @click="goHomeTop"
        >
          {{ t("nav.home") }}
        </a>
        <a
          href="#/#products"
          :class="{ 'is-current': isProductPage }"
          @click="goProducts"
        >
          {{ t("nav.products") }}
        </a>
        <a href="#/#ideas" @click="goIdeas">Idea</a>
      </nav>

      <div class="nav-actions">
        <div
          class="lang-switch"
          role="group"
          aria-label="Language Switcher"
          :data-lang-current="lang"
        >
          <span class="lang-thumb" aria-hidden="true"></span>
          <button
            type="button"
            class="lang-btn"
            :class="{ 'is-active': lang === 'zh' }"
            :aria-pressed="lang === 'zh'"
            @click="switchLanguage('zh')"
          >
            中文
          </button>
          <button
            type="button"
            class="lang-btn"
            :class="{ 'is-active': lang === 'en' }"
            :aria-pressed="lang === 'en'"
            @click="switchLanguage('en')"
          >
            EN
          </button>
        </div>

        <button
          type="button"
          class="nav-icon-btn theme-toggle-btn"
          :aria-label="theme === 'dark' ? t('theme.toLight') : t('theme.toDark')"
          :title="theme === 'dark' ? t('theme.toLight') : t('theme.toDark')"
          @click="toggleTheme"
        >
          <!-- Sun Icon (shown in Dark Mode to switch to Light) -->
          <svg
            v-if="theme === 'dark'"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            stroke-width="1.85"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
            />
          </svg>
          <!-- Moon Icon (shown in Light Mode to switch to Dark) -->
          <svg
            v-else
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.85"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z" />
          </svg>
        </button>

        <a
          class="nav-icon-btn"
          href="https://github.com/fuelcoder"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub · fuelcoder"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
            />
          </svg>
        </a>
      </div>
    </div>
  </header>
</template>
