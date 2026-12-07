<script setup>
import { watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import NavBar from "./components/NavBar.vue";
import SiteFooter from "./components/SiteFooter.vue";
import DownloadSheet from "./components/DownloadSheet.vue";
import { useI18n } from "./composables/useI18n";
import { useReleases } from "./composables/useReleases";

const route = useRoute();
const { lang, t, syncDocumentMeta } = useI18n();
const { fetchLatestRelease } = useReleases();

watch(
  [() => route.meta.pageKey, lang],
  ([pageKey]) => {
    syncDocumentMeta(pageKey || "home");
  },
  { immediate: true }
);

onMounted(() => {
  fetchLatestRelease("codog");
  fetchLatestRelease("catcut");
});
</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#main">{{ t("a11y.skip") }}</a>

    <NavBar />

    <main id="main">
      <RouterView v-slot="{ Component, route: currentRoute }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" :key="currentRoute.path" />
        </Transition>
      </RouterView>
    </main>

    <SiteFooter />
    <DownloadSheet />
  </div>
</template>
