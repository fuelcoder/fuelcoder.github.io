<script setup>
import { ref } from "vue";
import ProductCard3D from "../components/ProductCard3D.vue";
import IdeaContactSection from "../components/IdeaContactSection.vue";
import { PRODUCT_LIST } from "../data/products";
import { useI18n } from "../composables/useI18n";
import { useReveal } from "../composables/useReveal";

const rootRef = ref(null);
const { t } = useI18n();
useReveal(rootRef);

const avatarSrc = `${import.meta.env.BASE_URL}assets/site-icon.jpg`;

function scrollToProducts(e) {
  e.preventDefault();
  const el = document.getElementById("products");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
</script>

<template>
  <div ref="rootRef">
    <!-- Full-Viewport Hero Section (React.dev-inspired Centered Stage) -->
    <section class="hero hero-fullscreen" aria-labelledby="hero-title">
      <div class="hero-ambient" aria-hidden="true">
        <span class="hero-orb hero-orb-blue"></span>
        <span class="hero-orb hero-orb-warm"></span>
      </div>

      <div class="container hero-container">
        <!-- Centered Avatar Medallion -->
        <div class="hero-avatar-wrap reveal">
          <div class="hero-avatar-glow" aria-hidden="true"></div>
          <img
            class="hero-avatar"
            :src="avatarSrc"
            alt="FuelCoder's Zoo Avatar"
            width="108"
            height="108"
          />
        </div>

        <!-- Artistic Wordmark Title -->
        <h1 class="hero-title hero-title-art reveal" id="hero-title">
          <span class="hero-title-main">FuelCoder's</span>
          <span class="hero-title-accent">Zoo</span>
        </h1>

        <p class="hero-praise reveal">Praise to God</p>

        <!-- Styled Scripture Quote Card -->
        <figure class="hero-verse reveal">
          <blockquote class="hero-verse-text">
            “We know that for those who love God all things work together for
            good, for those who are called according to his purpose.”
          </blockquote>
          <figcaption class="hero-verse-ref">
            <span class="verse-dash" aria-hidden="true"></span>
            <span>Romans 8:28</span>
            <span class="verse-dash" aria-hidden="true"></span>
          </figcaption>
        </figure>

        <!-- Primary Actions -->
        <div class="hero-actions reveal">
          <a
            class="btn btn-primary btn-hero"
            href="#/#products"
            @click="scrollToProducts"
          >
            {{ t("hero.ctaPrimary") }}
          </a>
          <a
            class="btn btn-ghost-pill"
            href="https://github.com/fuelcoder"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{{ t("hero.ctaSecondary") }}</span>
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

      <!-- Subtle Scroll-Down Cue -->
      <a
        class="hero-scroll-cue"
        href="#/#products"
        :aria-label="t('hero.scrollHint')"
        :title="t('hero.scrollHint')"
        @click="scrollToProducts"
      >
        <svg
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </section>

    <!-- Collectible 3D Product Cards Showcase (Appears on Scroll) -->
    <section
      class="deck-section"
      id="products"
      aria-labelledby="products-heading"
    >
      <div class="container">
        <div class="section-header section-header-center reveal">
          <h2 class="section-title section-title-art" id="products-heading">
            {{ t("products.title") }}
          </h2>
          <span class="section-title-accent" aria-hidden="true"></span>
          <div class="hero-motto-pill" :aria-label="t('products.clickHint')">
            <span class="motto-dot" aria-hidden="true"></span>
            <span class="hero-motto-text">{{ t("products.clickHint") }}</span>
            <span class="motto-dot" aria-hidden="true"></span>
          </div>
        </div>

        <div class="card-deck">
          <ProductCard3D
            v-for="product in PRODUCT_LIST"
            :key="product.key"
            :product="product"
          />
        </div>
      </div>
    </section>

    <!-- Ideas & Contact Section -->
    <IdeaContactSection />
  </div>
</template>
