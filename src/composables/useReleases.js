import { reactive, ref } from "vue";
import { PRODUCTS } from "../data/products";
import {
  buildDirectDownloadUrl,
  buildManifestUrl,
  isR2GatewayEnabled,
} from "../data/download";

const releases = reactive({
  codog: null,
  catcut: null,
  roostime: null,
});

const fetched = {
  codog: false,
  catcut: false,
  roostime: false,
};

const activeModalProduct = ref(null);

function detectMacArchViaWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return "unknown";
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = (
      dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
    )
      ?.toString()
      .toLowerCase();
    if (!renderer) return "unknown";
    if (renderer.includes("apple")) return "arm64";
    if (renderer.includes("intel") || renderer.includes("amd") || renderer.includes("radeon")) {
      return "x64";
    }
  } catch (_) {
    /* ignore */
  }
  return "unknown";
}

function formatVisitorName(osKey, arch) {
  if (osKey === "macos") {
    if (arch === "arm64") return "macOS (Apple Silicon)";
    if (arch === "x64") return "macOS (Intel)";
    return "macOS";
  }
  if (osKey === "windows") {
    if (arch === "arm64") return "Windows (ARM64)";
    if (arch === "x64") return "Windows (x64)";
    return "Windows";
  }
  if (osKey === "linux") {
    if (arch === "arm64") return "Linux (ARM64)";
    if (arch === "x64") return "Linux (x64)";
    return "Linux";
  }
  if (osKey === "android") return "Android";
  if (osKey === "ios") return "iOS / iPadOS";
  return "";
}

function detectInitialVisitorOS() {
  if (typeof navigator === "undefined") {
    return { key: "other", arch: "unknown", name: "" };
  }
  const ua = (navigator.userAgent || "").toLowerCase();
  const platform = (navigator.platform || "").toLowerCase();

  if (
    /iphone|ipad|ipod/.test(ua) ||
    (platform === "macintel" && navigator.maxTouchPoints > 1)
  ) {
    return { key: "ios", arch: "arm64", name: formatVisitorName("ios", "arm64") };
  }
  if (/android/.test(ua)) {
    return { key: "android", arch: "arm64", name: formatVisitorName("android", "arm64") };
  }
  if (/mac/.test(platform) || /mac os x/.test(ua)) {
    const arch = detectMacArchViaWebGL();
    return { key: "macos", arch, name: formatVisitorName("macos", arch) };
  }
  if (/win/.test(platform) || /windows/.test(ua)) {
    const isArm = /arm64|aarch64|woa/.test(ua) || /arm/.test(platform);
    const arch = isArm ? "arm64" : "x64";
    return { key: "windows", arch, name: formatVisitorName("windows", arch) };
  }
  if (/linux/.test(platform) || /linux/.test(ua)) {
    const isArm = /aarch64|arm64/.test(ua) || /aarch64|arm64/.test(platform);
    const arch = isArm ? "arm64" : "x64";
    return { key: "linux", arch, name: formatVisitorName("linux", arch) };
  }
  return { key: "other", arch: "unknown", name: "" };
}

export const visitorOS = reactive(detectInitialVisitorOS());

// Refine CPU architecture asynchronously via User-Agent Client Hints (Chrome/Edge)
if (
  typeof navigator !== "undefined" &&
  navigator.userAgentData &&
  typeof navigator.userAgentData.getHighEntropyValues === "function"
) {
  navigator.userAgentData
    .getHighEntropyValues(["architecture", "platform"])
    .then((hints) => {
      const archHint = (hints.architecture || "").toLowerCase();
      if (archHint.includes("arm")) {
        visitorOS.arch = "arm64";
      } else if (archHint.includes("x86") || archHint.includes("amd")) {
        visitorOS.arch = "x64";
      }
      visitorOS.name = formatVisitorName(visitorOS.key, visitorOS.arch);
    })
    .catch(() => {
      /* ignore unsupported environments */
    });
}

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
      archKey: isArm ? "arm64" : isX64 ? "x64" : "any",
      formatRank: name.endsWith(".dmg") ? 2 : 1,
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
      archKey: isArm ? "arm64" : "x64",
      formatRank: name.endsWith(".exe") ? 2 : 1,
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
    const isAppImage = name.endsWith(".appimage");
    return {
      osKey: "linux",
      archKey: isArm ? "arm64" : "x64",
      formatRank: isAppImage ? 3 : name.endsWith(".deb") ? 2 : 1,
      label: isArm
        ? {
            zh: isAppImage ? "Linux (ARM64 AppImage)" : "Linux (ARM64)",
            en: isAppImage ? "Linux (ARM64 AppImage)" : "Linux (ARM64)",
          }
        : {
            zh: isAppImage ? "Linux (x64 AppImage)" : "Linux (x64)",
            en: isAppImage ? "Linux (x64 AppImage)" : "Linux (x64)",
          },
      order: isArm ? (isAppImage ? 7 : 8) : isAppImage ? 5 : 6,
    };
  }
  if (name.includes("android") || name.endsWith(".apk")) {
    return {
      osKey: "android",
      archKey: "any",
      formatRank: 2,
      label: { zh: "Android (APK)", en: "Android (APK)" },
      order: 9,
    };
  }
  if (name.includes("ios") || name.endsWith(".ipa")) {
    return {
      osKey: "ios",
      archKey: "any",
      formatRank: 2,
      label: { zh: "iOS / iPadOS (IPA)", en: "iOS / iPadOS (IPA)" },
      order: 10,
    };
  }
  return {
    osKey: "other",
    archKey: "any",
    formatRank: 0,
    label: { zh: "安装包", en: "Package" },
    order: 11,
  };
}

