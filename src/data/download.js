/**
 * 直链下载网关集中配置文件
 *
 * 部署好 fuelcoder-download (Cloudflare Worker) 后，将域名填到下方 r2GatewayBaseUrl
 * （末尾不要加斜杠），重新执行 `npm run build` 即可全局切换为 R2 5 分钟预签名高速直链。
 *
 * 示例：
 *   r2GatewayBaseUrl: "https://dl.yourdomain.com"
 *   或 r2GatewayBaseUrl: "https://fuelcoder-download.<子域>.workers.dev"
 *
 * 留空 "" 时自动回退为 GitHub Releases 直链下载。
 */
export const DOWNLOAD_CONFIG = {
  r2GatewayBaseUrl: "https://dl.fuelcoder.top",
};

/**
 * 根据产品标识与文件名构造最终下载直链。
 * 若配置了 Cloudflare Worker 网关，优先走 R2 5 分钟预签名直链；否则回退 GitHub 直链。
 */
export function buildDirectDownloadUrl(productKey, filename, githubFallbackUrl) {
  const base = (DOWNLOAD_CONFIG.r2GatewayBaseUrl || "").trim().replace(/\/+$/, "");
  if (base && productKey && filename) {
    return `${base}/download/${encodeURIComponent(productKey)}/${encodeURIComponent(filename)}`;
  }
  return githubFallbackUrl || "";
}

export function isR2GatewayEnabled() {
  return Boolean((DOWNLOAD_CONFIG.r2GatewayBaseUrl || "").trim());
}

export function buildManifestUrl(productKey) {
  const base = (DOWNLOAD_CONFIG.r2GatewayBaseUrl || "").trim().replace(/\/+$/, "");
  if (!base || !productKey) return "";
  return `${base}/api/manifest/${encodeURIComponent(productKey)}`;
}
