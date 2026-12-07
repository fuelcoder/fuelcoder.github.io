<script setup>
defineProps({
  platforms: {
    type: Array,
    required: true,
  },
});

const TITLES = {
  macos: "macOS",
  windows: "Windows",
  linux: "Linux",
  android: "Android",
  ios: "iOS / iPadOS",
};
</script>

<template>
  <div
    class="card-platform-icons"
    :aria-label="platforms.map((p) => TITLES[p] || p).join(', ')"
  >
    <span
      v-for="p in platforms"
      :key="p"
      class="platform-glyph"
      :title="TITLES[p] || p"
    >
      <!-- macOS -->
      <svg
        v-if="p === 'macos'"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3Z"
        />
      </svg>

      <!-- Windows -->
      <svg
        v-else-if="p === 'windows'"
        viewBox="0 0 24 24"
        width="15"
        height="15"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M3 5.55 10.65 4.5v7.05H3V5.55Zm8.55-1.18L21 3v8.55h-9.45V4.37ZM3 12.45h7.65v7.05L3 18.45v-6Zm8.55 0H21V21l-9.45-1.37v-7.18Z"
        />
      </svg>

      <!-- Linux -->
      <svg
        v-else-if="p === 'linux'"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M12 2.2c-2.65 0-4.2 2.02-4.2 4.92 0 1.22.24 2.38.12 3.36-.18 1.42-1.76 2.94-2.42 4.62-.54 1.38-.24 2.78.52 3.5-.3.36-.56.82-.38 1.34.26.74 1.36.92 2.66.76.84-.1 1.62-.34 2.16-.58.48.14 1 .22 1.54.22s1.06-.08 1.54-.22c.54.24 1.32.48 2.16.58 1.3.16 2.4-.02 2.66-.76.18-.52-.08-.98-.38-1.34.76-.72 1.06-2.12.52-3.5-.66-1.68-2.24-3.2-2.42-4.62-.12-.98.12-2.14.12-3.36 0-2.9-1.55-4.92-4.2-4.92Zm-1.55 4.35a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7Zm3.1 0a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7Zm-1.55 2.15c.92 0 1.68.42 1.68.86 0 .45-.76.96-1.68.96s-1.68-.51-1.68-.96c0-.44.76-.86 1.68-.86Zm0 2.95c1.82 0 3.1 1.78 3.1 4.1 0 1.66-.86 2.9-3.1 2.9s-3.1-1.24-3.1-2.9c0-2.32 1.28-4.1 3.1-4.1Z"
        />
      </svg>

      <!-- Android -->
      <svg
        v-else-if="p === 'android'"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M16.6 8.38 18.14 5.7a.55.55 0 0 0-.2-.75.55.55 0 0 0-.75.2l-1.57 2.73a9.22 9.22 0 0 0-7.24 0L6.81 5.15a.55.55 0 0 0-.75-.2.55.55 0 0 0-.2.75L7.4 8.38A8.35 8.35 0 0 0 3.5 15.5h17a8.35 8.35 0 0 0-3.9-7.12ZM8.75 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm6.5 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
        />
      </svg>

      <!-- iOS / iPadOS -->
      <svg
        v-else-if="p === 'ios'"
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
        <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.6" />
        <path d="M10.5 18h3" />
      </svg>
    </span>
  </div>
</template>
