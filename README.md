<!-- wave57-2026-12-12 -->
> **2026-12-12 12:20 Live Audit (356/776 Relays Online · 94,846 Clean Quotes)**: Zero-upload [Workflow Config (Coze/Dify/n8n)](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-18) · [MCP Token Tax Calc](https://jvlangai.com/tools/mcp-token-tax-calc?utm_source=github&utm_medium=readme&utm_campaign=g1030-18) · [Claude Opus 5.5](https://jvlangai.com/models/claude-opus-5-5?utm_source=github&utm_medium=readme&utm_campaign=g1030-18) · [GPT-6.3 Astra](https://jvlangai.com/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=g1030-18) · [Live Uptime /alive](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-18)

# rust-llm-relay-failover-kit

<!-- JVLANG_W54_SYNC -->
> **2026-12-12 Live Telemetry (776 Relays · 356 Online 45.9%)**: [GPT-6.3 Astra ($8/$40) Live Quotes](https://jvlangai.com/models/gpt-6-3-astra?utm_source=github_readme&utm_campaign=g1030-14) · [Gemini 4 Argon 12/15 Sunset Alternatives](https://jvlangai.com/models/gemini-4-neon?utm_source=github_readme&utm_campaign=g1030-14) · [26.9KB Zero-Upload Anti-Nerf Detector](https://jvlangai.com/tools/fake-model-detector-prompts?utm_source=github_readme&utm_campaign=g1030-14) · [776-Relay Green-Light Board (/alive)](https://jvlangai.com/alive?utm_source=github_readme&utm_campaign=g1030-14)
<!-- /JVLANG_W54_SYNC -->

> **2026-12-11 Live Telemetry (from [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github_readme&utm_medium=rust_failover_kit)):** Out of **775 monitored LLM API relays**, only **360 are online (46.5%)** while **413 (53.3%)** have been unreachable for ≥3 consecutive days. Upgrading from a single 92% relay to a 3-node Rust/LiteLLM/Nginx failover pool raises SLA to **99.95%** and cuts Windsurf $200 Max spend by **48%–66%**.

[![Live Pages ZH](https://img.shields.io/badge/Live_Tool-中文主版-34d399)](https://2eu55.github.io/rust-llm-relay-failover-kit/)
[![Live Pages EN](https://img.shields.io/badge/Live_Tool-Global_EN-38bdf8)](https://2eu55.github.io/rust-llm-relay-failover-kit/en.html)
[![Live Pages EEA](https://img.shields.io/badge/EEA_VAT_Audit-BE·CZ·HU·LU-fbbf24)](https://2eu55.github.io/rust-llm-relay-failover-kit/eea-eu.html)

## What's Inside (100% Local, Zero Key Upload)
- **Rust crate (`Cargo.toml`, `src/lib.rs`, `src/main.rs`)**: Zero-dependency SLA & EEA VAT/FX multiplier calculator (`cargo test`).
- **Production Failover Templates (`templates/`)**:
  - `litellm-failover-router.yaml` (HTTP 429/502/504 auto-retry + 180s cooldown + compliant cloud fallback)
  - `nginx-llm-upstream-failover.conf` (L7 circuit breaker with `proxy_buffering off` for SSE streaming)
  - `docker-compose.failover.yml`
- **Zero-Dependency Node 18+ Offline CLI (`scripts/failover-audit.mjs`)**:
  ```bash
  node scripts/failover-audit.mjs summary
  node scripts/failover-audit.mjs eea
  ```
- **Interactive Static Web Suite (`docs/`)**: Chinese, Global EN, and EEA 4-Country (**Belgium 21% BTW, Czechia 21% DPH, Hungary 27% ÁFA, Luxembourg 17% TVA**) calculator + 1200×630 PNG export.

## 2026-12-11 EEA VAT + 2.5% FX Reality Check (Windsurf $200 Max)
| Country | VAT | Total Markup (VAT+FX) | Real Monthly Cost |
| :--- | :--- | :--- | :--- |
| Luxembourg (LU) | 17% TVA | +19.93% | $239.85 |
| Belgium (BE) | 21% BTW/TVA | +24.03% | $248.05 |
| Czechia (CZ) | 21% DPH | +24.03% | $248.05 |
| Hungary (HU) | **27% ÁFA** | **+30.18%** | **$260.35** |

## Always Verify Live Green-Light Status Before Topping Up
Relays go offline or change billing multipliers daily. Check live status at:
- Live Uptime Board: https://jvlangai.com/alive?utm_source=github_readme&utm_medium=rust_failover_kit
- Verified Claude API Pricing: https://jvlangai.com/best/claude-api?utm_source=github_readme&utm_medium=rust_failover_kit
- Zero-Upload Config Generator: https://jvlangai.com/tools/config-generator?utm_source=github_readme&utm_medium=rust_failover_kit
- Official Recharge / 1h Cache TTL Accounts: https://jvlangai.com/gpt-recharge?utm_source=github_readme&utm_medium=rust_failover_kit

<!-- JVLANG-LIVE-2026-12-12-W50-START -->
## 2026-12-12 Live Cleaned Benchmark Sync (Rust 高并发 LLM Relay Failover + 95,881 条净洗报价探针接入)

- **Live Relay Health (2026-12-12)**: **356 / 776 relays online (45.9%)** after purging **3,487** outlier quotes (95,881 verified quotes live) → Check green uptime first: **[jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github&utm_medium=repo&utm_campaign=g1030-05)**
- **Latest Flagships**: **GPT-6.3 Astra** (Official `$8/$40`, cleaned floor `$4/$20` → [Live Quotes](https://jvlangai.com/models/gpt-6-3-astra?utm_source=github&utm_campaign=g1030-05)) | **Gemini 4 Argon** (72h sunset on Dec 15 → migrate to [Gemini 4 Neon `$3/$15`](https://jvlangai.com/models/gemini-4-neon?utm_source=github&utm_campaign=g1030-05)) | **Gemini 3.8 Flash** (20d to Jan 1 2x hike → [Decouple Guide](https://jvlangai.com/guides/gemini-3-8-flash-price-hike-claude-403-decouple?utm_source=github&utm_campaign=g1030-05))
- **Zero-Backend Tools**: [FX & Multiplier Auditor](/tools/relay-rate-auditor) (`https://jvlangai.com/tools/relay-rate-auditor`) | Remote MCP: `https://jvlangai.com/mcp` | Turnkey 40 Plans: [jvlangai.com/gpt-recharge](https://jvlangai.com/gpt-recharge?utm_source=github&utm_campaign=g1030-05) (WeChat: `2EU5`)
<!-- JVLANG-LIVE-2026-12-12-W50-END -->


<!-- wave52-cispa-2026-12-12 -->
## 2026-12-12 Telemetry & Zero-Upload Model Tampering Check

- **Live Relay Health**: 356 / 776 relays online (**45.9%**), **94,846** cleaned quotes (per-request outliers removed).
- **Zero-Upload CISPA Model Tampering Detector** (0 API keys uploaded): [https://jvlangai.com/tools/fake-model-detector-prompts](https://jvlangai.com/tools/fake-model-detector-prompts)
- **Live Uptime & Verified Direct Top-Up**: [https://jvlangai.com/alive](https://jvlangai.com/alive) · [https://jvlangai.com/gpt-recharge](https://jvlangai.com/gpt-recharge) (WeChat: `2EU5`)

<!-- jvlang-wave53-tools -->
## 2026-12-12 New Zero-Upload Developer Tools (jvlangai.com)
- **MCP Context Token Tax Calculator (50K–95K Schema Overhead vs 85% Prompt Cache)**: https://jvlangai.com/tools/mcp-token-tax-calc?utm_source=github&utm_campaign=g1030-18
- **n8n / Dify / Open WebUI / LobeChat 404 & 429 LiteLLM Failover Configurator**: https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_campaign=g1030-18
- **30s Anti-Downgrade Blind Model Detector**: https://jvlangai.com/tools/fake-model-detector-prompts?utm_source=github&utm_campaign=g1030-18
- **Live 356/776 LLM Relay Uptime & New Flagships (GPT-6.3 Astra / Gemini 4 / Claude 5.5)**: https://jvlangai.com/alive?utm_source=github&utm_campaign=g1030-18

<!-- jvlang-wave55-context-cache -->
> **2026-12-12 Live Tool**: Test whether a 0.5x discount relay costs **2.08x more** by turn 25 due to stripped Prompt Cache reads — zero-upload local [Context Cache Simulator](https://jvlangai.com/tools/context-cache-simulator?utm_source=github&utm_medium=oss_readme&utm_campaign=g1030-19) · [354-Relay Live Green Board](https://jvlangai.com/alive?utm_source=github&utm_medium=oss_readme&utm_campaign=g1030-19) · [GPT-6.3 Astra / Gemini 4 Benchmark](https://2eu55.github.io/ai-api-relay-monitor/eu-coding-agent-context-cache-tax-gpt63-claude55-gemini4-vat-2026-12-12.html)
