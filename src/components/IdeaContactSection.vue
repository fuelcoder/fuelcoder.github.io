<script setup>
import { computed, ref } from "vue";
import { CONTACT_CONFIG } from "../data/contact";
import { useI18n } from "../composables/useI18n";

const { lang, t } = useI18n();

const copiedField = ref("");

const mailtoHref = computed(() => {
  const subject =
    (CONTACT_CONFIG.emailSubject && CONTACT_CONFIG.emailSubject[lang.value]) ||
    "FuelCoder's Zoo Idea";
  return `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}`;
});

async function copyValue(field, value) {
  if (!value) return;
  try {
    await navigator.clipboard.writeText(value);
    copiedField.value = field;
    setTimeout(() => {
      if (copiedField.value === field) {
        copiedField.value = "";
      }
    }, 1800);
  } catch (_) {
    /* ignore */
  }
}
</script>

<template>
  <section class="idea-section" id="ideas" aria-labelledby="ideas-heading">
    <div class="container">
      <div class="idea-card reveal">
        <div class="idea-header">
          <div class="idea-badge" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.65c.68.56 1.15 1.33 1.3 2.2l.08.65h4.84l.08-.65c.15-.87.62-1.64 1.3-2.2A6 6 0 0 0 12 3Z"
              />
            </svg>
          </div>
          <h2 class="idea-title" id="ideas-heading">{{ t("idea.title") }}</h2>
          <p class="idea-desc">{{ t("idea.desc") }}</p>
        </div>

        <div class="contact-grid">
          <!-- Email Card -->
          <div class="contact-tile">
            <div class="contact-tile-top">
              <div class="tile-icon tile-icon-blue" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4.5 7 7.5 5.5L19.5 7" />
                </svg>
              </div>
              <div class="contact-meta">
                <span class="contact-label">{{ t("idea.emailLabel") }}</span>
                <span class="contact-value">{{ CONTACT_CONFIG.email }}</span>
              </div>
            </div>

            <div class="contact-actions">
              <a class="btn btn-primary btn-sm" :href="mailtoHref">
                {{ t("idea.sendEmail") }}
              </a>
              <button
                type="button"
                class="btn btn-soft btn-sm"
                @click="copyValue('email', CONTACT_CONFIG.email)"
              >
                {{ copiedField === "email" ? t("modal.copied") : t("modal.copy") }}
              </button>
            </div>
          </div>

          <!-- QQ Card -->
          <div class="contact-tile">
            <div class="contact-tile-top">
              <div class="tile-icon tile-icon-indigo" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path
                    d="M21 11.5a8.5 8.5 0 0 1-12.42 7.52L4 20.5l1.35-3.95A8.5 8.5 0 1 1 21 11.5Z"
                  />
                  <path d="M9 11.5h.01M12 11.5h.01M15 11.5h.01" />
                </svg>
              </div>
              <div class="contact-meta">
                <span class="contact-label">{{ t("idea.qqLabel") }}</span>
                <span class="contact-value">{{ CONTACT_CONFIG.qq }}</span>
              </div>
            </div>

            <div class="contact-actions">
              <button
                type="button"
                class="btn btn-primary btn-sm"
                @click="copyValue('qq', CONTACT_CONFIG.qq)"
              >
                {{ copiedField === "qq" ? t("modal.copied") : t("idea.copyQq") }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
