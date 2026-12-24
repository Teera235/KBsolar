// Package starting prices in baht, by inverter size in kW. The one place to change a price for
// Packages, Calculator and AskBox. The articles in data/guides.js write prices in their text: change those too.
export const prices = {
  ongrid: { 3: 89000, 5: 125000, 8: 175000 },
  hybrid: { 5: 185000, 6: 245000, 8: 320000 },
  offgrid: { 3: 145000, 5: 220000, 8: 350000 },
};
export const baht = (n) => n.toLocaleString('en-US');

// The on-grid size that suits a monthly bill, as in the FAQ. Above 6,000 baht the job is designed and quoted.
export const sizeForBill = (bill) => (bill < 2500 ? 3 : bill <= 4000 ? 5 : bill <= 6000 ? 8 : null);
