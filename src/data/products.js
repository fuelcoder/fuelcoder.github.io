const BASE = import.meta.env.BASE_URL;

export const PRODUCTS = {
  codog: {
    key: "codog",
    serial: "NO. 01",
    name: "codog",
    route: "/codog",
    theme: "codog",
    repo: "fuelcoder/codog",
    repoUrl: "https://github.com/fuelcoder/codog",
    icon: `${BASE}assets/codog-icon.png`,
    appBundle: "codog.app",
    defaultVersion: "v1.0.0-beta.2",
    releasesUrl: "https://github.com/fuelcoder/codog/releases",
    categoryKey: "codog.category",
    summaryKey: "card.codogSummary",
    cardPlatforms: ["macos", "windows", "linux", "android", "ios"],
    platformBadges: [
      { label: "macOS", arch: "arm64 · x64" },
      { label: "Windows", arch: "x64 · arm64" },
      { label: "Linux", arch: "AppImage" },
      { label: "Android", arch: "APK" },
      { label: "iOS" },
      { label: "iPadOS" },
    ],
    fallbackPlatforms: [
      {
        osKey: "macos",
        label: { zh: "macOS (Apple Silicon · M 系列)", en: "macOS (Apple Silicon)" },
        hint: "codog-*-macos-arm64.dmg",
      },
      {
        osKey: "macos",
        label: { zh: "macOS (Intel)", en: "macOS (Intel x64)" },
        hint: "codog-*-macos-x64.dmg",
      },
      {
        osKey: "windows",
        label: { zh: "Windows (x64 · Intel / AMD)", en: "Windows (x64)" },
        hint: "codog-*-windows-x64.exe",
      },
      {
        osKey: "windows",
        label: { zh: "Windows (ARM64)", en: "Windows (ARM64)" },
        hint: "codog-*-windows-arm64.exe",
      },
      {
        osKey: "linux",
        label: { zh: "Linux (x64 / ARM64 AppImage)", en: "Linux (x64 / ARM64 AppImage)" },
        hint: "codog-*-linux-*.AppImage",
      },
      {
        osKey: "android",
        label: { zh: "Android", en: "Android" },
        hint: "codog-*-android.apk",
      },
      {
        osKey: "ios",
        label: { zh: "iOS / iPadOS (未签名 IPA)", en: "iOS / iPadOS (Unsigned IPA)" },
        hint: "codog-*-ios-unsigned.ipa",
      },
    ],
  },

  catcut: {
    key: "catcut",
    serial: "NO. 02",
    name: "catcut",
    route: "/catcut",
    theme: "catcut",
    repo: "fuelcoder/catcut",
    repoUrl: "https://github.com/fuelcoder/catcut",
    icon: `${BASE}assets/catcut-icon.png`,
    appBundle: "catcut.app",
    defaultVersion: "v1.0.0",
    releasesUrl: "https://github.com/fuelcoder/catcut/releases/latest",
    categoryKey: "catcut.category",
    summaryKey: "card.catcutSummary",
    cardPlatforms: ["macos", "windows", "linux"],
    platformBadges: [
      { label: "macOS", arch: "arm64 · x64" },
      { label: "Windows", arch: "x64 · arm64" },
      { label: "Linux", arch: "x64 · arm64" },
      { label: "CLI / Python", arch: ">= 3.10" },
    ],
    fallbackPlatforms: [
      {
        osKey: "macos",
        label: { zh: "macOS (Apple Silicon · M 系列)", en: "macOS (Apple Silicon)" },
        hint: "catcut-*-macos-arm64.dmg",
      },
      {
        osKey: "macos",
        label: { zh: "macOS (Intel)", en: "macOS (Intel x64)" },
        hint: "catcut-*-macos-x64.dmg",
      },
      {
        osKey: "windows",
        label: { zh: "Windows (x64 · Intel / AMD)", en: "Windows (x64)" },
        hint: "catcut-*-windows-x64.exe",
      },
      {
        osKey: "windows",
        label: { zh: "Windows (ARM64)", en: "Windows (ARM64)" },
        hint: "catcut-*-windows-arm64.exe",
      },
      {
        osKey: "linux",
        label: { zh: "Linux (x64 / ARM64)", en: "Linux (x64 / ARM64)" },
        hint: "catcut-*-linux-*.tar.gz",
      },
    ],
  },
};

export const PRODUCT_LIST = [PRODUCTS.codog, PRODUCTS.catcut];
