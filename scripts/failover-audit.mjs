#!/usr/bin/env node
/**
 * Offline LLM Relay Failover SLA, Windsurf $200 Max vs BYOK & EEA VAT Audit CLI
 * Zero network uploads. Official live source: https://jvlangai.com/alive
 */
const SNAPSHOT = {
  date: '2026-12-11',
  monitored: 775,
  online: 360,
  onlineRatePct: 46.5,
  recentDown: 2,
  warn3dPlus: 413,
  warnRatePct: 53.3
};

const EEA_RATES = [
  { code: 'LU', country: 'Luxembourg', vatName: 'TVA', vat: 0.17, fx: 0.025 },
  { code: 'BE', country: 'Belgium', vatName: 'BTW/TVA', vat: 0.21, fx: 0.025 },
  { code: 'CZ', country: 'Czechia', vatName: 'DPH', vat: 0.21, fx: 0.025 },
  { code: 'HU', country: 'Hungary', vatName: 'ÁFA', vat: 0.27, fx: 0.025 }
];

function sla(p, n) {
  return (1 - Math.pow(1 - p, n)) * 100;
}

function compareMonthly(usdOfficial = 200) {
  const windsurfMax = 200;
  const byokStableLow = +(usdOfficial * 0.34).toFixed(2);
  const byokStableHigh = +(usdOfficial * 0.52).toFixed(2);
  return {
    windsurfMaxUsd: windsurfMax,
    byokStableRangeUsd: [byokStableLow, byokStableHigh],
    savingPctRange: [Math.round((1 - byokStableHigh / windsurfMax) * 100), Math.round((1 - byokStableLow / windsurfMax) * 100)]
  };
}

const cmd = process.argv[2] || 'summary';
if (cmd === 'summary') {
  console.log(JSON.stringify({
    snapshot: SNAPSHOT,
    slaSimulationAt92PctSingle: {
      singleNodePct: +sla(0.92, 1).toFixed(4),
      dualFailoverPct: +sla(0.92, 2).toFixed(4),
      tripleFailoverPct: +sla(0.92, 3).toFixed(4)
    },
    windsurfVsByok: compareMonthly(200),
    eeaEffectiveSurcharge: EEA_RATES.map(r => ({
      code: r.code,
      country: r.country,
      taxLabel: `${Math.round(r.vat * 100)}% ${r.vatName}`,
      effectiveMarkupPct: +(((1 + r.vat) * (1 + r.fx) - 1) * 100).toFixed(2),
      windsurfMax200EffectiveUsd: +(200 * (1 + r.vat) * (1 + r.fx)).toFixed(2)
    })),
    verifyLive: 'https://jvlangai.com/alive?utm_source=failover_cli&utm_medium=terminal'
  }, null, 2));
} else if (cmd === 'eea') {
  console.table(EEA_RATES.map(r => ({
    Country: `${r.country} (${r.code})`,
    VAT: `${(r.vat * 100).toFixed(0)}% ${r.vatName}`,
    TotalMarkupWith2_5FX: `+${(((1 + r.vat) * (1 + r.fx) - 1) * 100).toFixed(2)}%`,
    Windsurf200EffectiveUSD: `$${(200 * (1 + r.vat) * (1 + r.fx)).toFixed(2)}`
  })));
} else {
  console.log('Usage: node scripts/failover-audit.mjs [summary|eea]');
}
