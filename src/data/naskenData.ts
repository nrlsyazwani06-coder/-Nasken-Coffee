import { BakeryVisualVariant, NCM_BAKERY_PRODUCTS } from './ncmBakeryData';

export type MenuCategory =
  | 'Coffee & Matcha'
  | 'Cake'
  | 'Pastry'
  | 'Food'
  | '1L Bottle';

export type VisualTheme =
  | 'matcha-latte'
  | 'santai-platter'
  | 'iced-latte'
  | 'light-bites'
  | 'drumwings'
  | 'manis-crepe'
  | 'bakery-croissant'
  | 'rice-dish'
  | 'americano'
  | 'chocolate';

export interface MenuItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: MenuCategory;
  price: number;
  visual: VisualTheme;
  imageUrl?: string;
  bakeryVisual?: BakeryVisualVariant;
  featuredInGallery?: boolean;
  isRushExpress?: boolean;
  halalCertified: boolean;
}

export type NewsCategory = 'Cawangan' | 'Info' | 'Uncategorized';

export interface NewsArticle {
  id: string;
  date: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  fullContent: string[];
  visualTheme: 'halal' | 'krw' | 'airport' | 'setiu' | 'tilawah' | 'jeli';
  operatingHours?: string;
  branchDate?: string;
  islamicDate?: string;
  locationLabel?: string;
}

