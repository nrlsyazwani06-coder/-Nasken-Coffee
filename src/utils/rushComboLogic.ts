import { MenuItem } from '../data/naskenData';
import { RushCombo } from '../data/rushCombos';

export function getRushComboSavings(combo: Pick<RushCombo, 'regularPrice' | 'comboPrice'>): number {
  return Number(Math.max(0, combo.regularPrice - combo.comboPrice).toFixed(2));
}

export function toRushComboCartItem(combo: RushCombo): MenuItem {
  return {
    id: combo.id,
    name: combo.name,
    category: combo.cartCategory,
    price: combo.comboPrice,
    tagline: `${combo.occasion} · Save RM ${getRushComboSavings(combo).toFixed(2)}`,
    description: combo.items.map((item) => item.label).join(' + '),
    isRushExpress: true,
    halalCertified: true,
    visual: combo.visual,
    imageUrl: combo.items[0]?.imageUrl,
  };
}
