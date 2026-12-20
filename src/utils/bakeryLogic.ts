import { MenuItem } from '../data/naskenData';
import {
  BAKERY_CATEGORIES,
  BakeryCategory,
  BakeryProduct,
} from '../data/ncmBakeryData';

export type BakeryCategoryFilter = 'All' | BakeryCategory;
export type BakeryPurchaseOption = 'Slice' | 'Whole' | 'Tub';

export function filterBakeryProducts(
  products: BakeryProduct[],
  category: BakeryCategoryFilter,
  query: string
): BakeryProduct[] {
  const normalized = query.trim().toLowerCase();
  return products.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    if (!matchesCat) return false;
    if (!normalized) return true;
    const haystack = `${item.name} ${item.description ?? ''} ${item.ingredients ?? ''} ${item.taste ?? ''}`.toLowerCase();
    return haystack.includes(normalized);
  });
}

export function groupBakeryProductsByCategory(
  products: BakeryProduct[]
): { category: BakeryCategory; items: BakeryProduct[] }[] {
  return BAKERY_CATEGORIES.map((category) => ({
    category,
    items: products.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);
}

export function toBakeryCartItem(
  product: BakeryProduct,
  option: BakeryPurchaseOption
): MenuItem | null {
  const price =
    option === 'Slice'
      ? product.slicePrice
      : option === 'Whole'
      ? product.wholePrice
      : product.tubPrice;

  if (price === undefined) return null;

  return {
    id: `ncm-${product.id}-${option.toLowerCase()}`,
    name: `${product.name} (${option})`,
    category: 'Cake',
    price,
    tagline: `NCM Bakery · ${product.category}`,
    description:
      product.description ??
      product.tubInfo ??
      `${product.name} handcrafted by NCM Bakery.`,
    visual: product.category === 'Mille Crepe Cakes' ? 'manis-crepe' : 'bakery-croissant',
    halalCertified: true,
    isRushExpress: option === 'Slice' || option === 'Tub',
  };
}
