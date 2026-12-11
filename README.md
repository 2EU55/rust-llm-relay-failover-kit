# rust-llm-relay-failover-kit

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
