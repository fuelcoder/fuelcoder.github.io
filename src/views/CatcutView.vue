<script setup>
import { computed, ref } from "vue";
import { PRODUCTS } from "../data/products";
import { useI18n } from "../composables/useI18n";
import { useReleases } from "../composables/useReleases";
import { useReveal } from "../composables/useReveal";

const rootRef = ref(null);
const cliCopied = ref(false);
const { lang, t } = useI18n();
const { getVersion, getRecommendedAsset, openDownloadSheet } = useReleases();
useReveal(rootRef);

const product = PRODUCTS.catcut;
const otherProduct = PRODUCTS.roostime;
const recommendedAsset = computed(() => getRecommendedAsset("catcut"));

const CLI_EXAMPLES = `catcut -i input.mp4 -m cut-avg -s 2 -u gb
catcut -i input.mp4 -m cut-max -s 500 -u mb
catcut -i ./output -m recover -o ./recovered.mp4`;

async function copyCli() {
  try {
    await navigator.clipboard.writeText(CLI_EXAMPLES);
    cliCopied.value = true;
    setTimeout(() => {
      cliCopied.value = false;
    }, 1800);
  } catch (_) {
    /* ignore */
  }
}
</script>

<template>
  <div ref="rootRef">
    <!-- Product Hero & Feature Showcase -->
    <section
      class="product-page-hero product-page-hero-catcut"
      aria-labelledby="catcut-title"
    >
      <div class="container">
        <RouterLink class="back-link reveal" :to="{ name: 'home', hash: '#products' }">
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.9"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M10 3.5L5.5 8L10 12.5" />
          </svg>
          <span>{{ t("nav.backToApps") }}</span>
        </RouterLink>

        <article class="product-card reveal">
          <div class="product-top">
            <div class="product-identity">
              <img
                class="app-icon app-icon-lg"
                :src="product.icon"
                alt="catcut app icon"
                width="92"
                height="92"
              />
              <div class="product-heading-group">
                <div class="product-title-row">
                  <h1 class="product-name" id="catcut-title">catcut</h1>
                  <span class="version-badge">{{ getVersion("catcut") }}</span>
                </div>
                <p class="product-category">{{ t("catcut.category") }}</p>
              </div>
            </div>

            <p class="product-lead">{{ t("catcut.lead") }}</p>

            <div class="product-actions">
              <a
                v-if="recommendedAsset"
                class="btn btn-primary"
                :href="recommendedAsset.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{
                  t("actions.downloadForPlatform").replace(
                    "{platform}",
                    recommendedAsset.label[lang]
                  )
                }}
              </a>
              <button
                v-else
                type="button"
                class="btn btn-primary"
                @click="openDownloadSheet('catcut')"
              >
                {{ t("actions.downloadDirect") }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                @click="openDownloadSheet('catcut')"
              >
                {{ t("actions.platformInstallers") }}
              </button>
              <a
                class="link-chevron"
                :href="product.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{{ t("actions.viewSource") }}</span>
                <svg
                  viewBox="0 0 16 16"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 3.5L10.5 8L6 12.5" />
                </svg>
              </a>
            </div>
          </div>

          <!-- Bento Highlights -->
          <div class="bento-grid">
            <div class="bento-tile">
              <div class="tile-icon tile-icon-orange" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M13 2.5L4.5 13.5H12L11 21.5L19.5 10.5H12L13 2.5Z" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("catcut.f1.title") }}</h2>
              <p class="tile-desc">{{ t("catcut.f1.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-purple" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="M7.5 5v14M16.5 5v14M3 9.5h4.5M3 14.5h4.5M16.5 9.5H21M16.5 14.5H21" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("catcut.f2.title") }}</h2>
              <p class="tile-desc">{{ t("catcut.f2.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-blue" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="6.5" cy="7" r="2.5" />
                  <circle cx="6.5" cy="17" r="2.5" />
                  <path d="M8.7 8.4L19 16.5M8.7 15.6L19 7.5" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("catcut.f3.title") }}</h2>
              <p class="tile-desc">{{ t("catcut.f3.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-green" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
                  <path d="M7.5 10l3 2.5-3 2.5" />
                  <path d="M12.5 15h4" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("catcut.f4.title") }}</h2>
              <p class="tile-desc">{{ t("catcut.f4.desc") }}</p>
            </div>
          </div>

          <!-- Supported Platforms Strip -->
          <div class="platform-bar">
            <span class="platform-label">{{ t("platforms.supported") }}</span>
            <ul class="platform-list" aria-label="catcut supported platforms">
              <li
                v-for="p in product.platformBadges"
                :key="p.label"
                class="platform-pill"
              >
                {{ p.label }}
                <span v-if="p.arch" class="arch-note">{{ p.arch }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <!-- Modes & CLI Section -->
    <section class="detail-section" aria-labelledby="catcut-modes-title">
      <div class="container">
        <div class="section-header reveal">
          <p class="section-eyebrow">{{ t("catcut.modes.eyebrow") }}</p>
          <h2 class="section-title" id="catcut-modes-title">
            {{ t("catcut.modes.title") }}
          </h2>
        </div>

        <div class="steps-grid">
          <div class="step-card reveal">
            <span class="step-num">MODE 01</span>
            <h3 class="step-title">{{ t("catcut.m1.title") }}</h3>
            <p class="step-desc">{{ t("catcut.m1.desc") }}</p>
          </div>

          <div class="step-card reveal">
            <span class="step-num">MODE 02</span>
            <h3 class="step-title">{{ t("catcut.m2.title") }}</h3>
            <p class="step-desc">{{ t("catcut.m2.desc") }}</p>
          </div>

          <div class="step-card reveal">
            <span class="step-num">MODE 03</span>
            <h3 class="step-title">{{ t("catcut.m3.title") }}</h3>
            <p class="step-desc">{{ t("catcut.m3.desc") }}</p>
          </div>
        </div>

        <div class="cli-card reveal">
          <div class="cli-card-header">
            <h3 class="cli-card-title">{{ t("catcut.cli.title") }}</h3>
            <button type="button" class="copy-btn" @click="copyCli">
              {{ cliCopied ? t("modal.copied") : t("modal.copy") }}
            </button>
          </div>
          <pre class="cli-block">{{ CLI_EXAMPLES }}</pre>
        </div>
      </div>
    </section>

    <!-- Switch to roostime -->
    <section class="next-app-section">
      <div class="container">
        <RouterLink class="next-app-card reveal" :to="otherProduct.route">
          <div class="next-app-left">
            <img
              class="app-icon app-icon-md"
              :src="otherProduct.icon"
              :alt="`${otherProduct.name} icon`"
              width="52"
              height="52"
            />
            <div>
              <div class="next-app-kicker">{{ t("next.exploreOther") }}</div>
              <div class="next-app-name">{{ otherProduct.name }}</div>
              <div class="next-app-sub">{{ t(otherProduct.categoryKey) }}</div>
            </div>
          </div>
          <span class="card-cta">
            <span>{{ t("card.explore") }}</span>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 3.5L10.5 8L6 12.5" />
            </svg>
          </span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
