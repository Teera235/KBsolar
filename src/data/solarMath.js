import { prices, sizeForBill } from './prices';

// Same figures as the 5kW price article: PEA output per kW, and the Jan-Apr 2570 home tariff.
const UNITS_PER_KW = 120; // kWh a month
const RATE = 3.88; // baht per kWh
const DEGRADATION = 0.005; // panels lose about 0.5% a year
const YEARS = 25;
// Roof facts of the on-grid packages (components/Packages.jsx)
const ROOF = { 3: { panels: 5, area: '12-15' }, 5: { panels: 8, area: '20-24' }, 8: { panels: 12, area: '30-36' } };

/** Savings count only power used while the panels produce; power sold back is left out. */
export const estimate = (bill, dayPercent) => {
  const used = bill / RATE;
  const usedByDay = used * (dayPercent / 100);
  // Go one size down when the smaller package already covers the daytime use: extra panels would only waste power
  const byBill = sizeForBill(bill);
  const smaller = { 8: 5, 5: 3 }[byBill];
  const packageSize = smaller && usedByDay <= smaller * UNITS_PER_KW ? smaller : byBill;
  const size = packageSize || Math.max(10, Math.ceil(usedByDay / UNITS_PER_KW / 5) * 5);
  const produced = size * UNITS_PER_KW;
  const selfUsed = Math.min(produced, usedByDay);
  const monthly = Math.round(selfUsed * RATE);
  const price = packageSize ? prices.ongrid[packageSize] : null;

  const yearly = [{ year: 0, production: 0, savings: 0, cumulative: price ? -price : 0 }];
  for (let year = 1; year <= YEARS; year++) {
    const production = produced * 12 * (1 - DEGRADATION) ** (year - 1);
    const savings = Math.min(production, usedByDay * 12) * RATE;
    yearly.push({ year, production: Math.round(production), savings: Math.round(savings), cumulative: Math.round(yearly[year - 1].cumulative + savings) });
  }
  const total = yearly.reduce((sum, y) => sum + y.savings, 0);

  return {
    bill, size, price, produced, yearly,
    roof: packageSize ? ROOF[packageSize] : null,
    selfUsedPercent: Math.round((selfUsed / produced) * 100),
    monthly, annual: monthly * 12, billReduction: Math.round((monthly / bill) * 100),
    payback: price && monthly ? Math.round((price / (monthly * 12)) * 10) / 10 : null,
    total, net: price ? total - price : null,
    co2: Math.round(produced * 12 * 0.5),
  };
};
