use jvlang_relay_failover::{eea_effective_multiplier, multi_relay_sla, verify_url};

fn main() {
    println!("=== jvlang-relay-failover (2026-12-11 Snapshot) ===");
    println!("Monitored: 775 relays | Online: 360 (46.5%) | >=3d Outage Warning: 413 (53.3%)");
    println!("Single relay 92% SLA -> 1 node: {:.4}% | 2-node failover: {:.4}% | 3-node failover: {:.4}%",
        multi_relay_sla(0.92, 1) * 100.0,
        multi_relay_sla(0.92, 2) * 100.0,
        multi_relay_sla(0.92, 3) * 100.0
    );
    println!("EEA Effective Cost Multiplier (VAT + 2.5% FX):");
    println!("  LU (17% TVA): {:.2}%", (eea_effective_multiplier(0.17, 0.025) - 1.0) * 100.0);
    println!("  BE (21% BTW): {:.2}%", (eea_effective_multiplier(0.21, 0.025) - 1.0) * 100.0);
    println!("  CZ (21% DPH): {:.2}%", (eea_effective_multiplier(0.21, 0.025) - 1.0) * 100.0);
    println!("  HU (27% AFA): {:.2}%", (eea_effective_multiplier(0.27, 0.025) - 1.0) * 100.0);
    println!("Live Green-Light Check: https://jvlangai.com/alive?utm_source=rust_cli");
    println!("Example Verified Route: {}", verify_url("kfcv50-link"));
}
