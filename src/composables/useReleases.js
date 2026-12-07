import { reactive, ref } from "vue";
import { PRODUCTS } from "../data/products";

const releases = reactive({
  codog: null,
  catcut: null,
});

const fetched = {
  codog: false,
  catcut: false,
};

const activeModalProduct = ref(null);

function detectVisitorOS() {
  const ua = (navigator.userAgent || "").toLowerCase();
  const platform = (navigator.platform || "").toLowerCase();

  if (
    /iphone|ipad|ipod/.test(ua) ||
    (platform === "macintel" && navigator.maxTouchPoints > 1)
  ) {
    return { key: "ios", name: "iOS / iPadOS" };
  }
  if (/android/.test(ua)) {
    return { key: "android", name: "Android" };
  }
  if (/mac/.test(platform) || /mac os x/.test(ua)) {
    return { key: "macos", name: "macOS" };
  }
  if (/win/.test(platform) || /windows/.test(ua)) {
    return { key: "windows", name: "Windows" };
  }
  if (/linux/.test(platform) || /linux/.test(ua)) {
    return { key: "linux", name: "Linux" };
  }
  return { key: "other", name: "" };
}

export const visitorOS = detectVisitorOS();

export function formatBytes(bytes) {
  if (!bytes || typeof bytes !== "number") return "";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function classifyAsset(filename) {
  const name = filename.toLowerCase();
  if (name.includes("macos") || name.endsWith(".dmg")) {
    const isArm = name.includes("arm64") || name.includes("apple");
    const isX64 =
      name.includes("x64") || name.includes("intel") || name.includes("x86_64");
    return {
      osKey: "macos",
      label: isArm
        ? { zh: "macOS (Apple Silicon)", en: "macOS (Apple Silicon)" }
        : isX64
        ? { zh: "macOS (Intel)", en: "macOS (Intel x64)" }
        : { zh: "macOS", en: "macOS" },
      order: isArm ? 1 : 2,
    };
  }
  if (
    name.includes("windows") ||
    name.includes("win") ||
    name.endsWith(".exe") ||
    name.endsWith(".msi")
  ) {
    const isArm = name.includes("arm64");
    return {
      osKey: "windows",
      label: isArm
        ? { zh: "Windows (ARM64)", en: "Windows (ARM64)" }
        : { zh: "Windows (x64)", en: "Windows (x64)" },
      order: isArm ? 4 : 3,
    };
  }
  if (
    name.includes("linux") ||
    name.endsWith(".appimage") ||
    name.endsWith(".deb") ||
    name.endsWith(".tar.gz")
  ) {
    const isArm = name.includes("arm64") || name.includes("aarch64");
    return {
      osKey: "linux",
      label: isArm
        ? { zh: "Linux (ARM64)", en: "Linux (ARM64)" }
        : { zh: "Linux (x64)", en: "Linux (x64)" },
      order: isArm ? 6 : 5,
    };
  }
  if (name.includes("android") || name.endsWith(".apk")) {
    return {
      osKey: "android",
      label: { zh: "Android (APK)", en: "Android (APK)" },
      order: 7,
    };
  }
  if (name.includes("ios") || name.endsWith(".ipa")) {
    return {
      osKey: "ios",
      label: { zh: "iOS / iPadOS (IPA)", en: "iOS / iPadOS (IPA)" },
      order: 8,
    };
  }
  return {
    osKey: "other",
    label: { zh: "安装包", en: "Package" },
    order: 9,
  };
}

export async function fetchLatestRelease(productKey) {
  const product = PRODUCTS[productKey];
  if (!product || fetched[productKey]) return;
  fetched[productKey] = true;

  try {
    const res = await fetch(
      `https://api.github.com/repos/${product.repo}/releases?per_page=5`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) return;

    const list = await res.json();
    if (!Array.isArray(list) || list.length === 0) return;

    const latest = list.find((r) => !r.draft) || list[0];
    if (!latest) return;

    releases[productKey] = {
      tag: latest.tag_name || product.defaultVersion,
      htmlUrl: latest.html_url || product.releasesUrl,
      assets: Array.isArray(latest.assets)
        ? latest.assets
            .filter((a) => !a.name.endsWith(".sha256") && !a.name.endsWith(".sig"))
            .map((a) => ({
              name: a.name,
              url: a.browser_download_url,
              size: a.size,
              ...classifyAsset(a.name),
            }))
            .sort((a, b) => a.order - b.order)
        : [],
    };
  } catch (_) {
    // Gracefully stay on static fallback links
  }
}

export function useReleases() {
  function getVersion(productKey) {
    return releases[productKey]?.tag || PRODUCTS[productKey]?.defaultVersion || "";
  }

  function getDownloadUrl(productKey) {
    return (
      releases[productKey]?.htmlUrl || PRODUCTS[productKey]?.releasesUrl || "#"
    );
  }

  function openDownloadSheet(productKey) {
    if (!PRODUCTS[productKey]) return;
    activeModalProduct.value = productKey;
    fetchLatestRelease(productKey);
  }

  function closeDownloadSheet() {
    activeModalProduct.value = null;
  }

  return {
    releases,
    activeModalProduct,
    visitorOS,
    getVersion,
    getDownloadUrl,
    fetchLatestRelease,
    openDownloadSheet,
    closeDownloadSheet,
  };
}