export interface Outlet {
  id: string;
  branchNumber?: number;
  name: string;
  state: 'Kelantan' | 'Terengganu' | 'Pahang';
  district: string;
  address: string;
  hours: string;
  hasNaskenRush: boolean;
  hasNcmBakery: boolean;
  isHalalCertified: boolean;
  highlight?: string;
  phone: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'santai-di-nasken',
    name: 'Santai Di Nasken Combo',
    tagline: 'Iced Latte Caramel · Fries · Cheesy Drumwings',
    description:
      'Pair your favorite conversation with our sweet Iced Latte Classic with Caramel, crisp golden fries, and mouthwatering Cheesy Drumwings. Good food, great coffee, and the best vibes await.',
    category: 'Food',
    price: 24.9,
    visual: 'santai-platter',
    featuredInGallery: true,
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'light-bites-combo',
    name: 'Light Bites & Iced Lemon Tea Set',
    tagline: 'Nuggets · Cheesy Meatball · Iced Lemon Tea',
    description:
      'Treat yourself to crispy chicken nuggets and loaded cheesy meatballs, perfectly balanced with an iced, tangy glass of Iced Lemon Tea. The ultimate afternoon pick-me-up.',
    category: 'Food',
    price: 19.9,
    visual: 'light-bites',
    featuredInGallery: true,
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'drumwings-duo',
    name: 'Spicy Korean & Cheesy Drumwings',
    tagline: 'Pedas Atau Berkeju?',
    description:
      'Are you Team Fiery Glaze with our Spicy Korean Drumwings, or Team Melted Goodness with our Cheesy Drumwings? Crispy golden drumwings coated to order in our kitchen.',
    category: 'Food',
    price: 16.5,
    visual: 'drumwings',
    featuredInGallery: true,
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'iced-latte-caramel',
    name: 'Iced Latte Classic with Caramel',
    tagline: 'Velvety Espresso & Golden Caramel',
    description:
      'Double shot Arabica espresso poured over chilled milk and ribboned with slow-cooked caramel drizzle.',
    category: 'Coffee & Matcha',
    price: 12.5,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/Drink-Latte-Classic-Caramel-Cold-768x768_6171bf29.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'matcha-cold',
    name: 'Iced Matcha',
    tagline: 'Pure Ceremonial Matcha & Chilled Milk',
    description:
      'Smooth Japanese green tea whisked fresh and poured over crystal ice and creamy milk for a crisp, earthy finish.',
    category: 'Coffee & Matcha',
    price: 12.9,
    visual: 'matcha-latte',
    imageUrl: '/assets/aistudio/Matcha-Cold-768x768_b4bacb3f.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'matcha-strawberry-cold',
    name: 'Iced Matcha Strawberry',
    tagline: 'Layered Strawberry Compote & Matcha',
    description:
      'Sweet crushed strawberry puree layered with chilled fresh milk and earthy premium matcha over ice.',
    category: 'Coffee & Matcha',
    price: 14.5,
    visual: 'matcha-latte',
    imageUrl: '/assets/aistudio/MATCHA-STRAWBERRY-COLD-768x768_7ff0a2e9.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'matcha-strawberry-frappe',
    name: 'Matcha Strawberry Frappe',
    tagline: 'Blended Berry & Green Tea Indulgence',
    description:
      'Ice-blended strawberry base crowned with velvety matcha swirl, whipped cream, and glossy strawberry drizzle.',
    category: 'Coffee & Matcha',
    price: 15.9,
    visual: 'matcha-latte',
    imageUrl: '/assets/aistudio/MATCHA-STRAWBERRY-FRAPPE-768x768_dc99ff29.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'matcha-frappe-whipped-cream',
    name: 'Matcha Frappe Whipped Cream',
    tagline: 'Creamy Ice-Blended Green Tea',
    description:
      'Rich matcha blended silky smooth with ice and fresh milk, finished with a generous swirl of whipped cream.',
    category: 'Coffee & Matcha',
    price: 15.5,
    visual: 'matcha-latte',
    imageUrl: '/assets/aistudio/MATCHA-FRAPPE-WHIPPED-CREAM-768x768_1b55bb34.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'espresso-soda',
    name: 'Espresso Soda',
    tagline: 'Sparkling Citrus-Note Espresso Refreshment',
    description:
      'Bold house-roast espresso layered gently over sparkling soda water and ice for a crisp, effervescent lift.',
    category: 'Coffee & Matcha',
    price: 11.9,
    visual: 'americano',
    imageUrl: '/assets/aistudio/ESPRESSO-SODA-768x825__1__d35e2d15.jpeg',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'latte-classic-rose-cold',
    name: 'Iced Latte Classic Rose',
    tagline: 'Fragrant Rose Syrup & Silky Espresso',
    description:
      'Chilled milk kissed with delicate Bandung rose syrup and topped with smooth Nasken Coffee espresso over ice.',
    category: 'Coffee & Matcha',
    price: 13.5,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/Latte-Classic-Rose-Cold-768x768_0e1108ee.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'latte-caramel-macchiato-cold',
    name: 'Iced Latte Caramel Macchiato',
    tagline: 'Layered Espresso & Salted Caramel Drizzle',
    description:
      'Chilled milk marbled with dark caramel sauce and bold double-shot espresso for a balanced sweet finish.',
    category: 'Coffee & Matcha',
    price: 13.9,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/Latte-Caramel-Machiato-Cold-768x768_5bbc5f15.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'latte-caramel-macchiato-frappe',
    name: 'Latte Caramel Macchiato Frappe',
    tagline: 'Ice-Blended Espresso & Golden Caramel',
    description:
      'Creamy ice-blended caramel espresso swirled in caramel sauce and crowned with airy whipped cream.',
    category: 'Coffee & Matcha',
    price: 15.5,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/Latte-Caramel-Machiato-Frappe-768x768_5f3ddba8.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'latte-buttercream',
    name: 'Latte Buttercream',
    tagline: 'Velvety Whipped Buttercream Crown',
    description:
      'Smooth iced latte topped with a thick, lightly salted caramel buttercream foam for an extra creamy sip.',
    category: 'Coffee & Matcha',
    price: 14.9,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/LATTE-BUTTERCREAM-we-768x768_17f906e0.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'spanish-latte-buttercream',
    name: 'Spanish Latte Buttercream',
    tagline: 'Sweetened Condensed Milk & Buttercream',
    description:
      'Rich Spanish-style condensed milk latte over ice, finished with a cloud of signature Nasken buttercream.',
    category: 'Coffee & Matcha',
    price: 15.5,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/SPANISH-LATTE-BUTTERCREAM-768x768_d773b49c.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'mocha-frappe',
    name: 'Mocha Frappe',
    tagline: 'Belgian Cocoa & Espresso Blend',
    description:
      'Deep chocolate and freshly pulled espresso blended with ice and milk, finished with a swirl of whipped cream.',
    category: 'Coffee & Matcha',
    price: 14.9,
    visual: 'chocolate',
    imageUrl: '/assets/aistudio/Mocha-768x768_8bf049a7.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'mocha-hot',
    name: 'Mocha Hot',
    tagline: 'Steamed Milk, Cocoa & Latte Art',
    description:
      'Warm velvety micro-foam poured over rich dark cocoa and double-shot espresso in our signature red cup.',
    category: 'Coffee & Matcha',
    price: 12.5,
    visual: 'chocolate',
    imageUrl: '/assets/aistudio/Mocha-Hot-768x768_6b143bdb.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'classic-hot-latte',
    name: 'Classic Hot Latte',
    tagline: 'Silky Micro-Foam & East Coast Espresso',
    description:
      'Balanced house-blend espresso steamed with velvety fresh milk and hand-poured rosette art.',
    category: 'Coffee & Matcha',
    price: 11.5,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/Untitled-design-768x768_b4d3c26c.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'biscoff-frappe',
    name: 'Biscoff Frappe',
    tagline: 'Caramelised Lotus Biscoff & Cream',
    description:
      'Ice-blended Lotus Biscoff drink topped with whipped cream, spiced cookie crumbs, and a crisp Biscoff biscuit.',
    category: 'Coffee & Matcha',
    price: 15.9,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/Biscoff-Frappe-768x768_c7e9d9d4.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'mango-frappe-whipped-cream',
    name: 'Mango Frappe Whipped Cream',
    tagline: 'Tropical Golden Mango Cooler',
    description:
      'Luscious tropical mango blended icy smooth and finished with a peak of fluffy whipped cream.',
    category: 'Coffee & Matcha',
    price: 14.9,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/MANGO-FRAPPE-WHIPPED-CREAM-768x768_02e77149.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'strawberry-frappe',
    name: 'Strawberry Frappe',
    tagline: 'Sweet Berry Ice Blend & Drizzle',
    description:
      'Refreshing ice-blended strawberry cooler topped with whipped cream and ruby berry drizzle.',
    category: 'Coffee & Matcha',
    price: 14.9,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/Strawberry-Frappe-768x768_590bbe23.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'nasi-butter-chicken',
    name: 'Nasi Buttermilk Crispy Chicken',
    tagline: 'Authentic Local Kitchen Favorite',
    description:
      'Freshly prepared in our kitchen — fragrant steamed rice served with golden crispy chicken, curry leaves, and creamy spiced buttermilk sauce.',
    category: 'Food',
    price: 16.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/BUTTERMILK-CHICKEN-CRISPY-WITH-RICE-768x768_6ebb8a91.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'nasi-daging-salai',
    name: 'Nasi Lemak Ayam Berempah',
    tagline: 'Malaysian Flavours, Café Comfort',
    description:
      'Rich coconut steamed rice accompanied by spiced fried chicken, house-simmered sambal, toasted peanuts, and cucumber.',
    category: 'Food',
    price: 15.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/NLCCC-768x768_ed5ff809.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'kaya-toast',
    name: 'Kaya Butter Toast',
    tagline: 'Golden Crisp Kopitiam Classic',
    description:
      'Warm toasted white bread layered generously with fragrant pandan kaya jam and chilled salted butter.',
    category: 'Food',
    price: 6.5,
    visual: 'light-bites',
    imageUrl: '/assets/aistudio/KAYA-TOAST-768x768_68739ee4.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'half-cook-egg',
    name: 'Half-Cooked Egg',
    tagline: 'Traditional Malaysian Breakfast Bowl',
    description:
      'Two silky soft-boiled eggs served warm in a porcelain cup — ideal alongside kaya toast and morning coffee.',
    category: 'Food',
    price: 4.9,
    visual: 'light-bites',
    imageUrl: '/assets/aistudio/Half-Cook-Egg-768x768_f533221e.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'toast-bread-biscoff',
    name: 'Toast Bread Biscoff',
    tagline: 'Caramelised Lotus Biscoff Spread',
    description:
      'Crisp golden toast generously filled with rich caramelised Lotus Biscoff cookie butter.',
    category: 'Food',
    price: 8.5,
    visual: 'light-bites',
    imageUrl: '/assets/aistudio/toast-bread-biscoff_f2bcce97.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'mushroom-soup-garlic-bread',
    name: 'Mushroom Soup with Garlic Bread',
    tagline: 'Creamy Forest Mushroom & Herb Baguette',
    description:
      'Velvety mushroom cream soup garnished with fresh parsley and served with three toasted garlic herb baguette slices.',
    category: 'Food',
    price: 12.9,
    visual: 'light-bites',
    imageUrl: '/assets/aistudio/MUSHROOM-SOUP-WITH-GARLIC-BREAD-768x768_5aa73be1.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'chicken-tenders',
    name: 'Crispy Chicken Tenders',
    tagline: 'Golden Batter & Creamy Ranch Dip',
    description:
      'Crunchy buttermilk-battered chicken tenderloins fried to order and paired with herb-infused creamy dipping sauce.',
    category: 'Food',
    price: 14.5,
    visual: 'light-bites',
    imageUrl: '/assets/aistudio/CHICKEN-TENDERS-768x768_f62aeae3.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'spicy-korean-drumwings',
    name: 'Spicy Korean Drumwings',
    tagline: 'Sweet-Spicy Gochujang Glaze & Sesame',
    description:
      'Crispy fried chicken drumwings tossed in sticky Korean chili glaze and finished with toasted white sesame seeds.',
    category: 'Food',
    price: 15.9,
    visual: 'drumwings',
    imageUrl: '/assets/aistudio/skd-768x768_8b3d11f4.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'lamb-chop-grill',
    name: 'Grilled Lamb Chop',
    tagline: 'Black Pepper Sauce, Fries & Broccoli',
    description:
      'Juicy flame-seared lamb shoulder chops served with golden shoestring fries, steamed garden greens, and smoky black pepper gravy.',
    category: 'Food',
    price: 29.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/LAMB-CHOP-GRILL--768x768_07368bf0.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'nasi-lemak-lamb-grill',
    name: 'Nasi Lemak Lamb Grill',
    tagline: 'Coconut Rice & Char-Grilled Lamb',
    description:
      'Fragrant coconut steamed rice paired with char-grilled marinated lamb chop, house sambal, peanuts, crispy anchovies, and boiled egg.',
    category: 'Food',
    price: 26.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/NLLG-768x768_66e7c024.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'nasi-chicken-grill-percik',
    name: 'Nasi Chicken Grill Percik',
    tagline: 'Char-Grilled Thigh, Percik & Sambal',
    description:
      'Smoky marinated grilled chicken thigh served over fluffy steamed rice with spiced percik gravy, fiery sambal, and sliced cucumber.',
    category: 'Food',
    price: 18.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/NCGP-768x768_7e3df4a0.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'daging-salai-masak-lemak',
    name: 'Daging Salai Masak Lemak Cili Api',
    tagline: 'Negeri Sembilan Smoked Beef Specialty',
    description:
      'Slow-smoked beef simmered in rich turmeric coconut chili gravy, served with steamed white rice, crispy salted fish, tomato, and cucumber.',
    category: 'Food',
    price: 19.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/DAGING-SALAI-MASAK-LEMAK-CILI-API-2-1-768x768_1222a53d.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'seafood-aglio-olio',
    name: 'Seafood Aglio Olio',
    tagline: 'Prawns, Squid, Clams & Chili Flakes',
    description:
      'Al dente spaghetti tossed with garlic olive oil, juicy tiger prawns, tender squid rings, mussels, and crushed chili flakes.',
    category: 'Food',
    price: 22.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/SEAFOOD-AO-768x768__1__ffec5ade.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'fettuccine-carbonara-crispy-chicken',
    name: 'Fettuccine Carbonara Crispy Chicken',
    tagline: 'Creamy Mushroom Sauce & Golden Chicken',
    description:
      'Silky fettuccine coated in rich creamy parmesan mushroom sauce and crowned with crunchy golden chicken strips.',
    category: 'Food',
    price: 20.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/FC-768x768_41fa5396.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'nasi-goreng-seafood',
    name: 'Nasi Goreng Seafood',
    tagline: 'Wok-Fried Rice, Prawns & Squid',
    description:
      'Aromatic wok-tossed fried rice served with plump sautéed prawns, tender squid rings, crispy shallots, and fresh cucumber.',
    category: 'Food',
    price: 18.5,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/Nasi-Goreng-Seafood-768x768_0f349ac0.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'chicken-fried-rice',
    name: 'Chicken Fried Rice',
    tagline: 'Savory Wok-Hei Kampung Fried Rice',
    description:
      'Classic seasoned fried rice stir-fried with tender chicken, red chilies, crispy fried shallots, and chilled cucumber slices.',
    category: 'Food',
    price: 14.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/CHICKEN-FRIED-RICE-768x768_46eb447f.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'seafood-fried-kuey-teow',
    name: 'Seafood Fried Kuey Teow',
    tagline: 'Char Kuey Teow with Prawns & Squid',
    description:
      'Smoky wok-charred flat rice noodles tossed with bean sprouts, plump prawns, squid rings, and pickled chili soy dip.',
    category: 'Food',
    price: 17.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/SEAFOOD-FRIED-KUEW-TEOW-768x768_ed5f2d36.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'chicken-fried-kuey-teow',
    name: 'Chicken Fried Kuey Teow',
    tagline: 'Wok-Charred Flat Noodles & Chili Soy',
    description:
      'Stir-fried rice noodles with seared chicken pieces, crisp bean sprouts, fresh coriander, lime wedge, and cili padi dip.',
    category: 'Food',
    price: 14.9,
    visual: 'rice-dish',
    imageUrl: '/assets/aistudio/CHICKEN-FRIED-KUEW-TEOW-768x768_fbdac07b.png',
    isRushExpress: false,
    halalCertified: true,
  },
  {
    id: 'pastry-chocolate-roll',
    name: 'Chocolate Roll',
    tagline: 'Flaky Puff Pastry & Dark Chocolate Core',
    description:
      'Crisp golden laminated pastry baked to flaky perfection around a rich, melty dark chocolate baton.',
    category: 'Pastry',
    price: 7.9,
    visual: 'chocolate',
    imageUrl: '/assets/aistudio/Pastry-Chocolate-Roll-768x768_9dd3dd16.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'pastry-donut-ring',
    name: 'Donut Ring',
    tagline: 'Soft Golden Glazed Ring Donut',
    description:
      'Light and pillowy golden yeast-raised donut ring with a delicate crisp edge for pairing with coffee or matcha.',
    category: 'Pastry',
    price: 4.5,
    visual: 'bakery-croissant',
    imageUrl: '/assets/aistudio/Pastry-Donut-Ring-768x768_557afc7c.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'pastry-xl-sardine-puff',
    name: 'XL Sardine Puff',
    tagline: 'Extra-Large Flaky Savoury Lattice Puff',
    description:
      'Generously portioned golden puff pastry filled with spiced savoury sardine sambal and baked until crisp.',
    category: 'Pastry',
    price: 8.5,
    visual: 'bakery-croissant',
    imageUrl: '/assets/aistudio/Pastry-XL-Sardine-Puff-768x768_0124a078.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'pastry-chicken-sausage-donut',
    name: 'Chicken Sausage Donut',
    tagline: 'Soft Bakery Bun & Savoury Chicken Sausage',
    description:
      'Fluffy golden bakery roll wrapped around a juicy chicken sausage — a hearty grab-and-go favourite.',
    category: 'Pastry',
    price: 6.9,
    visual: 'bakery-croissant',
    imageUrl: '/assets/aistudio/Pastry-Chicken-Sausage-Donut-768x768_f28b7d5e.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'pastry-baker-croissant',
    name: 'Baker Croissant',
    tagline: 'Freshly Laminated Cultured Butter Pastry',
    description:
      'Golden crescent croissant with airy honeycomb layers and rich butter aroma, baked fresh at NCM Bakery.',
    category: 'Pastry',
    price: 8.9,
    visual: 'bakery-croissant',
    imageUrl: '/assets/aistudio/Pastry-Baker-Croissant-768x768_044256ce.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'bottle-1l-spanish-latte',
    name: 'Spanish Latte (1L Bottle)',
    tagline: '1 Litre · 34 oz Shareable Bottle',
    description:
      'Freshly brewed Nasken Coffee espresso blended with creamy milk and rich condensed sweetness in a sealed 1 Litre bottle.',
    category: '1L Bottle',
    price: 38.0,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/SPANISH-LATTE-768x768_2a536887.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'bottle-1l-latte-salted-caramel',
    name: 'Latte Salted Caramel (1L Bottle)',
    tagline: '1 Litre · 34 oz Shareable Bottle',
    description:
      'Freshly roasted Nasken espresso layered with silky milk and savoury salted caramel sauce in a chilled 1 Litre bottle.',
    category: '1L Bottle',
    price: 39.0,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/LATTE-SALTED-CARAMEL-768x768_52b0077d.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'bottle-1l-latte',
    name: 'Classic Latte (1L Bottle)',
    tagline: '1 Litre · 34 oz Shareable Bottle',
    description:
      'Smooth double-shot Nasken signature roast paired with fresh milk — ready to pour over ice for gatherings or meetings.',
    category: '1L Bottle',
    price: 35.0,
    visual: 'iced-latte',
    imageUrl: '/assets/aistudio/LATTE-768x768_a8c60536.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'bottle-1l-americano',
    name: 'Americano (1L Bottle)',
    tagline: '1 Litre · 34 oz Shareable Bottle',
    description:
      'Crisp, full-bodied freshly brewed black coffee from premium roasted beans — ideal black or poured over ice.',
    category: '1L Bottle',
    price: 30.0,
    visual: 'americano',
    imageUrl: '/assets/aistudio/AMERICANO-768x768_5c6b24a4.png',
    isRushExpress: true,
    halalCertified: true,
  },
  {
    id: 'bottle-1l-mocha',
    name: 'Mocha (1L Bottle)',
    tagline: '1 Litre · 34 oz Shareable Bottle',
    description:
      'Rich chocolate-espresso Nasken Coffee bottled fresh in a generous 1 Litre format for sharing at home or the office.',
    category: '1L Bottle',
    price: 39.0,
    visual: 'chocolate',
    imageUrl: '/assets/aistudio/MOCHA-768x768_e1ab99f9.png',
    isRushExpress: true,
    halalCertified: true,
  },
  ...NCM_BAKERY_PRODUCTS.filter((product) => product.category !== 'Cookies').map(
    (product): MenuItem => {
      const price =
        product.slicePrice ?? product.tubPrice ?? product.wholePrice ?? 0;
      const priceBreakdown =
        product.slicePrice !== undefined && product.wholePrice !== undefined
          ? `${product.category} · Slice RM${product.slicePrice} / Whole RM${product.wholePrice}`
          : product.tubInfo
          ? `${product.category} · ${product.tubInfo}`
          : product.category;

      return {
        id: `ncm-${product.id}`,
        name: product.name,
        tagline: priceBreakdown,
        description:
          product.description ??
          product.taste ??
          product.tubInfo ??
          `${product.name} crafted fresh by NCM Bakery.`,
        category: 'Cake',
        price,
        visual:
          product.category === 'Mille Crepe Cakes'
            ? 'manis-crepe'
            : 'bakery-croissant',
        bakeryVisual: product.visualVariant,
        isRushExpress: false,
        halalCertified: true,
      };
    }
  ),
];

