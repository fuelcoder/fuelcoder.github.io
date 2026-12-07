export const TRANSLATIONS = {
  zh: {
    meta: {
      home: {
        title: "FuelCoder's Zoo — Praise to God",
        description:
          "FuelCoder's Zoo 个人产品主页 · Praise to God。探索 codog 全平台文件加解密工具、catcut 无损视频切片拼接工具与 roostime 极简桌面时钟倒计时工具。",
      },
      codog: {
        title: "codog — 全平台流式文件加解密工具 · FuelCoder's Zoo",
        description:
          "codog 支持 macOS、Windows、Linux、Android、iOS 与 iPadOS 的全平台流式文件加解密工具，字节级无损互通。",
      },
      catcut: {
        title: "catcut — 无损极速视频切片与拼接工具 · FuelCoder's Zoo",
        description:
          "catcut 基于 PyAV 的无损极速视频切割与拼接复原工具，支持 macOS、Windows 与 Linux。",
      },
      roostime: {
        title: "roostime — 极简桌面时钟、倒计时与闹钟 · FuelCoder's Zoo",
        description:
          "roostime Apple 极简美学跨平台桌面时钟、倒计时与定时闹钟工具，支持 macOS、Windows 与 Linux。",
      },
    },
    "a11y.skip": "跳至主要内容",
    "nav.home": "主页",
    "nav.products": "产品",
    "nav.backToApps": "返回全部产品",
    "theme.toDark": "切换夜间模式",
    "theme.toLight": "切换日间模式",

    "hero.subtitle":
      "We know that for those who love God all things work together for good, for those who are called according to his purpose. —— Romans 8:28",
    "hero.ctaPrimary": "探索产品",
    "hero.ctaSecondary": "访问 GitHub",
    "hero.scrollHint": "向下滑动浏览产品",

    "products.title": "我的产品",
    "products.clickHint": "Concise, efficient, cross-platform",

    "card.codogSummary":
      "任意一端加密，全平台 100% 字节级无损解密；支持多密钥与 116 字节免口令密钥文件。",
    "card.catcutSummary":
      "基于 PyAV 的零重编码流拷贝切割与复原，关键帧精准对齐，磁盘级极速处理大视频。",
    "card.roostimeSummary":
      "Apple 极简风跨平台桌面时钟、倒计时与定时闹钟，内置 4 种合成铃声与沉浸式全屏专注体验。",
    "card.explore": "查看详情",

    "actions.downloadGithub": "前往 GitHub 下载",
    "actions.downloadForPlatform": "立即下载 ({platform})",
    "actions.downloadDirect": "选择安装包下载",
    "actions.platformInstallers": "全部平台安装包",
    "actions.viewSource": "GitHub 仓库",
    "platforms.supported": "支持平台",

    "codog.category": "全平台流式文件加解密工具",
    "codog.lead":
      "任意一端加密的密文，均可在其他平台 100% 字节级无损解密。采用现代工业级密码学协议，支持多密钥与免口令加密密钥文件，让个人隐私文件的存储与跨端传输同样简单安心。",
    "codog.f1.title": "全平台字节级互通",
    "codog.f1.desc":
      "覆盖 macOS、Windows、Linux、Android、iOS 与 iPadOS。严格遵循统一的 codog v1 协议，跨设备无缝加解密。",
    "codog.f2.title": "现代工业级密码学",
    "codog.f2.desc":
      "Argon2id 三档内存强度 + HKDF-SHA256 + 64 KiB 分块流式 ChaCha20-Poly1305 AEAD，大文件亦可低内存流畅处理。",
    "codog.f3.title": "多密钥与免口令密钥文件",
    "codog.f3.desc":
      "支持单密钥及最多 32 把密钥的 OR / AND 组合模式，并可导出 116 字节加密密钥文件实现分渠道免口令一键解密。",
    "codog.f4.title": "隐藏后缀与伪装命名",
    "codog.f4.desc":
      "密文不保存明文文件名与后缀，解密自动还原原格式；内置可编辑日常文档伪装词库与可选随机体积填充。",
    "codog.workflow.eyebrow": "使用流程",
    "codog.workflow.title": "三步完成安全加密与跨端传输。",
    "codog.s1.title": "拖入文件并配置密钥",
    "codog.s1.desc":
      "支持图片、视频、文档等任意格式。可选择单密钥，或配置 OR（任一可解）/ AND（全部必填）多密钥策略。",
    "codog.s2.title": "自动隐藏后缀并导出密文",
    "codog.s2.desc":
      "原后缀加密内置于密文正文，可选日常文档伪装词库命名，并可一键导出 116 字节 .codogkey 加密密钥文件。",
    "codog.s3.title": "任意设备无损解密还原",
    "codog.s3.desc":
      "在手机或电脑端拖入密文与密钥（或密钥文件），自动识别 CDG1 二进制头并 100% 还原原文件与原扩展名。",

    "catcut.category": "无损极速视频切片与拼接工具",
    "catcut.lead":
      "基于 PyAV（FFmpeg）打造的无损视频切割与复原软件。无需重新编码，以接近磁盘 I/O 的速度在关键帧处安全切分大型视频，或将分片无损拼接还原，完整保留原画质与音轨。",
    "catcut.f1.title": "零重编码，磁盘级极速",
    "catcut.f1.desc":
      "采用流拷贝（Remuxing）方案，画质与音轨零损失，几 GB 视频数秒内即可完成切分或拼接还原。",
    "catcut.f2.title": "关键帧精准对齐",
    "catcut.f2.desc":
      "自动在 I-Frame 关键帧处切换分片并重置时间戳，保证每一段独立视频都能顺畅播放与精准拖动进度条。",
    "catcut.f3.title": "三种灵活模式",
    "catcut.f3.desc":
      "内置均分切片（cut-avg）、最大上限切片（cut-max）与一键无损拼接复原（recover），适配网盘上传与归档场景。",
    "catcut.f4.title": "开箱即用与命令行兼备",
    "catcut.f4.desc":
      "提供免配置桌面 GUI 安装包，无需预先安装 Python 或 FFmpeg；同时支持 CLI 命令行与 Python 库调用。",
    "catcut.modes.eyebrow": "运行模式",
    "catcut.modes.title": "按需切片，随时无损复原。",
    "catcut.m1.title": "cut-avg · 均分切片",
    "catcut.m1.desc":
      "直接指定均分份数，或按单份上限自动计算合理份数（如 4.5 GB 按上限 2 GB 自动均分为 3 份，每份约 1.5 GB）。",
    "catcut.m2.title": "cut-max · 最大上限切片",
    "catcut.m2.desc":
      "严格围绕目标上限切分（如 4.5 GB 按 2 GB 上限切为 2 GB + 2 GB + 0.5 GB），默认预留 16 MB 容器索引缓冲。",
    "catcut.m3.title": "recover · 无损拼接复原",
    "catcut.m3.desc":
      "读取分片文件夹，按创建时间与文件名自动排序并流拷贝合并，瞬间还原完整原始视频。",
    "catcut.cli.title": "命令行快速示例",

    "roostime.category": "极简桌面时钟、倒计时与定时闹钟",
    "roostime.lead":
      "面向专注学习与办公场景打造的 Apple 极简风桌面时间工具。集超大等宽数字时钟、年月日时分秒精准闹钟、倒计时快捷预设与纯代码合成铃声于一体，开箱即用、零广告零干扰。",
    "roostime.f1.title": "沉浸式极简时钟与全屏",
    "roostime.f1.desc":
      "自适应深浅主题（跟随系统或手动持久化切换），响应式超大等宽数字排版；双击进入全屏自动隐藏导航与控件，移动鼠标即时唤出。",
    "roostime.f2.title": "年月日时分秒精准闹钟",
    "roostime.f2.desc":
      "支持设定精确到秒的定时闹钟，当日过去时间智能 +1 分钟提醒；到点冻结画面、红灯呼吸闪烁并循环响铃，轻触空白处即可关闭恢复。",
    "roostime.f3.title": "倒计时与最近 5 条预设",
    "roostime.f3.desc":
      "点击大号数字直接编辑分秒，基于防漂移时间戳精准计时；自动记忆最近 5 条常用倒计时卡片，一键复用番茄钟与专注时长。",
    "roostime.f4.title": "4 种纯代码合成铃声",
    "roostime.f4.desc":
      "内置经典蜂鸣、数字闹钟、柔和风铃与急促警报 4 种波形合成音效，支持弹窗内即时试听、自由切换与一键静音模式。",
    "roostime.modes.eyebrow": "核心体验",
    "roostime.modes.title": "让时间回归纯粹与专注。",
    "roostime.m1.title": "实时时钟 · 桌面屏保",
    "roostime.m1.desc":
      "清晰呈现中文日期、星期与等宽 HH:MM:SS 大字时钟，全屏置放副屏或书桌平板般优雅醒目。",
    "roostime.m2.title": "定时闹钟 · 呼吸提醒",
    "roostime.m2.desc":
      "顶部蓝圈指示与日期下方闹钟胶囊清晰可见，到点触发红灯呼吸动画与循环响铃，不错过任何重要节点。",
    "roostime.m3.title": "倒计时 · 快捷卡片",
    "roostime.m3.desc":
      "默认预置 25:00 / 10:00 / 05:00 并动态保存最近 5 次使用记录，支持随时暂停、继续与一键重置。",

    "next.exploreOther": "继续探索另一款产品",

    "idea.eyebrow": "IDEA & 反馈",
    "idea.title": "有新的 Idea 或建议？",
    "idea.desc":
      "如果你有好玩的想法、功能改进建议，或希望看到某款新的跨平台小工具，欢迎通过邮箱或 QQ 直接联系我交流。",
    "idea.emailLabel": "电子邮箱",
    "idea.sendEmail": "发送邮件",
    "idea.qqLabel": "QQ 联系",
    "idea.copyQq": "复制 QQ 号",

    "footer.products": "产品",
    "footer.connect": "联系与开源",
    "footer.rights": "保留所有权利。",

    "modal.macosTipTitle": "macOS 首次打开提示",
    "modal.macosTipText":
      "因开源软件未进行付费 Apple 公证，首次打开若提示「无法验证开发者」或「已损坏」，在终端运行以下命令即可放行：",
    "modal.copy": "复制",
    "modal.copied": "已复制",
    "modal.openReleases": "在 GitHub 查看全部版本",
    "modal.download": "直链下载",
    "modal.githubBackup": "GitHub 备用",
    "modal.goRelease": "前往下载",
    "modal.recommended": "推荐",
    "modal.detectedOs": "检测到当前系统：{os}，已为你自动匹配并高亮对应安装包。",
    "modal.unmatchedOs": "当前设备（{os}）暂无对应原生安装包，你仍可在下方选择任意其他平台版本下载。",
    "modal.unknownOs": "未能自动识别你的设备平台，请在下方选择适合你系统的安装包直接下载。",
    "modal.r2FastHint": "高速直链由 Cloudflare R2 5 分钟临时预签名提供。",
  },

  en: {
    meta: {
      home: {
        title: "FuelCoder's Zoo — Praise to God",
        description:
          "FuelCoder's Zoo · Praise to God. Explore codog for cross-platform file encryption, catcut for lossless video splitting, and roostime for minimalist desktop timekeeping.",
      },
      codog: {
        title: "codog — Cross-Platform Streaming File Encryption · FuelCoder's Zoo",
        description:
          "Cross-platform streaming file encryption for macOS, Windows, Linux, Android, iOS, and iPadOS with byte-level parity.",
      },
      catcut: {
        title: "catcut — Lossless Video Splitting & Merging · FuelCoder's Zoo",
        description:
          "Fast lossless video splitting and recovery built on PyAV (FFmpeg) for macOS, Windows, and Linux.",
      },
      roostime: {
        title: "roostime — Minimalist Desktop Clock, Timer & Alarm · FuelCoder's Zoo",
        description:
          "Apple-inspired minimalist desktop clock, countdown timer, and alarm app for macOS, Windows, and Linux.",
      },
    },
    "a11y.skip": "Skip to main content",
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.backToApps": "Back to All Products",
    "theme.toDark": "Switch to Dark Mode",
    "theme.toLight": "Switch to Light Mode",

    "hero.eyebrow": "Indie Software · Open Source",
    "hero.subtitle":
      "Crafting clean, reliable, native cross-platform utilities for desktop and mobile. Open source and distributed directly on GitHub.",
    "hero.ctaPrimary": "Explore Products",
    "hero.ctaSecondary": "Visit GitHub",
    "hero.scrollHint": "Scroll to explore products",

    "products.title": "My Products",
    "products.clickHint": "Concise, efficient, cross-platform",

    "card.codogSummary":
      "Encrypt on any device and decrypt identically on any other—with multi-key support and 116-byte passwordless key files.",
    "card.catcutSummary":
      "Zero re-encoding stream-copy video splitting & recovery via PyAV with keyframe-aligned cuts at disk I/O speed.",
    "card.roostimeSummary":
      "Apple-minimalist cross-platform desktop clock, countdown timer, and alarm with 4 synthesized ringtones and distraction-free fullscreen.",
    "card.explore": "Open Page",

    "actions.downloadGithub": "Download on GitHub",
    "actions.downloadForPlatform": "Download for {platform}",
    "actions.downloadDirect": "Choose Installer",
    "actions.platformInstallers": "All Platform Installers",
    "actions.viewSource": "GitHub Repo",
    "platforms.supported": "Platforms",

    "codog.category": "Cross-Platform Streaming File Encryption",
    "codog.lead":
      "Encrypt on any device, decrypt byte-for-byte identically on any other. Powered by modern authenticated cryptography with multi-key access and passwordless encrypted key files for effortless everyday privacy.",
    "codog.f1.title": "Byte-Level Cross-Platform Parity",
    "codog.f1.desc":
      "Available for macOS, Windows, Linux, Android, iOS, and iPadOS. Every platform follows the unified codog v1 binary specification.",
    "codog.f2.title": "Modern Cryptography",
    "codog.f2.desc":
      "Argon2id (32 / 64 / 128 MiB tiers) + HKDF-SHA256 + 64 KiB streaming ChaCha20-Poly1305 AEAD for fast, low-memory encryption of large files.",
    "codog.f3.title": "Multi-Key & Key Files",
    "codog.f3.desc":
      "Use a single passphrase or up to 32 keys in OR / AND modes, plus 116-byte encrypted .codogkey files for out-of-band passwordless decryption.",
    "codog.f4.title": "Hidden Extensions & Disguise Naming",
    "codog.f4.desc":
      "No plaintext filenames or extensions in headers—original extensions restore automatically. Includes editable disguise dictionaries and optional padding.",
    "codog.workflow.eyebrow": "Workflow",
    "codog.workflow.title": "Three steps to effortless privacy.",
    "codog.s1.title": "Drop a File & Choose Keys",
    "codog.s1.desc":
      "Works with photos, videos, archives, or documents. Pick a single passphrase or multi-key OR / AND policies up to 32 keys.",
    "codog.s2.title": "Stealth Output & Key File",
    "codog.s2.desc":
      "Original extension is encrypted inside the payload. Optionally apply disguise naming and export a 116-byte .codogkey file.",
    "codog.s3.title": "Decrypt Anywhere Identically",
    "codog.s3.desc":
      "Open on desktop or mobile—codog auto-detects the CDG1 magic header and restores your exact original file and extension.",

    "catcut.category": "Lossless Video Splitting & Merging",
    "catcut.lead":
      "Fast, lossless video splitting and recovery built on PyAV (FFmpeg). Splits large videos cleanly at keyframes at near disk I/O speed with zero re-encoding, and reassembles parts with original video and audio quality intact.",
    "catcut.f1.title": "Zero Re-Encoding Speed",
    "catcut.f1.desc":
      "Uses direct stream copy (remuxing) with zero quality loss—splitting or merging multi-gigabyte videos in seconds.",
    "catcut.f2.title": "Keyframe-Aligned Precision",
    "catcut.f2.desc":
      "Automatically cuts on I-frames and resets timestamps so every segment plays and scrubs smoothly in any media player.",
    "catcut.f3.title": "Three Versatile Modes",
    "catcut.f3.desc":
      "Split evenly (cut-avg), split by size ceiling (cut-max), or seamlessly reassemble clips in order (recover) for cloud storage and archiving.",
    "catcut.f4.title": "GUI, CLI & Python Library",
    "catcut.f4.desc":
      "Ready-to-run desktop installers bundle all dependencies—no Python or FFmpeg setup needed. Full CLI and Python API included.",
    "catcut.modes.eyebrow": "Operating Modes",
    "catcut.modes.title": "Split cleanly, recover losslessly.",
    "catcut.m1.title": "cut-avg · Balanced Split",
    "catcut.m1.desc":
      "Split into an exact number of equal parts, or auto-calculate balanced parts from a size cap (e.g., 4.5 GB capped at 2 GB → 3 × 1.5 GB).",
    "catcut.m2.title": "cut-max · Max Size Ceiling",
    "catcut.m2.desc":
      "Fill each segment up to the target limit (e.g., 4.5 GB at 2 GB cap → 2 GB + 2 GB + 0.5 GB) with a 16 MB container margin.",
    "catcut.m3.title": "recover · Lossless Merge",
    "catcut.m3.desc":
      "Point to a folder of clips—catcut sorts them by timestamp/filename and remuxes them back into one seamless video.",
    "catcut.cli.title": "CLI Quick Examples",

    "roostime.category": "Minimalist Desktop Clock, Timer & Alarm",
    "roostime.lead":
      "An Apple-inspired minimalist desktop timekeeper crafted for focus and clarity. Combines an oversized tabular-nums digital clock, second-accurate alarms, countdown presets, and synthesized ringtones—native, offline, and distraction-free.",
    "roostime.f1.title": "Immersive Clock & Fullscreen",
    "roostime.f1.desc":
      "Adaptive Light/Dark themes following your OS with responsive oversized typography. Double-click for fullscreen with auto-hiding controls.",
    "roostime.f2.title": "Exact-Second Alarm",
    "roostime.f2.desc":
      "Set alarms down to year, month, day, and second with smart +1 minute adjustment. Freezes the clock with a red breathing pulse until dismissed.",
    "roostime.f3.title": "Countdown & Recent Presets",
    "roostime.f3.desc":
      "Click directly to edit MM:SS with drift-free timestamp timing. Automatically remembers your 5 most recent durations for one-click focus sessions.",
    "roostime.f4.title": "4 Synthesized Ringtones",
    "roostime.f4.desc":
      "Built-in classic beep, digital alarm, soft chime, and urgent alert waveforms—previewable on the spot with a one-click mute toggle.",
    "roostime.modes.eyebrow": "Core Experience",
    "roostime.modes.title": "Timekeeping distilled to pure focus.",
    "roostime.m1.title": "Live Clock · Desk Display",
    "roostime.m1.desc":
      "Crisp date, weekday, and bold HH:MM:SS digits that scale cleanly from compact windows to 4K fullscreen displays.",
    "roostime.m2.title": "Scheduled Alarm · Breathing Alert",
    "roostime.m2.desc":
      "Subtle blue indicator badge while armed, switching to a vivid red breathing pulse and chime when triggered—click anywhere to dismiss.",
    "roostime.m3.title": "Countdown · Quick Cards",
    "roostime.m3.desc":
      "Starts with 25:00 / 10:00 / 05:00 and keeps your 5 latest timers ready for instant pause, resume, or reset.",

    "next.exploreOther": "Explore Another Product",

    "idea.eyebrow": "IDEAS & FEEDBACK",
    "idea.title": "Have an Idea or Suggestion?",
    "idea.desc":
      "Got a creative idea, feature suggestion, or a useful cross-platform utility you would love to see built? Reach out anytime via Email or QQ.",
    "idea.emailLabel": "Email",
    "idea.sendEmail": "Send Email",
    "idea.qqLabel": "QQ",
    "idea.copyQq": "Copy QQ",

    "footer.products": "Products",
    "footer.connect": "Connect",
    "footer.rights": "All rights reserved.",

    "modal.macosTipTitle": "First-Launch Note for macOS",
    "modal.macosTipText":
      "Because these open-source apps are not notarized with a paid Apple Developer certificate, run this command in Terminal if macOS warns that the app cannot be verified:",
    "modal.copy": "Copy",
    "modal.copied": "Copied",
    "modal.openReleases": "View All Releases on GitHub",
    "modal.download": "Direct Download",
    "modal.githubBackup": "GitHub",
    "modal.goRelease": "Open Releases",
    "modal.recommended": "Recommended",
    "modal.detectedOs": "Detected {os} — the best matching installer is highlighted below.",
    "modal.unmatchedOs": "No native build is available for {os} yet — you can still download any other platform installer below.",
    "modal.unknownOs": "Could not detect your platform automatically — choose any installer below to download directly.",
    "modal.r2FastHint": "Direct links are served via 5-minute presigned Cloudflare R2 URLs.",
  },
};
