import { MenuCategory, VisualTheme } from './naskenData';

export interface RushComboItem {
  id: string;
  label: string;
  imageUrl: string;
}

export interface RushCombo {
  id: string;
  name: string;
  occasion: string;
  tagline: string;
  cartCategory: MenuCategory;
  visual: VisualTheme;
  prepTimeLabel: string;
  regularPrice: number;
  comboPrice: number;
  items: RushComboItem[];
}

export const RUSH_COMBOS: RushCombo[] = [
  {
    id: 'rush-combo-morning-express',
    name: 'Morning Express Latte Combo',
    occasion: 'Morning Flight',
    tagline: 'Warm classic latte paired with local kopitiam breakfast favourites.',
    cartCategory: 'Coffee & Matcha',
    visual: 'iced-latte',
    prepTimeLabel: '8–12 mins',
    regularPrice: 22.9,
    comboPrice: 19.9,
    items: [
      {
        id: 'classic-hot-latte',
        label: 'Classic Hot Latte',
        imageUrl: '/assets/aistudio/Untitled-design-768x768_b4d3c26c.png',
      },
      {
        id: 'kaya-toast',
        label: 'Kaya Butter Toast',
        imageUrl: '/assets/aistudio/KAYA-TOAST-768x768_68739ee4.png',
      },
      {
        id: 'half-cook-egg',
        label: 'Half-Cooked Egg',
        imageUrl: '/assets/aistudio/Half-Cook-Egg-768x768_f533221e.png',
      },
    ],
  },
  {
    id: 'rush-combo-office-boost',
    name: 'Pastry & Caramel Latte Rush Combo',
    occasion: 'Office Boost',
    tagline: 'Iced caramel latte and a flaky baked croissant for your commute.',
    cartCategory: 'Coffee & Matcha',
    visual: 'iced-latte',
    prepTimeLabel: '7–12 mins',
    regularPrice: 21.4,
    comboPrice: 18.9,
    items: [
      {
        id: 'iced-latte-caramel',
        label: 'Iced Latte Classic with Caramel',
        imageUrl: '/assets/aistudio/Drink-Latte-Classic-Caramel-Cold-768x768_6171bf29.png',
      },
      {
        id: 'pastry-baker-croissant',
        label: 'Pastry Baker Croissant',
        imageUrl: '/assets/aistudio/Pastry-Baker-Croissant-768x768_044256ce.png',
      },
    ],
  },
  {
    id: 'rush-combo-matcha-break',
    name: 'Matcha Sweet Break Combo',
    occasion: 'Sweet Break',
    tagline: 'Creamy iced matcha balanced with a rich chocolate pastry roll.',
    cartCategory: 'Coffee & Matcha',
    visual: 'matcha-latte',
    prepTimeLabel: '7–12 mins',
    regularPrice: 20.8,
    comboPrice: 18.5,
    items: [
      {
        id: 'matcha-cold',
        label: 'Iced Matcha',
        imageUrl: '/assets/aistudio/Matcha-Cold-768x768_b4bacb3f.png',
      },
      {
        id: 'pastry-chocolate-roll',
        label: 'Pastry Chocolate Roll',
        imageUrl: '/assets/aistudio/Pastry-Chocolate-Roll-768x768_9dd3dd16.png',
      },
    ],
  },
  {
    id: 'rush-combo-office-share',
    name: 'Office Americano Share Combo',
    occasion: 'Group Run · 4–5 Pax',
    tagline: '1L chilled Americano bottle with two savoury grab-and-go pastries.',
    cartCategory: '1L Bottle',
    visual: 'americano',
    prepTimeLabel: '6–11 mins',
    regularPrice: 45.4,
    comboPrice: 39.9,
    items: [
      {
        id: 'bottle-1l-americano',
        label: 'Americano (1L Bottle)',
        imageUrl: '/assets/aistudio/AMERICANO-768x768_5c6b24a4.png',
      },
      {
        id: 'pastry-xl-sardine-puff',
        label: 'Pastry XL Sardine Puff',
        imageUrl: '/assets/aistudio/Pastry-XL-Sardine-Puff-768x768_0124a078.png',
      },
      {
        id: 'pastry-chicken-sausage-donut',
        label: 'Pastry Chicken Sausage Donut',
        imageUrl: '/assets/aistudio/Pastry-Chicken-Sausage-Donut-768x768_f28b7d5e.png',
      },
    ],
  },
];