export const GALLERY_ITEMS: MenuItem[] = [
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    tagline: 'Gabungan Matcha Premium & Susu Segar',
    description:
      'Experience the ideal balance of rich, premium matcha layered over iced, fresh milk. Whether you need a mid-day reset or a smooth coffee alternative, our Matcha Latte is crafted to soothe your soul and elevate your day.',
    category: 'Coffee & Matcha',
    price: 12.9,
    visual: 'matcha-latte',
    featuredInGallery: true,
    isRushExpress: true,
    halalCertified: true,
  },
  MENU_ITEMS.find((item) => item.id === 'santai-di-nasken')!,
  {
    id: 'iced-latte',
    name: 'Signature Iced Latte',
    tagline: 'Mulakan Hari Bersama Nasken',
    description:
      'Fuel your day with the smooth, bold layers of our signature Iced Latte. Freshly brewed coffee and chilled milk to power you through every goal. Take a sip and conquer your day.',
    category: 'Coffee & Matcha',
    price: 11.5,
    visual: 'iced-latte',
    featuredInGallery: true,
    isRushExpress: true,
    halalCertified: true,
  },
  MENU_ITEMS.find((item) => item.id === 'light-bites-combo')!,
  MENU_ITEMS.find((item) => item.id === 'drumwings-duo')!,
  {
    id: 'manis-memikat',
    name: 'Rainbow Mille Crepe & Latte Buttercream',
    tagline: 'Manis Memikat — NCM Bakery Pairing',
    description:
      'Indulge your sweet tooth with our delicate, multi-layered Rainbow Mille Crepe, paired seamlessly with a rich, silky Latte Buttercream. Crafted fresh with NCM Bakery.',
    category: 'Cake',
    price: 21.5,
    visual: 'manis-crepe',
    featuredInGallery: true,
    isRushExpress: false,
    halalCertified: true,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'halal-airport-2025',
    date: '28 December 2025',
    category: 'Uncategorized',
    title: 'Penyerahan Sijil Halal Nasken Coffee Airport',
    excerpt:
      'NASKEN COFFEE AIRPORT | 28 DISEMBER 2025 BERSAMAAN 9 REJAB 1447H (AHAD) Nasken Coffee Airport menerima Pensijilan Halal melalui Majlis Perasmian bersama Jabatan Hal Ehwal Agama Islam Kelantan...',
    fullContent: [
      'NASKEN COFFEE AIRPORT | 28 DISEMBER 2025 BERSAMAAN 9 REJAB 1447H (AHAD) — Nasken Coffee Airport secara rasmi menerima Pensijilan Halal melalui Majlis Perasmian bersama Jabatan Hal Ehwal Agama Islam Negeri Kelantan (JAHEAIK).',
      'Pengiktirafan ini membuktikan komitmen berterusan Nasken Coffee dalam memastikan setiap bahan mentah, penyediaan minuman kopi, pastri NCM Bakery, dan sajian dapur memenuhi piawaian Halalan Toyyiban untuk keyakinan semua pelanggan.',
      'Majlis penyerahan berlangsung di cawangan Lapangan Terbang Sultan Ismail Petra (LTSIP KBR) yang turut dihadiri barisan pengurusan Nasken Coffee serta tetamu kehormat.',
    ],
    visualTheme: 'halal',
    locationLabel: 'Nasken Coffee Airport (LTSIP KBR)',
  },
  {
    id: 'krw-sponsor-2025',
    date: '22 July 2025',
    category: 'Info',
    title: 'Nasken Coffee Penaja Utama Kelantan Red Warriors (KRW) Musim Ini 2025/2026',
    excerpt:
      'Dengan penuh rasa bangga, Nasken tampil sebagai Penaja Utama Kelantan Red Warriors (KRW) bagi musim ini, satu langkah strategik yang mencerminkan komitmen kami dalam menyokong pembangunan sukan...',
    fullContent: [
      'Dengan penuh rasa bangga, Nasken Coffee tampil sebagai Penaja Utama Kelantan Red Warriors (KRW) bagi musim 2025/2026.',
      'Langkah strategik ini mencerminkan komitmen jenama tempatan dari Kelantan dalam menyokong pembangunan sukan bola sepak negeri serta menyatukan komuniti penyokong Pantai Timur.',
      'Nantikan pelbagai aktiviti hari perlawanan, promosi khas pemegang jersi KRW, serta tawaran minuman eksklusif di cawangan Nasken Coffee terpilih sepanjang musim ini.',
    ],
    visualTheme: 'krw',
    locationLabel: 'Kelantan',
  },
  {
    id: 'airport-launch-pm',
    date: '04 May 2024',
    category: 'Info',
    title: "Perasmian Cawangan Ke-36 Nasken Coffee Oleh Perdana Menteri Dato' Seri Anwar Ibrahim",
    excerpt:
      "2 MEI 2024 – Yang Amat Behormat Dato' Seri Anwar Ibrahim Perdana Menteri Malaysia ke-10 merasmikan cawangan baru Nasken Coffee ke-36 di Dewan Berlepas Lapangan Terbang Sultan Ismail Petra (LTSIP KBR)...",
    fullContent: [
      "2 MEI 2024 — Yang Amat Berhormat Dato' Seri Anwar Ibrahim, Perdana Menteri Malaysia ke-10, berkenan merasmikan cawangan ke-36 Nasken Coffee di Dewan Berlepas Lapangan Terbang Sultan Ismail Petra (LTSIP KBR), Pengkalan Chepa.",
      'Pembukaan cawangan di pintu masuk utama udara Kelantan ini membolehkan para pengembara menikmati kopi berkualiti tempatan serta pastri segar sebelum berlepas.',
      'Detik bersejarah ini menjadi pemangkin semangat kepada seluruh warga Nasken Coffee untuk terus mengangkat jenama tempatan ke peringkat nasional.',
    ],
    visualTheme: 'airport',
    locationLabel: 'LTSIP Kota Bharu, Kelantan',
  },
  {
    id: 'setiu-opening-2024',
    date: '04 March 2024',
    category: 'Cawangan',
    title: '[Nasken Coffee Setiu]',
    excerpt:
      'Coffee Lovers di Setiu, korang tau tak Nasken nak buka cawangan ke-35 di Setiu. Yang lagi menarik, kami nak merayakan pembukaan cawangan baru ni dengan melancarkan promosi khas untuk Warga Setiu pada hari...',
    fullContent: [
      'Coffee Lovers di Setiu, Nasken Coffee membuka cawangan ke-35 di Setiu, Terengganu bermula 20 Mac 2024 bersamaan 9 Ramadan 1445H.',
      'Bagi meraikan pembukaan cawangan baharu ini, promosi pembukaan khas ditawarkan untuk warga Setiu menikmati minuman kopi signatur, hidangan nasi, dan pastri bersama keluarga serta rakan-rakan.',
      'Waktu Operasi: 8.00 a.m – 11.00 p.m setiap hari.',
    ],
    visualTheme: 'setiu',
    operatingHours: '8.00 a.m - 11.00 p.m',
    branchDate: '20 Mac 2024',
    islamicDate: '9 Ramadan 1445H',
    locationLabel: 'Setiu, Terengganu (Cawangan Ke-35)',
  },
  {
    id: 'tilawah-kelantan-2024',
    date: '04 March 2024',
    category: 'Info',
    title: 'Nasken Coffee Menerima Jemputan Ke Majlis Tilawah Dan Menghafaz Al-Quran Peringkat Negeri Kelantan',
    excerpt:
      "PANJI KOTA BHARU KELANTAN – 3 MAC 2024, bersamaan 22 Sya'aban 1445H Kerjasama ini bertujuan memperkukuhkan kerjasama strategik di antara NASKEN COFFEE dan KERAJAAN NEGERI KELANTAN dalam...",
    fullContent: [
      "PANJI, KOTA BHARU, KELANTAN — 3 Mac 2024 bersamaan 22 Sya'aban 1445H. Nasken Coffee menerima jemputan rasmi ke Majlis Perasmian Tilawah dan Menghafaz Al-Quran Peringkat Negeri Kelantan.",
      'Penyertaan dan kerjasama ini bertujuan memperkukuhkan hubungan strategik antara Nasken Coffee dan Kerajaan Negeri Kelantan dalam menyemarakkan program kemasyarakatan dan kerohanian setempat.',
    ],
    visualTheme: 'tilawah',
    locationLabel: 'Panji, Kota Bharu, Kelantan',
  },
  {
    id: 'jeli-opening-2024',
    date: '01 February 2024',
    category: 'Cawangan',
    title: 'Nasken Coffee Jeli',
    excerpt:
      'Berita gembira untuk penduduk Jeli! Tanggal 4 Februari 2024 maka termerai pembukaan Nasken Coffee cawangan ke-34 di Jeli Kelantan. Oleh itu, sempena meraikan pembukaan hari pertama Nasken Coffee di...',
    fullContent: [
      'Berita gembira untuk penduduk Jeli! Pada tanggal 4 Februari 2024 bersamaan 23 Rejab 1445H, Nasken Coffee secara rasmi membuka cawangan ke-34 di Jeli, Kelantan.',
      'Ruang kafe yang mesra keluarga ini menyediakan pilihan kopi premium, Matcha Latte, hidangan panas tempatan, serta sudut santai untuk pelajar dan komuniti Jeli.',
      'Waktu Operasi: 8.00 a.m – 11.00 p.m setiap hari.',
    ],
    visualTheme: 'jeli',
    operatingHours: '8.00 a.m - 11.00 p.m',
    branchDate: '4 Feb 2024',
    islamicDate: '23 Rejab 1445H',
    locationLabel: 'Jeli, Kelantan (Cawangan Ke-34)',
  },
];

