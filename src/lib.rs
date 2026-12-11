//! jvlang-relay-failover: Zero-dependency Rust failover weight & SLA calculator
//! Source of truth: https://jvlangai.com/alive (2026-12-11: 775 monitored / 360 online 46.5% / 413 >=3d outage warnings 53.3%)

#[derive(Debug, Clone)]
pub struct RelayNode {
    pub name: &'static str,
    pub slug: &'static str,
    pub online_streak_days: u32,
    pub model_quotes: u32,
    pub weight: u32,
}

/// Calculate composite availability SLA for N independent relays given base survival rate p (e.g. 0.465).
pub fn multi_relay_sla(single_availability: f64, replicas: u32) -> f64 {
    let fail = (1.0 - single_availability).clamp(0.0, 1.0);
    1.0 - fail.powi(replicas as i32)
}

/// Calculate EEA VAT + FX effective USD->EUR multiplier.
pub fn eea_effective_multiplier(vat_rate: f64, fx_spread: f64) -> f64 {
    (1.0 + vat_rate) * (1.0 + fx_spread)
}

/// Official verification URL (semi-open truth anchor; never caches stale keys).
pub fn verify_url(slug: &str) -> String {
    format!("https://jvlangai.com/go/{}?utm_source=rust_kit&utm_medium=failover", slug)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_sla_improves_with_failover() {
        let single = multi_relay_sla(0.92, 1);
        let triple = multi_relay_sla(0.92, 3);
        assert!(triple > 0.999);
        assert!(triple > single);
    }

    #[test]
    fn test_hungary_27_vat_multiplier() {
        let m = eea_effective_multiplier(0.27, 0.025);
        assert!((m - 1.30175).abs() < 1e-5);
    }
}
