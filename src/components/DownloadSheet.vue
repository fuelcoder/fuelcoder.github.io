<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { PRODUCTS } from "../data/products";
import { isR2GatewayEnabled } from "../data/download";
import { useI18n } from "../composables/useI18n";
import { formatBytes, useReleases } from "../composables/useReleases";

const { lang, t } = useI18n();
const {
  activeModalProduct,
  visitorOS,
  getVersion,
  getDownloadUrl,
  getProductAssets,
  scoreAssetMatch,
  closeDownloadSheet,
} = useReleases();

const copied = ref(false);
const dialogRef = ref(null);
const r2Enabled = isR2GatewayEnabled();

const product = computed(() =>
  activeModalProduct.value ? PRODUCTS[activeModalProduct.value] : null
);

const xattrCommand = computed(() =>
  product.value ? `xattr -cr /Applications/${product.value.appBundle}` : ""
);

const items = computed(() => {
  if (!product.value) return [];
  const raw = getProductAssets(product.value.key).map((a) => ({
    osKey: a.osKey,
    archKey: a.archKey,
    label: a.label[lang.value],
    fileText: a.name,
    sizeText: formatBytes(a.size),
    url: a.url,
    githubUrl: a.githubUrl,
    isDirect: a.isDirect,
    order: a.order,
    matchScore: scoreAssetMatch(a, visitorOS),
  }));

  const maxScore = raw.reduce((acc, item) => Math.max(acc, item.matchScore), 0);

  return raw
    .map((item) => ({
      ...item,
      isBestMatch: maxScore > 0 && item.matchScore === maxScore,
      isOsMatch: item.matchScore > 0,
    }))
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      return a.order - b.order;
    });
});

const hasRecommended = computed(
  () => Boolean(visitorOS.name) && items.value.some((item) => item.isOsMatch)
);

const osHintText = computed(() => {
  if (hasRecommended.value) {
    return t("modal.detectedOs").replace("{os}", visitorOS.name);
  }
  if (visitorOS.name) {
    return t("modal.unmatchedOs").replace("{os}", visitorOS.name);
  }
  return t("modal.unknownOs");
});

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
            <div
              class="sheet-os-hint"
              :class="{ 'sheet-os-hint-warn': !hasRecommended }"
            >
              {{ osHintText }}
            </div>

            <div v-if="r2Enabled" class="sheet-r2-note">
              {{ t("modal.r2FastHint") }}
            </div>

            <div class="sheet-assets">
              <div
                v-for="(item, idx) in items"
                :key="`${item.fileText}-${idx}`"
                class="asset-row"
                :class="{ 'is-recommended': item.isBestMatch }"
              >
                <div class="asset-main">
                  <div class="asset-label-row">
                    <span class="asset-os">{{ item.label }}</span>
                    <span v-if="item.isBestMatch" class="asset-rec-tag">
                      {{ t("modal.recommended") }}
                    </span>
                    <span v-if="item.sizeText" class="asset-size">
                      {{ item.sizeText }}
                    </span>
                  </div>
                  <span class="asset-file">{{ item.fileText }}</span>
                </div>

                <div class="asset-actions">
                  <a
                    class="asset-dl"
                    :href="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ item.isDirect ? t("modal.download") : t("modal.goRelease") }}
                  </a>
                  <a
                    v-if="r2Enabled && item.isDirect && item.githubUrl && item.githubUrl !== item.url"
                    class="asset-dl asset-dl-secondary"
                    :href="item.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {{ t("modal.githubBackup") }}
                  </a>
                </div>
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