export const OUTLETS: Outlet[] = [
  {
    id: 'ltsip-airport',
    branchNumber: 36,
    name: 'Nasken Coffee Airport (LTSIP KBR)',
    state: 'Kelantan',
    district: 'Kota Bharu',
    address: 'Dewan Berlepas, Lapangan Terbang Sultan Ismail Petra, 16100 Pengkalan Chepa, Kelantan',
    hours: '6.30 a.m – 10.30 p.m',
    hasNaskenRush: true,
    hasNcmBakery: true,
    isHalalCertified: true,
    highlight: 'Officiated by PM Dato’ Seri Anwar Ibrahim · Halal Certified',
    phone: '+60 9-000 0036',
  },
  {
    id: 'setiu-terengganu',
    branchNumber: 35,
    name: 'Nasken Coffee Setiu',
    state: 'Terengganu',
    district: 'Setiu',
    address: 'Bandar Permaisuri, 22100 Setiu, Terengganu',
    hours: '8.00 a.m – 11.00 p.m',
    hasNaskenRush: true,
    hasNcmBakery: true,
    isHalalCertified: true,
    highlight: 'Opened 20 Mac 2024 · Full Dine-In & Coffee Bar',
    phone: '+60 9-000 0035',
  },
  {
    id: 'jeli-kelantan',
    branchNumber: 34,
    name: 'Nasken Coffee Jeli',
    state: 'Kelantan',
    district: 'Jeli',
    address: 'Pusat Bandar Jeli, 17600 Jeli, Kelantan',
    hours: '8.00 a.m – 11.00 p.m',
    hasNaskenRush: false,
    hasNcmBakery: true,
    isHalalCertified: true,
    highlight: 'Opened 4 Feb 2024 · Family & Student Hub',
    phone: '+60 9-000 0034',
  },
  {
    id: 'kota-bharu-flagship',
    branchNumber: 1,
    name: 'Nasken Coffee Kota Bharu Flagship',
    state: 'Kelantan',
    district: 'Kota Bharu',
    address: 'Jalan Kebun Sultan, 15300 Kota Bharu, Kelantan',
    hours: '8.00 a.m – 12.00 a.m',
    hasNaskenRush: true,
    hasNcmBakery: true,
    isHalalCertified: true,
    highlight: 'Original Kelantan Heritage Flagship · Full Kitchen',
    phone: '+60 9-000 0001',
  },
  {
    id: 'kubang-kerian',
    branchNumber: 12,
    name: 'Nasken Coffee Kubang Kerian',
    state: 'Kelantan',
    district: 'Kubang Kerian',
    address: 'Bandar Baru Kubang Kerian, 16150 Kota Bharu, Kelantan',
    hours: '8.00 a.m – 11.30 p.m',
    hasNaskenRush: true,
    hasNcmBakery: true,
    isHalalCertified: true,
    highlight: 'Nasken Rush Express Pickup Lane',
    phone: '+60 9-000 0012',
  },
  {
    id: 'kuala-terengganu',
    branchNumber: 28,
    name: 'Nasken Coffee Kuala Terengganu',
    state: 'Terengganu',
    district: 'Kuala Terengganu',
    address: 'Jalan Sultan Mohamad, 21100 Kuala Terengganu, Terengganu',
    hours: '8.00 a.m – 11.00 p.m',
    hasNaskenRush: true,
    hasNcmBakery: true,
    isHalalCertified: true,
    highlight: 'Spacious Family Dining & NCM Bakery Counter',
    phone: '+60 9-000 0028',
  },
  {
    id: 'kuantan-pahang',
    branchNumber: 31,
    name: 'Nasken Coffee Kuantan',
    state: 'Pahang',
    district: 'Kuantan',
    address: 'Indera Mahkota 3, 25200 Kuantan, Pahang',
    hours: '8.00 a.m – 11.00 p.m',
    hasNaskenRush: true,
    hasNcmBakery: false,
    isHalalCertified: true,
    highlight: 'East Coast Hub · Drive-Up Nasken Rush Counter',
    phone: '+60 9-000 0031',
  },
];
