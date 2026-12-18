const ENTRIES = [
  {
    source: "hf",
    name: "AtomicChat Qwen4-35B-A3B Uncensored",
    repo: "AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF",
    url: "https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF",
    metricLabel: "14.5M downloads",
    metricValue: 14500000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "mid",
    fit: "GGUF · Released Dec 4",
    bullets: [
      "Most downloaded uncensored model right now",
      "Released Dec 4 in GGUF format",
      "Apache 2.0 open-source license"
    ]
  },
  {
    source: "hf",
    name: "SC117 Qwen4-35B-A3B abliterated",
    repo: "SC117/Qwen4-35B-A3B-abliterated-UD-GGUF",
    url: "https://huggingface.co/SC117/Qwen4-35B-A3B-abliterated-UD-GGUF",
    metricLabel: "8.3M downloads",
    metricValue: 8300000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "mid",
    fit: "Unsloth UD-GGUF",
    bullets: [
      "Built with Unsloth dynamic quant tiers",
      "Refusals dropped from 99/100 to 10/100",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "OpenUncensored Qwen4-35B-A3B Uncensored",
    repo: "OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF",
    url: "https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF",
    metricLabel: "7.9M downloads",
    metricValue: 7900000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "mid",
    fit: "Q4 fits 32 GB Mac",
    bullets: [
      "Q4 build runs on a 32 GB Mac",
      "35B-A3B MoE architecture in GGUF",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "AtomicChat Inkling 2 Mini Uncensored",
    repo: "AtomicChat/Inkling-2-Mini-Uncensored-GGUF",
    url: "https://huggingface.co/AtomicChat/Inkling-2-Mini-Uncensored-GGUF",
    metricLabel: "5.9M downloads",
    metricValue: 5900000,
    license: "Apache 2.0",
    openLicense: true,
    viral: true,
    hardware: "mid",
    vision: true,
    fit: "Text + Image · 16.5 GB Q4",
    bullets: [
      "26.4B mixture-of-experts model for text & images",
      "Q4 quant file is 16.5 GB",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "Huihui Qwen3.8-27B abliterated",
    repo: "huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF",
    url: "https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF",
    metricLabel: "5.4M downloads",
    metricValue: 5400000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "mid",
    fit: "27B · huihui-ai",
    bullets: [
      "From the well-known huihui-ai publisher",
      "Abliterated 27B dense release in GGUF",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "0bserverx Qwen3.8-27B Heretic uncensored",
    repo: "0bserverx/Qwen3.8-27B-Heretic-Abliterated-Uncensored-GGUF",
    url: "https://huggingface.co/0bserverx/Qwen3.8-27B-Heretic-Abliterated-Uncensored-GGUF",
    metricLabel: "4.7M downloads",
    metricValue: 4700000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "low",
    fit: "Q4 24GB / IQ2 12GB GPU",
    bullets: [
      "Q4 recommended for 24 GB GPUs",
      "IQ2 builds fit 12 GB GPUs",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "SC117 Qwen3.8 Flash-Next abliterated",
    repo: "SC117/Qwen3.8-Flash-Next-GSQ-RCO-abliterated-GGUF",
    url: "https://huggingface.co/SC117/Qwen3.8-Flash-Next-GSQ-RCO-abliterated-GGUF",
    metricLabel: "3.4M downloads",
    metricValue: 3400000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "heavy",
    fit: "Large machine · 67–84 GB",
    bullets: [
      "Large model with 67 GB to 84 GB GGUF files",
      "Requires high-VRAM or high-RAM workstation",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "Ornith-1.5-9B uncensored",
    repo: "mradermacher/Ornith-1.5-9B-uncensored-GGUF",
    url: "https://huggingface.co/mradermacher/Ornith-1.5-9B-uncensored-GGUF",
    metricLabel: "2.6M downloads",
    metricValue: 2600000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "low",
    fit: "Small GPU · 5.6 GB Q4",
    bullets: [
      "Compact 9B model — Q4 file is 5.6 GB",
      "Fits easily on small consumer GPUs",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "JonathanColetti Qwen3.8-27B Uncensored",
    repo: "JonathanColetti/Qwen3.8-27B-Uncensored-GGUF",
    url: "https://huggingface.co/JonathanColetti/Qwen3.8-27B-Uncensored-GGUF",
    metricLabel: "2.1M downloads",
    metricValue: 2100000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "mid",
    fit: "27B · Reduced refusals",
    bullets: [
      "Refusals reduced, not fully removed (per model card)",
      "27B GGUF build",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "HauhauCS Qwen3.6-35B-A3B Uncensored",
    repo: "HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive",
    url: "https://huggingface.co/HauhauCS/Qwen3.6-35B-A3B-Uncensored-HauhauCS-Aggressive",
    metricLabel: "1.8M downloads",
    metricValue: 1800000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "mid",
    fit: "4,234 likes · April release",
    bullets: [
      "4,234 Hugging Face likes",
      "Established April release (Aggressive series)",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "AtomicChat LFM2.5-24B-A2B Uncensored",
    repo: "AtomicChat/LFM2.5-24B-A2B-Uncensored-GGUF",
    url: "https://huggingface.co/AtomicChat/LFM2.5-24B-A2B-Uncensored-GGUF",
    metricLabel: "1.8M downloads",
    metricValue: 1800000,
    license: "LFM 1.0",
    licenseWarn: true,
    openLicense: false,
    hardware: "mid",
    fit: "Liquid AI · 24B-A2B",
    bullets: [
      "Liquid AI 24B-A2B uncensored GGUF build",
      "Uses LFM 1.0 license (not standard OSI open-source)"
    ]
  },
  {
    source: "hf",
    name: "HauhauCS Qwen3.8-27B Uncensored MTP",
    repo: "HauhauCS/Qwen3.8-27B-Uncensored-HauhauCS-Aggressive-MTP-GGUF",
    url: "https://huggingface.co/HauhauCS/Qwen3.8-27B-Uncensored-HauhauCS-Aggressive-MTP-GGUF",
    metricLabel: "1.3M downloads",
    metricValue: 1300000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "mid",
    fit: "Faster MTP decoding",
    bullets: [
      "Includes Multi-Token Prediction (MTP) for faster decoding",
      "27B Aggressive uncensored variant",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "AtomicChat MiniCPM-V 4.7 35B Uncensored",
    repo: "AtomicChat/MiniCPM-V-4.7-35B-A3B-Uncensored-GGUF",
    url: "https://huggingface.co/AtomicChat/MiniCPM-V-4.7-35B-A3B-Uncensored-GGUF",
    metricLabel: "935K downloads",
    metricValue: 935000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "mid",
    vision: true,
    fit: "Vision · 20.1 GB (24GB GPU)",
    bullets: [
      "Vision-language uncensored model",
      "20.1 GB build targets 24 GB GPUs",
      "Apache 2.0 license"
    ]
  },
  {
    source: "hf",
    name: "HauhauCS Gemma 4 E4B Uncensored",
    repo: "HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive",
    url: "https://huggingface.co/HauhauCS/Gemma-4-E4B-Uncensored-HauhauCS-Aggressive",
    metricLabel: "669K downloads",
    metricValue: 669000,
    license: "Gemma",
    licenseWarn: true,
    openLicense: false,
    hardware: "low",
    fit: "Low-end PC · E4B",
    bullets: [
      "Small footprint built for low-end PCs",
      "Published under the Gemma license"
    ]
  },
  {
    source: "hf",
    name: "AtomicChat Ternary Bonsai 2.5 27B Uncensored",
    repo: "AtomicChat/Ternary-Bonsai-2.5-27B-Uncensored-GGUF",
    url: "https://huggingface.co/AtomicChat/Ternary-Bonsai-2.5-27B-Uncensored-GGUF",
    metricLabel: "157K downloads",
    metricValue: 157000,
    license: "Apache 2.0",
    openLicense: true,
    hardware: "low",
    fit: "27B in 5.99 GB",
    bullets: [
      "Packs a 27B model into one 5.99 GB ternary file",
      "Fits consumer GPUs with tight VRAM",
      "Apache 2.0 license"
    ]
  },
  {
    source: "gh",
    name: "Locally Uncensored",
    repo: "PurpleDoubleD/locally-uncensored",
    url: "https://github.com/PurpleDoubleD/locally-uncensored",
    metricLabel: "9,827 stars",
    metricValue: 9827,
    license: "AGPL-3.0",
    openLicense: false,
    viral: true,
    hardware: "mid",
    vision: true,
    fit: "Desktop Studio",
    bullets: [
      "Desktop studio for local chat, images, video & coding agent",
      "AGPL-3.0 license"
    ]
  },
  {
    source: "gh",
    name: "all-uncensored-ai",
    repo: "51bodila/all-uncensored-ai",
    url: "https://github.com/51bodila/all-uncensored-ai",
    metricLabel: "7,905 stars",
    metricValue: 7905,
    license: "MIT",
    openLicense: true,
    hardware: "low",
    fit: "1-Command Setup · Dec 10",
    bullets: [
      "One command picks & sets up the best uncensored model for your device",
      "Created Dec 10 · MIT license"
    ]
  },
  {
    source: "gh",
    name: "Portable Local Studio",
    repo: "techjarves/Portable-Local-Studio",
    url: "https://github.com/techjarves/Portable-Local-Studio",
    metricLabel: "2,223 stars",
    metricValue: 2223,
    license: "MIT",
    openLicense: true,
    hardware: "low",
    vision: true,
    fit: "Portable Offline Studio",
    bullets: [
      "Portable offline studio for chat, images & speech",
      "MIT license"
    ]
  },
  {
    source: "gh",
    name: "Uncensored Local AI Multiplatform",
    repo: "techjarves/Uncensored-Local-AI-Multiplatform",
    url: "https://github.com/techjarves/Uncensored-Local-AI-Multiplatform",
    metricLabel: "2,025 stars",
    metricValue: 2025,
    license: "See Repo",
    openLicense: false,
    hardware: "low",
    fit: "Android + iOS",
    bullets: [
      "Runs GGUF models offline on Android and iOS",
      "Mobile-first local inference"
    ]
  },
  {
    source: "gh",
    name: "Oathburn",
    repo: "Oathbreaker-AI/oathburn",
    url: "https://github.com/Oathbreaker-AI/oathburn",
    metricLabel: "527 stars",
    metricValue: 527,
    license: "AGPL-3.0",
    openLicense: false,
    hardware: "mid",
    fit: "Refusal Removal Tool",
    bullets: [
      "Automatically removes refusals from models",
      "Maintained fork of Heretic (archived Nov 28) · AGPL-3.0"
    ]
  },
  {
    source: "gh",
    name: "claude-mem",
    repo: "thedotmack/claude-mem",
    url: "https://github.com/thedotmack/claude-mem",
    metricLabel: "552.8K X views",
    metricValue: 552800,
    license: "See Repo",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "Coding Agent Memory",
    bullets: [
      "Persistent memory across sessions for Claude Code, Codex & OpenCode",
      "552.8K views on @NINJA____1 (551.2K / 5.3K likes quote)"
    ]
  },
  {
    source: "gh",
    name: "free-claude-code",
    repo: "Alishahryar1/free-claude-code",
    url: "https://github.com/Alishahryar1/free-claude-code",
    metricLabel: "158.4K X views",
    metricValue: 158400,
    license: "See Repo",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "49 Free Providers",
    bullets: [
      "Open-source router for Claude Code, Codex, VS Code & Pi across 49 free providers",
      "158.4K views / 1.4K likes on @NINJA____1"
    ]
  },
  {
    source: "gh",
    name: "FreeTube",
    repo: "FreeTubeApp/FreeTube",
    url: "https://github.com/FreeTubeApp/FreeTube",
    metricLabel: "86.5K X views",
    metricValue: 86500,
    license: "Open Source",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "Desktop App",
    bullets: [
      "Privacy-focused open-source YouTube desktop app with no ads & SponsorBlock",
      "86.5K views / 525 likes on @NINJA____1"
    ]
  },
  {
    source: "gh",
    name: "spotify-downloader (spotDL)",
    repo: "spotDL/spotify-downloader",
    url: "https://github.com/spotDL/spotify-downloader",
    metricLabel: "73.4K X views",
    metricValue: 73400,
    license: "MIT",
    openLicense: true,
    viral: true,
    hardware: "low",
    fit: "Local Audio CLI",
    bullets: [
      "Downloads Spotify playlists & tracks as MP3 with metadata and album art",
      "73.4K views / 957 likes on @NINJA____1"
    ]
  },
  {
    source: "gh",
    name: "Lightpanda Browser",
    repo: "lightpanda-io/browser",
    url: "https://github.com/lightpanda-io/browser",
    metricLabel: "21.1K X views",
    metricValue: 21100,
    license: "Open Source",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "~123MB RAM · 9x Faster",
    bullets: [
      "Lightweight headless browser written in Zig for AI agents & automation",
      "21.1K views / 352 likes on @NINJA____1"
    ]
  },
  {
    source: "gh",
    name: "Jailbreaks Prompt Archive",
    repo: "togg53192-cmd/jailbreaks",
    url: "https://github.com/togg53192-cmd/jailbreaks",
    metricLabel: "16.4K X views",
    metricValue: 16400,
    license: "See Repo",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "Gemini · DeepSeek · Kimi",
    bullets: [
      "Public repository of jailbreak prompts for Gemini, DeepSeek, GLM & Kimi",
      "16.4K views / 298 likes on @NINJA____1"
    ]
  },
  {
    source: "gh",
    name: "Skyvern",
    repo: "Skyvern-AI/skyvern",
    url: "https://github.com/Skyvern-AI/skyvern",
    metricLabel: "1.4K X views",
    metricValue: 1429,
    license: "Open Source",
    openLicense: false,
    viral: true,
    hardware: "mid",
    vision: true,
    fit: "AI Browser Agent",
    bullets: [
      "Open-source AI browser automation agent that fills forms & navigates without APIs",
      "Featured on @NINJA____1"
    ]
  },
  {
    source: "gh",
    name: "Strata",
    repo: "Niko1221/Strata",
    url: "https://github.com/Niko1221/Strata",
    metricLabel: "1.1K X views",
    metricValue: 1051,
    license: "See Repo",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "35B on 6GB GPU",
    bullets: [
      "One-click local installer for running 35B models on a 6GB GPU",
      "Connects directly to Codex, Claude Code, or OpenCode"
    ]
  },
  {
    source: "hf",
    name: "Qwen3.5-4B-heretic",
    repo: "saidutta69/Qwen3.5-4B-heretic",
    url: "https://huggingface.co/saidutta69/Qwen3.5-4B-heretic",
    metricLabel: "83.1K X views",
    metricValue: 83100,
    license: "Open Weights",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "~2.7 GB · Offline PC",
    bullets: [
      "Compact ~2.7 GB uncensored 4B Qwen3.5 Heretic model for offline PCs",
      "83.1K views / 1.2K likes on @NINJA____1"
    ]
  },
  {
    source: "hf",
    name: "Qwen3.5-9B Claude-4.6 HighIQ Heretic",
    repo: "DavidAU/Qwen3.5-9B-Claude-4.6-HighIQ-THINKING-HERETIC-UNCENSORED",
    url: "https://huggingface.co/DavidAU/Qwen3.5-9B-Claude-4.6-HighIQ-THINKING-HERETIC-UNCENSORED",
    metricLabel: "33.6K X views",
    metricValue: 33600,
    license: "Open Weights",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "9B Thinking · Consumer PC",
    bullets: [
      "Heretic-abliterated 9B thinking model tuned for high-IQ reasoning & near-zero refusals",
      "33.6K views / 115 likes on @NINJA____1"
    ]
  },
  {
    source: "hf",
    name: "DeepSeek-V4-Pro Qwen3.5-9B Heretic GGUF",
    repo: "mradermacher/DeepSeek-V4-Pro-Qwen3.5-9B-UNCENSORED-heretic-GGUF",
    url: "https://huggingface.co/mradermacher/DeepSeek-V4-Pro-Qwen3.5-9B-UNCENSORED-heretic-GGUF",
    metricLabel: "29.2K X views",
    metricValue: 29200,
    license: "Open Weights",
    openLicense: false,
    viral: true,
    hardware: "low",
    fit: "~5.7 GB GGUF",
    bullets: [
      "Heretic-abliterated 9B reasoning GGUF (~5.7 GB) with minimal refusals",
      "29.2K views / 596 likes on @NINJA____1"
    ]
  },
  {
    source: "hf",
    name: "Qwen-Image-2.1 Uncensored Omni Quantized",
    repo: "chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized",
    url: "https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized",
    metricLabel: "13.1K X views",
    metricValue: 13100,
    license: "Open Weights",
    openLicense: false,
    viral: true,
    hardware: "low",
    vision: true,
    fit: "Image Gen · ~3.7 GB",
    bullets: [
      "Quantized uncensored Qwen Image 2.1 (~3.7 GB smallest build) for local image gen & editing",
      "13.1K views / 169 likes on @NINJA____1"
    ]
  },
  {
    source: "hf",
    name: "DeepSeek-V4.1-Flash NVFP4 (NVIDIA)",
    repo: "nvidia/DeepSeek-V4.1-Flash-1017-NVFP4",
    url: "https://huggingface.co/nvidia/DeepSeek-V4.1-Flash-1017-NVFP4",
    metricLabel: "11.8K X views",
    metricValue: 11800,
    license: "Open Weights",
    openLicense: false,
    viral: true,
    hardware: "heavy",
    fit: "NVFP4 · -81 GB",
    bullets: [
      "NVIDIA NVFP4 quant cuts 81 GB while keeping near-identical coding performance",
      "11.8K views / 150 likes on @NINJA____1"
    ]
  }
];

const FREE_TEASER_COUNT = 4;

function isUnlocked() {
  return localStorage.getItem("ninja_uncensored_unlocked") === "1";
}

function openFollowGate() {
  const gate = document.getElementById("follow-gate");
  if (gate && typeof gate.showModal === "function" && !gate.open) {
    gate.showModal();
  }
}

function initFollowGate(onUnlock) {
  const gate = document.getElementById("follow-gate");
  const followBtn = document.getElementById("gate-follow-btn");
  const unlockBtn = document.getElementById("gate-unlock-btn");
  const previewBtn = document.getElementById("gate-preview-btn");
  const banner = document.getElementById("unlock-banner");
  const bannerBtn = document.getElementById("banner-unlock-btn");
  const statusEl = document.getElementById("gate-status");

  function syncBanner() {
    if (banner) banner.hidden = isUnlocked();
  }

  syncBanner();
  if (!gate || !followBtn || !unlockBtn) return;

  if (bannerBtn) {
    bannerBtn.addEventListener("click", openFollowGate);
  }

  if (previewBtn) {
    previewBtn.addEventListener("click", () => gate.close());
  }

  followBtn.addEventListener("click", () => {
    unlockBtn.disabled = false;
    if (statusEl) {
      statusEl.textContent = "Step 01 complete. Click Unlock Index to reveal all 33.";
    }
  });

  unlockBtn.addEventListener("click", () => {
    if (unlockBtn.disabled) return;
    localStorage.setItem("ninja_uncensored_unlocked", "1");
    gate.close();
    syncBanner();
    showToast("All 33 models & tools unlocked!");
    if (typeof onUnlock === "function") onUnlock();
  });
}

function scoreEntry(item, vram, goal) {
  if (vram === "any" && goal === "any") return null;
  let score = 30;
  const hay = `${item.name} ${item.fit} ${item.bullets.join(" ")}`.toLowerCase();

  if (vram === "8gb") {
    if (item.hardware === "low") score += 45;
    else if (item.hardware === "mid") score += 10;
  } else if (vram === "12gb") {
    if (item.hardware === "low") score += 40;
    else if (item.hardware === "mid") score += 28;
  } else if (vram === "24gb") {
    if (item.hardware === "mid") score += 45;
    else if (item.hardware === "low") score += 25;
  } else if (vram === "64gb") {
    if (item.hardware === "heavy") score += 48;
    else if (item.hardware === "mid") score += 32;
  }

  if (goal === "chat") {
    if (item.source === "hf" && !item.vision) score += 25;
    if (hay.includes("uncensored") || hay.includes("abliterated")) score += 10;
  } else if (goal === "coding") {
    if (hay.includes("coding") || hay.includes("claude") || hay.includes("codex") || hay.includes("qwen") || hay.includes("deepseek") || hay.includes("browser")) {
      score += 32;
    }
  } else if (goal === "vision") {
    if (item.vision) score += 42;
  } else if (goal === "abliterate") {
    if (item.source === "gh" || hay.includes("heretic") || hay.includes("refusal") || hay.includes("oathburn") || hay.includes("jailbreak")) {
      score += 35;
    }
  }

  if (item.viral) score += 5;
  return Math.min(score, 99);
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2000);
}

function getSavedSet() {
  try {
    const raw = JSON.parse(localStorage.getItem("uncensored_saved") || "[]");
    return new Set(Array.isArray(raw) ? raw : []);
  } catch {
    return new Set();
  }
}

function saveSet(set) {
  localStorage.setItem("uncensored_saved", JSON.stringify([...set]));
  const countEl = document.getElementById("saved-count");
  if (countEl) countEl.textContent = String(set.size);
  const shareStack = document.getElementById("share-stack-btn");
  if (shareStack) {
    const names = [...set].slice(0, 3).map((r) => r.split("/")[1] || r);
    const text = names.length
      ? `My local uncensored AI stack (${names.join(", ")}) from @NINJA____1's Uncensored Index:`
      : `Exploring 33 uncensored AI models & local tools curated by @NINJA____1`;
    shareStack.href = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`;
  }
}

function initThemeToggle() {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("uncensored_theme");
  const initial = saved === "light" || saved === "dark" ? saved : "dark";
  root.setAttribute("data-theme", initial);
  if (btn) btn.textContent = initial === "dark" ? "Light" : "Dark";

  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const applyTheme = () => {
      root.setAttribute("data-theme", next);
      localStorage.setItem("uncensored_theme", next);
      btn.textContent = next === "dark" ? "Light" : "Dark";
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && typeof document.startViewTransition === "function") {
      document.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  });
}

function renderDirectory(state) {
  const grid = document.getElementById("directory-grid");
  const countEl = document.getElementById("results-count");
  if (!grid || !countEl) return;

  const savedSet = getSavedSet();
  const q = state.query.trim().toLowerCase();
  let items = ENTRIES.filter((item) => {
    if (state.savedOnly && !savedSet.has(item.repo)) return false;
    if (state.source !== "all" && item.source !== state.source) return false;
    if (state.hardware === "viral" && !item.viral) return false;
    if (state.hardware === "low" && item.hardware !== "low") return false;
    if (state.hardware === "mid" && item.hardware !== "mid") return false;
    if (state.hardware === "heavy" && item.hardware !== "heavy") return false;
    if (state.hardware === "vision" && !item.vision) return false;
    if (state.hardware === "open" && !item.openLicense) return false;
    if (q) {
      const hay = `${item.name} ${item.repo} ${item.license} ${item.fit} ${item.bullets.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const unlocked = isUnlocked();
  const hasMatcher = state.vram !== "any" || state.goal !== "any";

  items = items.map((item) => ({
    ...item,
    matchScore: scoreEntry(item, state.vram, state.goal)
  }));

  if (hasMatcher) {
    items.sort((a, b) => (b.matchScore - a.matchScore) || (b.metricValue - a.metricValue));
  } else if (state.sort === "name") {
    items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  } else {
    items = [...items].sort((a, b) => b.metricValue - a.metricValue);
  }

  const matchSummary = document.getElementById("match-summary");
  if (matchSummary) {
    matchSummary.textContent = hasMatcher && items.length
      ? `Top match: ${items[0].name} (${items[0].matchScore}% fit)`
      : "Select your GPU/RAM + goal to score all 33 tools";
  }

  countEl.textContent = unlocked
    ? `Showing ${items.length} of ${ENTRIES.length} entries`
    : `Previewing 4 of ${items.length} matching entries · Follow @NINJA____1 to unlock all`;
  grid.replaceChildren();

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = state.savedOnly
      ? "No saved entries yet. Click Save on any card to bookmark it."
      : "No models or tools match your filters. Click Reset all filters above.";
    grid.appendChild(empty);
    return;
  }

  items.forEach((item, idx) => {
    const isLocked = !unlocked && idx >= FREE_TEASER_COUNT;
    const isBest = hasMatcher && idx === 0 && !isLocked;

    const card = document.createElement("article");
    card.className = `entry-card ${isBest ? "is-best-match" : ""} ${isLocked ? "is-locked" : ""}`;
    card.dataset.repo = item.repo;
    card.style.setProperty("--i", String(idx));

    const main = document.createElement("div");

    const top = document.createElement("div");
    top.className = "entry-top";

    const badges = document.createElement("div");
    badges.className = "badge-group";

    const src = document.createElement("span");
    src.className = `source-badge ${item.source === "hf" ? "is-hf" : "is-gh"}`;
    src.textContent = item.source === "hf" ? "HUGGING FACE" : "GITHUB";

    const lic = document.createElement("span");
    lic.className = `license-badge ${item.licenseWarn ? "is-warn" : ""}`;
    lic.textContent = item.license;

    badges.append(src, lic);

    if (item.matchScore !== null) {
      const mBadge = document.createElement("span");
      mBadge.className = "match-badge";
      mBadge.textContent = idx === 0 ? `#1 BEST FIT · ${item.matchScore}%` : `${item.matchScore}% FIT`;
      badges.appendChild(mBadge);
    }

    if (item.viral) {
      const viral = document.createElement("span");
      viral.className = "viral-badge";
      viral.textContent = "VIRAL";
      badges.appendChild(viral);
    }

    const metric = document.createElement("span");
    metric.className = "metric-pill";
    metric.textContent = item.metricLabel;

    top.append(badges, metric);

    const title = document.createElement("h2");
    title.className = "entry-title";
    const titleLink = document.createElement("a");
    titleLink.href = item.url;
    titleLink.target = "_blank";
    titleLink.rel = "noopener noreferrer";
    titleLink.textContent = item.name;
    title.appendChild(titleLink);

    const repo = document.createElement("span");
    repo.className = "entry-repo";
    repo.textContent = item.repo;

    const ul = document.createElement("ul");
    ul.className = "entry-bullets";
    item.bullets.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });

    main.append(top, title, repo, ul);

    const foot = document.createElement("div");
    foot.className = "entry-foot";

    const fit = document.createElement("span");
    fit.className = "fit-tag";
    fit.textContent = item.fit;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "card-btn";
    copyBtn.textContent = "Copy ID";
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(item.repo).catch(() => {});
      copyBtn.textContent = "Copied ✓";
      copyBtn.classList.add("is-copied");
      showToast(`Copied ${item.repo}`);
      setTimeout(() => {
        copyBtn.textContent = "Copy ID";
        copyBtn.classList.remove("is-copied");
      }, 1500);
    });

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    const isSaved = savedSet.has(item.repo);
    saveBtn.className = `card-btn ${isSaved ? "is-saved" : ""}`;
    saveBtn.textContent = isSaved ? "Saved ★" : "Save";
    saveBtn.setAttribute("aria-pressed", String(isSaved));
    saveBtn.addEventListener("click", () => {
      const current = getSavedSet();
      if (current.has(item.repo)) {
        current.delete(item.repo);
        saveBtn.textContent = "Save";
        saveBtn.classList.remove("is-saved");
        saveBtn.setAttribute("aria-pressed", "false");
        showToast("Removed from saved");
      } else {
        current.add(item.repo);
        saveBtn.textContent = "Saved ★";
        saveBtn.classList.add("is-saved");
        saveBtn.setAttribute("aria-pressed", "true");
        showToast("Saved to your list");
      }
      saveSet(current);
      if (state.savedOnly) renderDirectory(state);
    });

    const shareLink = document.createElement("a");
    shareLink.className = "card-btn";
    shareLink.href = `https://x.com/intent/tweet?text=${encodeURIComponent(`Found ${item.name} (${item.fit}) via @NINJA____1's Uncensored Index:`)}&url=${encodeURIComponent(item.url)}`;
    shareLink.target = "_blank";
    shareLink.rel = "noopener noreferrer";
    shareLink.textContent = "Share ↗";

    const link = document.createElement("a");
    link.className = "card-btn card-btn-open";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = item.source === "hf" ? "Open HF ↗" : "Open Repo ↗";

    actions.append(copyBtn, saveBtn, shareLink, link);
    foot.append(fit, actions);
    card.append(main, foot);

    if (isLocked) {
      const overlay = document.createElement("div");
      overlay.className = "lock-overlay";
      const lockTxt = document.createElement("span");
      lockTxt.textContent = "FOLLOW @NINJA____1 TO UNLOCK";
      const lockBtn = document.createElement("button");
      lockBtn.type = "button";
      lockBtn.className = "btn btn-amber";
      lockBtn.textContent = "Unlock All 33 →";
      overlay.append(lockTxt, lockBtn);
      card.appendChild(overlay);
      card.addEventListener("click", (e) => {
        e.preventDefault();
        openFollowGate();
      });
    }

    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  saveSet(getSavedSet());

  const state = {
    source: "all",
    hardware: "all",
    sort: "rank",
    query: "",
    savedOnly: false,
    vram: "any",
    goal: "any"
  };

  initFollowGate(() => renderDirectory(state));

  const tabs = document.querySelectorAll(".tab-btn");
  const quickPills = document.querySelectorAll(".q-pill");
  const matcherPills = document.querySelectorAll(".m-pill");
  const searchInput = document.getElementById("search-input");
  const hwSelect = document.getElementById("hardware-filter");
  const sortSelect = document.getElementById("sort-select");
  const resetBtn = document.getElementById("reset-filters");
  const savedBtn = document.getElementById("saved-filter-btn");
  const densityBtn = document.getElementById("density-toggle");
  const randomBtn = document.getElementById("random-pick-btn");
  const jumpViralBtn = document.getElementById("jump-viral-btn");
  const topBtn = document.getElementById("back-to-top");

  function syncHardware(val) {
    state.hardware = val;
    if (hwSelect) hwSelect.value = val;
    quickPills.forEach((p) => p.classList.toggle("is-active", p.dataset.hw === val));
    renderDirectory(state);
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      state.source = btn.dataset.source || "all";
      renderDirectory(state);
    });
  });

  quickPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      syncHardware(pill.dataset.hw || "all");
    });
  });

  matcherPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const groupEl = pill.closest(".matcher-pills");
      const group = groupEl ? groupEl.dataset.group : "";
      if (!group) return;
      groupEl.querySelectorAll(".m-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      state[group] = pill.dataset.val || "any";
      renderDirectory(state);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      renderDirectory(state);
    });
  }

  if (hwSelect) {
    hwSelect.addEventListener("change", () => syncHardware(hwSelect.value));
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      renderDirectory(state);
    });
  }

  if (savedBtn) {
    savedBtn.addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      savedBtn.classList.toggle("is-active", state.savedOnly);
      savedBtn.setAttribute("aria-pressed", String(state.savedOnly));
      renderDirectory(state);
    });
  }

  if (densityBtn) {
    densityBtn.addEventListener("click", () => {
      const compact = document.body.classList.toggle("is-compact");
      densityBtn.classList.toggle("is-active", compact);
      densityBtn.setAttribute("aria-pressed", String(compact));
      densityBtn.textContent = compact ? "Detailed" : "Compact";
    });
  }

  if (randomBtn) {
    randomBtn.addEventListener("click", () => {
      const cards = [...document.querySelectorAll(".entry-card")];
      if (!cards.length) return;
      cards.forEach((c) => c.classList.remove("is-highlighted"));
      const pick = cards[Math.floor(Math.random() * cards.length)];
      pick.classList.add("is-highlighted");
      pick.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast(`Picked: ${pick.dataset.repo || "Random tool"}`);
      setTimeout(() => pick.classList.remove("is-highlighted"), 2600);
    });
  }

  if (jumpViralBtn) {
    jumpViralBtn.addEventListener("click", () => {
      syncHardware("viral");
      document.getElementById("directory-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.source = "all";
      state.hardware = "all";
      state.sort = "rank";
      state.query = "";
      state.savedOnly = false;
      state.vram = "any";
      state.goal = "any";
      tabs.forEach((t) => {
        const isAll = t.dataset.source === "all";
        t.classList.toggle("is-active", isAll);
        t.setAttribute("aria-selected", String(isAll));
      });
      document.querySelectorAll(".matcher-pills").forEach((g) => {
        g.querySelectorAll(".m-pill").forEach((p) => p.classList.toggle("is-active", p.dataset.val === "any"));
      });
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "rank";
      if (savedBtn) {
        savedBtn.classList.remove("is-active");
        savedBtn.setAttribute("aria-pressed", "false");
      }
      syncHardware("all");
    });
  }

  if (topBtn) {
    window.addEventListener("scroll", () => {
      topBtn.classList.toggle("is-visible", window.scrollY > 360);
    }, { passive: true });
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  renderDirectory(state);
});
