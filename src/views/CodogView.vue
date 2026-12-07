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

const product = PRODUCTS.codog;
const otherProduct = PRODUCTS.catcut;
const recommendedAsset = computed(() => getRecommendedAsset("codog"));
</script>

<template>
  <div ref="rootRef">
    <!-- Product Hero & Feature Showcase -->
    <section class="product-page-hero" aria-labelledby="codog-title">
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
                alt="codog app icon"
                width="92"
                height="92"
              />
              <div class="product-heading-group">
                <div class="product-title-row">
                  <h1 class="product-name" id="codog-title">codog</h1>
                  <span class="version-badge">{{ getVersion("codog") }}</span>
                </div>
                <p class="product-category">{{ t("codog.category") }}</p>
              </div>
            </div>

            <p class="product-lead">{{ t("codog.lead") }}</p>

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
                @click="openDownloadSheet('codog')"
              >
                {{ t("actions.downloadDirect") }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                @click="openDownloadSheet('codog')"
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
              <div class="tile-icon tile-icon-blue" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2.5" y="4" width="13" height="10" rx="2" />
                  <path d="M6.5 17.5h5" />
                  <rect x="14.5" y="9" width="7" height="11.5" rx="1.8" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("codog.f1.title") }}</h2>
              <p class="tile-desc">{{ t("codog.f1.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-indigo" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 3l7 3v5.5c0 4.6-3 8.5-7 9.5-4-1-7-4.9-7-9.5V6l7-3Z" />
                  <path d="M9.5 12l1.8 1.8L15 10" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("codog.f2.title") }}</h2>
              <p class="tile-desc">{{ t("codog.f2.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-teal" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="8" cy="12" r="3.5" />
                  <path d="M11.5 12H21" />
                  <path d="M17.5 12v3" />
                  <path d="M20.5 12v2.2" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("codog.f3.title") }}</h2>
              <p class="tile-desc">{{ t("codog.f3.desc") }}</p>
            </div>

            <div class="bento-tile">
              <div class="tile-icon tile-icon-slate" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
                  <circle cx="12" cy="12" r="2.75" />
                  <path d="M4 4l16 16" />
                </svg>
              </div>
              <h2 class="tile-title">{{ t("codog.f4.title") }}</h2>
              <p class="tile-desc">{{ t("codog.f4.desc") }}</p>
            </div>
          </div>

          <!-- Supported Platforms Strip -->
          <div class="platform-bar">
            <span class="platform-label">{{ t("platforms.supported") }}</span>
            <ul class="platform-list" aria-label="codog supported platforms">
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

    <!-- Workflow Section -->
    <section class="detail-section" aria-labelledby="codog-workflow-title">
      <div class="container">
        <div class="section-header reveal">
          <p class="section-eyebrow">{{ t("codog.workflow.eyebrow") }}</p>
          <h2 class="section-title" id="codog-workflow-title">
            {{ t("codog.workflow.title") }}
          </h2>
        </div>

        <div class="steps-grid">
          <div class="step-card reveal">
            <span class="step-num">STEP 01</span>
            <h3 class="step-title">{{ t("codog.s1.title") }}</h3>
            <p class="step-desc">{{ t("codog.s1.desc") }}</p>
          </div>

          <div class="step-card reveal">
            <span class="step-num">STEP 02</span>
            <h3 class="step-title">{{ t("codog.s2.title") }}</h3>
            <p class="step-desc">{{ t("codog.s2.desc") }}</p>
          </div>

          <div class="step-card reveal">
            <span class="step-num">STEP 03</span>
            <h3 class="step-title">{{ t("codog.s3.title") }}</h3>
            <p class="step-desc">{{ t("codog.s3.desc") }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Switch to catcut -->
    <section class="next-app-section">
      <div class="container">
        <RouterLink class="next-app-card reveal" :to="otherProduct.route">
          <div class="next-app-left">
            <img
              class="app-icon app-icon-md"
              :src="otherProduct.icon"
              alt="catcut icon"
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
