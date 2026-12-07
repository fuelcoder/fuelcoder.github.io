<script setup>
import { computed, ref } from "vue";
import { PRODUCTS } from "../data/products";
import { useI18n } from "../composables/useI18n";
import { useReleases } from "../composables/useReleases";
import { useReveal } from "../composables/useReveal";

const rootRef = ref(null);
const { lang, t } = useI18n();
const { getVersion, getRecommendedAsset, openDownloadSheet } = useReleases();
useReveal(rootRef);

const product = PRODUCTS.roostime;
const otherProduct = PRODUCTS.codog;

const recommendedAsset = computed(() => getRecommendedAsset("roostime"));
</script>

<template>
  <div ref="rootRef">
    <!-- Product Hero & Feature Showcase -->
    <section
      class="product-page-hero product-page-hero-roostime"
      aria-labelledby="roostime-title"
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
                alt="roostime app icon"
                width="92"
                height="92"
              />
              <div class="product-heading-group">
                <div class="product-title-row">
                  <h1 class="product-name" id="roostime-title">roostime</h1>
                  <span class="version-badge">{{ getVersion("roostime") }}</span>
                </div>
                <p class="product-category">{{ t("roostime.category") }}</p>
              </div>
            </div>

            <p class="product-lead">{{ t("roostime.lead") }}</p>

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
                @click="openDownloadSheet('roostime')"
              >
                {{ t("actions.downloadDirect") }}
              </button>

              <button
                type="button"
                class="btn btn-secondary"
                @click="openDownloadSheet('roostime')"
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
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3.5 2" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("roostime.f1.title") }}</h2>
              <p class="tile-desc">{{ t("roostime.f1.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-blue" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="13" r="7.5" />
                  <path d="M12 9.5v3.5l2.5 1.5" />
                  <path d="M5.5 4.5L3 7M18.5 4.5L21 7" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("roostime.f2.title") }}</h2>
              <p class="tile-desc">{{ t("roostime.f2.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-green" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 3h6M12 14l3-3" />
                  <circle cx="12" cy="14" r="7" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("roostime.f3.title") }}</h2>
              <p class="tile-desc">{{ t("roostime.f3.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-purple" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 5L6 9H3v6h3l5 4V5Z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("roostime.f4.title") }}</h2>
              <p class="tile-desc">{{ t("roostime.f4.desc") }}</p>
            </div>
          </div>

          <!-- Supported Platforms Strip -->
          <div class="platform-bar">
            <span class="platform-label">{{ t("platforms.supported") }}</span>
            <ul class="platform-list" aria-label="roostime supported platforms">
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

    <!-- Core Modes Section -->
    <section class="detail-section" aria-labelledby="roostime-modes-title">
      <div class="container">
        <div class="section-header reveal">
          <p class="section-eyebrow">{{ t("roostime.modes.eyebrow") }}</p>
          <h2 class="section-title" id="roostime-modes-title">
            {{ t("roostime.modes.title") }}
          </h2>
        </div>

        <div class="steps-grid">
          <div class="step-card reveal">
            <span class="step-num">MODE 01</span>
            <h3 class="step-title">{{ t("roostime.m1.title") }}</h3>
            <p class="step-desc">{{ t("roostime.m1.desc") }}</p>
          </div>

          <div class="step-card reveal">
            <span class="step-num">MODE 02</span>
            <h3 class="step-title">{{ t("roostime.m2.title") }}</h3>
            <p class="step-desc">{{ t("roostime.m2.desc") }}</p>
          </div>

          <div class="step-card reveal">
            <span class="step-num">MODE 03</span>
            <h3 class="step-title">{{ t("roostime.m3.title") }}</h3>
            <p class="step-desc">{{ t("roostime.m3.desc") }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Switch to codog -->
    <section class="next-app-section">
      <div class="container">
        <RouterLink class="next-app-card reveal" :to="otherProduct.route">
          <div class="next-app-left">
            <img
              class="app-icon app-icon-md"
              :src="otherProduct.icon"
              alt="codog icon"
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
