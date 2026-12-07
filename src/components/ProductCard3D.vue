<script setup>
import { ref } from "vue";
import PlatformIcons from "./PlatformIcons.vue";
import { useI18n } from "../composables/useI18n";
import { useReleases } from "../composables/useReleases";

defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const { t } = useI18n();
const { getVersion } = useReleases();

const isTilting = ref(false);
const cardStyle = ref({});

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const MAX_TILT = 10;

function onPointerEnter(e) {
  if (prefersReducedMotion || e.pointerType === "touch") return;
  isTilting.value = true;
}

function onPointerMove(e) {
  if (prefersReducedMotion || e.pointerType === "touch") return;
  const rect = e.currentTarget.getBoundingClientRect();
  const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

  const ry = (px - 0.5) * (MAX_TILT * 2);
  const rx = (0.5 - py) * (MAX_TILT * 2);

  cardStyle.value = {
    "--rx": `${rx.toFixed(2)}deg`,
    "--ry": `${ry.toFixed(2)}deg`,
    "--mx": `${(px * 100).toFixed(1)}%`,
    "--my": `${(py * 100).toFixed(1)}%`,
    "--holo-x": `${(px * 100).toFixed(1)}%`,
    "--holo-y": `${(py * 100).toFixed(1)}%`,
  };
}

function onPointerLeave() {
  isTilting.value = false;
  cardStyle.value = {
    "--rx": "0deg",
    "--ry": "0deg",
    "--mx": "50%",
    "--my": "50%",
    "--holo-x": "50%",
    "--holo-y": "50%",
  };
}
</script>

<template>
  <div class="deck-card-wrap reveal">
    <RouterLink
      class="deck-card"
      :class="[`deck-card-${product.theme}`, { 'is-tilting': isTilting }]"
      :to="product.route"
      :style="cardStyle"
      :aria-labelledby="`card-${product.key}-title`"
      @pointerenter="onPointerEnter"
      @pointermove="onPointerMove"
      @pointerleave="onPointerLeave"
    >
      <div
        class="card-bg-orb"
        :class="`card-bg-orb-${product.theme}`"
        aria-hidden="true"
      ></div>
      <div class="card-holo" aria-hidden="true"></div>
      <div class="card-glare" aria-hidden="true"></div>
      <div class="card-border-shine" aria-hidden="true"></div>

      <div class="card-inner">
        <div class="card-top-bar">
          <span class="version-badge">{{ getVersion(product.key) }}</span>
        </div>

        <div class="card-emblem-stage">
          <div
            class="emblem-halo"
            :class="`emblem-halo-${product.theme}`"
            aria-hidden="true"
          ></div>
          <img
            class="app-icon app-icon-card"
            :src="product.icon"
            :alt="`${product.name} app icon`"
            width="112"
            height="112"
          />
        </div>

        <div class="card-copy">
          <h3 class="card-name" :id="`card-${product.key}-title`">
            {{ product.name }}
          </h3>
          <p class="card-subtitle">{{ t(product.categoryKey) }}</p>
          <p class="card-summary">{{ t(product.summaryKey) }}</p>
        </div>

        <div class="card-footer-bar">
          <PlatformIcons :platforms="product.cardPlatforms" />
          <span class="card-cta">
            <span>{{ t("card.explore") }}</span>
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
              <path d="M6 3.5L10.5 8L6 12.5" />
            </svg>
          </span>
        </div>
      </div>
    </RouterLink>
  </div>
</template>