export function scoreAssetMatch(asset, visitor = visitorOS) {
  if (!asset || !visitor || visitor.key === "other") return 0;
  if (asset.osKey !== visitor.key) return 0;

  let score = 50;
  if (asset.archKey === "any") {
    score += 30;
  } else if (visitor.arch !== "unknown") {
    if (asset.archKey === visitor.arch) {
      score += 40;
    }
  } else {
    // Unknown CPU arch heuristics: prefer Apple Silicon on macOS, x64 on Windows/Linux
    if (visitor.key === "macos" && asset.archKey === "arm64") score += 25;
    if ((visitor.key === "windows" || visitor.key === "linux") && asset.archKey === "x64") {
      score += 25;
    }
  }
  score += asset.formatRank || 0;
  return score;
}

export async function fetchLatestRelease(productKey) {
  const product = PRODUCTS[productKey];
  if (!product || fetched[productKey]) return;
  fetched[productKey] = true;

  // 1. Prefer live manifest directly from our Cloudflare Worker + R2 bucket
  //    (zero GitHub API rate-limit issues, works natively in China & globally).
  if (isR2GatewayEnabled()) {
    try {
      const manifestUrl = buildManifestUrl(productKey);
      const res = await fetch(manifestUrl);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.assets) && data.assets.length > 0) {
          const tag = data.version || product.defaultVersion;
          releases[productKey] = {
            tag,
            htmlUrl: product.releasesUrl,
            assets: data.assets
              .map((a) => ({
                name: a.name,
                url: a.url || buildDirectDownloadUrl(productKey, a.name, product.releasesUrl),
                githubUrl: `https://github.com/${product.repo}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(a.name)}`,
                size: a.size,
                isDirect: true,
                ...classifyAsset(a.name),
              }))
              .sort((a, b) => a.order - b.order),
          };
          return;
        }
      }
    } catch (_) {
      // Fall through to GitHub Releases API
    }
  }

  // 2. Fallback to GitHub Releases API when R2 manifest is empty or unavailable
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
            .filter(
              (a) =>
                !a.name.endsWith(".sha256") &&
                !a.name.endsWith(".sig") &&
                a.name !== "SHA256SUMS.txt"
            )
            .map((a) => ({
              name: a.name,
              url: buildDirectDownloadUrl(productKey, a.name, a.browser_download_url),
              githubUrl: a.browser_download_url,
              size: a.size,
              isDirect: true,
              ...classifyAsset(a.name),
            }))
            .sort((a, b) => a.order - b.order)
        : [],
    };
  } catch (_) {
    // Gracefully stay on static fallback links
  }
}

export function getProductAssets(productKey) {
  const product = PRODUCTS[productKey];
  if (!product) return [];

  const live = releases[productKey];
  if (live && live.assets && live.assets.length > 0) {
    return live.assets;
  }

  // Fallback when GitHub API hasn't returned live assets yet:
  // If R2 gateway is configured and a default filename is known, still offer direct links!
  const r2Enabled = isR2GatewayEnabled();
  return product.fallbackPlatforms.map((p, idx) => {
    const directViaR2 = Boolean(r2Enabled && p.defaultFile);
    return {
      name: p.defaultFile || p.hint,
      osKey: p.osKey,
      archKey: p.archKey || "any",
      formatRank: p.hint.toLowerCase().endsWith(".appimage") ? 3 : 2,
      label: p.label,
      size: 0,
      url: directViaR2
        ? buildDirectDownloadUrl(productKey, p.defaultFile, product.releasesUrl)
        : product.releasesUrl,
      githubUrl: product.releasesUrl,
      isDirect: directViaR2,
      order: idx + 1,
    };
  });
}

export function getRecommendedAsset(productKey) {
  const assets = getProductAssets(productKey).filter((a) => a.isDirect);
  let best = null;
  let bestScore = 0;

  for (const asset of assets) {
    const score = scoreAssetMatch(asset, visitorOS);
    if (score > bestScore) {
      best = asset;
      bestScore = score;
    }
  }
  return best;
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
    getProductAssets,
    getRecommendedAsset,
    scoreAssetMatch,
    fetchLatestRelease,
    openDownloadSheet,
    closeDownloadSheet,
  };
}
