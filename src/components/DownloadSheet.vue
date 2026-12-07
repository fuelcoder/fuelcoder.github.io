<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { PRODUCTS } from "../data/products";
import { useI18n } from "../composables/useI18n";
import { formatBytes, useReleases } from "../composables/useReleases";

const { lang, t } = useI18n();
const {
  releases,
  activeModalProduct,
  visitorOS,
  getVersion,
  getDownloadUrl,
  closeDownloadSheet,
} = useReleases();

const copied = ref(false);
const dialogRef = ref(null);

const product = computed(() =>
  activeModalProduct.value ? PRODUCTS[activeModalProduct.value] : null
);

const xattrCommand = computed(() =>
  product.value ? `xattr -cr /Applications/${product.value.appBundle}` : ""
);

const items = computed(() => {
  if (!product.value) return [];
  const key = product.value.key;
  const live = releases[key];
  const raw =
    live && live.assets && live.assets.length > 0
      ? live.assets.map((a) => ({
          osKey: a.osKey,
          label: a.label[lang.value],
          fileText: a.name,
          sizeText: formatBytes(a.size),
          url: a.url,
          isDirect: true,
        }))
      : product.value.fallbackPlatforms.map((p) => ({
          osKey: p.osKey,
          label: p.label[lang.value],
          fileText: p.hint,
          sizeText: "",
          url: product.value.releasesUrl,
          isDirect: false,
        }));

  return [...raw].sort((a, b) => {
    const aRec = a.osKey === visitorOS.key ? 0 : 1;
    const bRec = b.osKey === visitorOS.key ? 0 : 1;
    return aRec - bRec;
  });
});

const hasRecommended = computed(
  () =>
    Boolean(visitorOS.name) &&
    items.value.some((item) => item.osKey === visitorOS.key)
);

async function copyXattr() {
  if (!xattrCommand.value) return;
  try {
    await navigator.clipboard.writeText(xattrCommand.value);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1800);
  } catch (_) {
    /* ignore */
  }
}

function onKeydown(e) {
  if (e.key === "Escape" && activeModalProduct.value) {
    closeDownloadSheet();
  }
}

watch(activeModalProduct, (val) => {
  copied.value = false;
  document.body.style.overflow = val ? "hidden" : "";
  if (val) {
    requestAnimationFrame(() => {
      dialogRef.value?.focus();
    });
  }
});

onMounted(() => {
  document.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
</script>

<template>
  <Teleport to="body">
    <Transition name="sheet-fade">
      <div
        v-if="product"
        class="sheet-backdrop"
        @click.self="closeDownloadSheet"
      >
        <div
          ref="dialogRef"
          class="sheet-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheet-title"
          tabindex="-1"
        >
          <div class="sheet-header">
            <div class="sheet-app-info">
              <img
                class="app-icon app-icon-md"
                :src="product.icon"
                :alt="`${product.name} icon`"
                width="52"
                height="52"
              />
              <div>
                <div class="sheet-title-row">
                  <h3 class="sheet-title" id="sheet-title">
                    {{ product.name }}
                  </h3>
                  <span class="version-badge">
                    {{ getVersion(product.key) }}
                  </span>
                </div>
                <p class="sheet-subtitle">{{ t(product.categoryKey) }}</p>
              </div>
            </div>

            <button
              type="button"
              class="sheet-close"
              aria-label="Close"
              @click="closeDownloadSheet"
            >
              <svg
                viewBox="0 0 16 16"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" />
              </svg>
            </button>
          </div>

          <div class="sheet-body">
            <div v-if="hasRecommended" class="sheet-os-hint">
              {{ t("modal.detectedOs").replace("{os}", visitorOS.name) }}
            </div>

            <div class="sheet-assets">
              <div
                v-for="(item, idx) in items"
                :key="`${item.fileText}-${idx}`"
                class="asset-row"
                :class="{ 'is-recommended': item.osKey === visitorOS.key }"
              >
                <div class="asset-main">
                  <div class="asset-label-row">
                    <span class="asset-os">{{ item.label }}</span>
                    <span
                      v-if="item.osKey === visitorOS.key"
                      class="asset-rec-tag"
                    >
                      {{ t("modal.recommended") }}
                    </span>
                    <span v-if="item.sizeText" class="asset-size">
                      {{ item.sizeText }}
                    </span>
                  </div>
                  <span class="asset-file">{{ item.fileText }}</span>
                </div>

                <a
                  class="asset-dl"
                  :href="item.url"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ item.isDirect ? t("modal.download") : t("modal.goRelease") }}
                </a>
              </div>
            </div>

            <div class="sheet-tip">
              <div class="sheet-tip-header">
                <span class="sheet-tip-title">
                  {{ t("modal.macosTipTitle") }}
                </span>
              </div>
              <p class="sheet-tip-text">{{ t("modal.macosTipText") }}</p>
              <div class="code-copy-row">
                <code>{{ xattrCommand }}</code>
                <button type="button" class="copy-btn" @click="copyXattr">
                  {{ copied ? t("modal.copied") : t("modal.copy") }}
                </button>
              </div>
            </div>
          </div>

          <div class="sheet-footer">
            <a
              class="btn btn-primary sheet-all-btn"
              :href="getDownloadUrl(product.key)"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t("modal.openReleases") }}
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
