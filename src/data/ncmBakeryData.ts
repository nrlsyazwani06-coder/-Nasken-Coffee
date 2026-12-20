export type BakeryCategory =
  | 'Burnt Cheesecakes'
  | 'Chilled Cheesecakes'
  | 'Premium Cakes'
  | 'Mille Crepe Cakes'
  | 'Seasonal Cakes'
  | 'Cookies';

export const BAKERY_CATEGORIES: BakeryCategory[] = [
  'Burnt Cheesecakes',
  'Chilled Cheesecakes',
  'Premium Cakes',
  'Mille Crepe Cakes',
  'Seasonal Cakes',
  'Cookies',
];

export type BakeryVisualVariant =
  | 'burnt-original'
  | 'burnt-biscoff'
  | 'burnt-nutella'
  | 'chilled-biscoff'
  | 'chilled-blueberry'
  | 'chilled-chocolate'
  | 'almond-rocher'
  | 'batik-biscoff'
  | 'batik-indulgence'
  | 'nutty-nutella'
  | 'pandan-gula-melaka'
  | 'premium-biscoff'
  | 'crepe-biscoff'
  | 'crepe-dark-cookies'
  | 'crepe-nutella'
  | 'seasonal-sponge'
  | 'seasonal-crepe'
  | 'cookie-almond-london'
  | 'cookie-almond-rocher'
  | 'cookie-arab-makmur';

export interface BakeryProduct {
  id: string;
  name: string;
  category: BakeryCategory;
  slicePrice?: number;
  wholePrice?: number;
  tubPrice?: number;
  tubInfo?: string;
  description?: string;
  ingredients?: string;
  texture?: string;
  density?: string;
  weightSize?: string;
  base?: string;
  taste?: string;
  allergyNote?: string;
  visualVariant: BakeryVisualVariant;
}

export interface BakeryContact {
  name: string;
  role: string;
  phone: string;
  telHref: string;
}

export const NCM_BAKERY_CONTACTS: BakeryContact[] = [
  {
    name: 'Puan Azzariah',
    role: 'Manager NCM',
    phone: '010-000 0001',
    telHref: 'tel:0100000001',
  },
  {
    name: 'Cik Hadibah',
    role: 'PIC Cake NCM',
    phone: '010-000 0002',
    telHref: 'tel:0100000002',
  },
];

export const NCM_BAKERY_PRODUCTS: BakeryProduct[] = [
  // Burnt Cheesecakes
  {
    id: 'burnt-cheese-cake',
    name: 'Burnt Cheese Cake',
    category: 'Burnt Cheesecakes',
    slicePrice: 12,
    wholePrice: 120,
    description:
      'The ultimate cheesecake that is extra creamy on the inside and caramelized on the outside for a bittersweet notes.',
    ingredients: 'Cheese, Egg, Cream, Milk, Vanilla, Sugar',
    texture: 'Cheesy',
    density: 'Firm',
    weightSize: '+-3kg/ size 9"',
    base: 'Non-biscuit',
    taste: 'Creamy interior and bittersweet exterior',
    visualVariant: 'burnt-original',
  },
  {
    id: 'biscoff-burnt-cheese-cake',
    name: 'Biscoff Burnt Cheese Cake',
    category: 'Burnt Cheesecakes',
    slicePrice: 14,
    wholePrice: 140,
    description:
      'The premium cheesecake that is extra creamy on the inside and caramelized on the outside for a bittersweet notes, plus with the combination taste of Lotus Biscoff.',
    ingredients: 'Cheese, Egg, Cream, Milk, Vanilla, Sugar, Lotus Biscoff',
    texture: 'Cheesy',
    density: 'Firm',
    weightSize: '+-3kg/ size 9"',
    base: 'Non-biscuit',
    taste: 'Creamy interior and bittersweet exterior with flavour of caramelised Lotus Biscoff.',
    visualVariant: 'burnt-biscoff',
  },
  {
    id: 'nutella-burnt-cheese-cake',
    name: 'Nutella Burnt Cheese Cake',
    category: 'Burnt Cheesecakes',
    slicePrice: 14,
    wholePrice: 140,
    description:
      "The premium cheesecake that's creamier on the inside and caramelized on the outside for a bittersweet note plus with Chocolate Hazelnut spread flavour.",
    ingredients: 'Cheese, Egg, Cream, Milk, Vanilla, Sugar, Nutella',
    texture: 'Cheesy',
    density: 'Firm',
    weightSize: '+-3kg/ size 9"',
    base: 'Non-biscuit',
    taste: 'Creamy interior and bittersweet exterior with chocolate hazelnut flavour.',
    visualVariant: 'burnt-nutella',
  },

  // Chilled Cheesecakes
  {
    id: 'chilled-biscoff-cheesecake',
    name: 'Chilled Biscoff Cheesecake',
    category: 'Chilled Cheesecakes',
    slicePrice: 14,
    wholePrice: 140,
    description:
      'Scrumptious and creamy cheesecake with premium creamy cheese and caramelized flavour of Lotus Biscoff spread and crunchy crumbs.',
    ingredients:
      'Cream cheese, Eggs, Cream, Milk, Sugar, Whipping Cream, Gelatine, Lotus Biscoff spread, Lotus Biscoff Crumbles.',
    texture: 'Cheesy',
    density: 'Firm',
    weightSize: '+-2kg/ 8 inch',
    base: 'Lotus Biscoff Crumbles',
    taste: 'Cheesy and creamy with a unique Lotus Biscoff taste.',
    visualVariant: 'chilled-biscoff',
  },
  {
    id: 'chilled-blueberry-cheesecake',
    name: 'Chilled Blueberry Cheesecake',
    category: 'Chilled Cheesecakes',
    slicePrice: 13,
    wholePrice: 130,
    description:
      'Chilled New Zealand cream cheese infused with alluring blueberry flavour.',
    ingredients:
      'Cream cheese, Eggs, Cream, Milk, Sugar, Whipping Cream, Gelatine, and blueberry filling.',
    texture: 'Cheesy',
    density: 'Firm',
    weightSize: '+-2kg/ 8 inch',
    base: 'Digestive Original Biscuit Crumbles',
    taste: 'Cheesy and creamy with unique blueberry taste.',
    visualVariant: 'chilled-blueberry',
  },
  {
    id: 'chilled-chocolate-cheesecake',
    name: 'Chilled Chocolate Cheesecake',
    category: 'Chilled Cheesecakes',
    slicePrice: 13,
    wholePrice: 130,
    description:
      'Chilled New Zealand cream cheese infused with alluring premium chocolate flavour.',
    ingredients:
      'Cream cheese, Eggs, Cream, Milk, Sugar, Whipping Cream, Gelatine, Dark Chocolate filling.',
    texture: 'Cheesy',
    density: 'Firm',
    weightSize: '+-2kg/ 8 inch',
    base: 'Digestive original biscuits',
    taste: 'Cheesy and creamy with unique dark chocolate taste.',
    visualVariant: 'chilled-chocolate',
  },

  // Premium Cakes
  {
    id: 'almond-rocher-cake',
    name: 'Almond Rocher Cake',
    category: 'Premium Cakes',
    slicePrice: 13,
    wholePrice: 130,
    description:
      'Delicious premium chocolate sponge cake filled with dark chocolate cream and melted dark chocolate ganache.',
    allergyNote:
      'The ingredient list mentions blueberry filling, while the description mentions dark chocolate ganache. Please confirm the ingredient list with NCM Bakery.',
    ingredients:
      'Cream cheese, Eggs, Cream, Milk, Sugar, Whipping Cream, Gelatine, and blueberry filling.',
    texture: 'Moist',
    density: 'Firm',
    weightSize: '+-2.3kg/ 10 inch',
    base: 'Non-biscuits',
    taste: 'Decadent and chocolatey.',
    visualVariant: 'almond-rocher',
  },
  {
    id: 'batik-biscoff-indulgence-cake',
    name: 'Batik Biscoff Indulgence Cake',
    category: 'Premium Cakes',
    slicePrice: 14,
    wholePrice: 140,
    description:
      'Delicious Marie biscuits filled with melting dark chocolate malt, layer with creamy cheese mix the taste of creamy Lotus Biscoff.',
    ingredients:
      'Marie biscuits, cocoa powder, full cream milk, condensed milk, Cream cheese, Butter.',
    texture: 'Decadent',
    density: 'Rich Chocolatey',
    weightSize: '+-2.5kg/ 10 inch',
    base: 'Marie Biscuits',
    taste: 'Sweet creamy with Lotus Biscoff taste.',
    visualVariant: 'batik-biscoff',
  },
  {
    id: 'batik-indulgence-cake',
    name: 'Batik Indulgence Cake',
    category: 'Premium Cakes',
    slicePrice: 13,
    wholePrice: 130,
    description:
      'Delicious Marie biscuits filled with melting dark chocolate malt, layer with creamy cheese mix the taste of sweet premium chocolate.',
    allergyNote:
      'The ingredient list mentions dark cookies, while the description specifies Marie biscuits and chocolate malt. Please confirm the ingredient list with NCM Bakery.',
    ingredients:
      'Cream cheese, Eggs, Butter, Milk, Sugar, Vanilla Extract, chocolate, whipping cream, dark cookie crumbs, dark cookies',
    texture: 'Chocolatey',
    density: 'Firm',
    weightSize: '+-2.5kg/ 10 inch',
    base: 'Marie Biscuits',
    taste: 'Sweet creamy with rich chocolatey taste.',
    visualVariant: 'batik-indulgence',
  },
  {
    id: 'nutty-nutella-cake',
    name: 'Nutty Nutella Cake',
    category: 'Premium Cakes',
    slicePrice: 13,
    wholePrice: 130,
    description:
      'Scrumptious and moist vanilla sponge cake with premium creamy cream and crunchy feel of dark cookies and chocolate flavour in the layer and on top of it.',
    allergyNote:
      'The description mentions vanilla sponge and dark cookies, while the ingredient list specifies cocoa sponge, hazelnut spread and almonds. Please confirm the ingredient list with NCM Bakery.',
    ingredients: 'Cocoa sponge, Chocolate hazelnut spread, Almond nibs.',
    texture: 'Fudgy',
    density: 'Firm',
    weightSize: '+-2.3kg/ 10inch',
    base: 'Non-Biscuits',
    taste: 'Moist and rich of chocolate hazelnut feels.',
    visualVariant: 'nutty-nutella',
  },
  {
    id: 'pandan-gula-melaka-cake',
    name: 'Pandan Gula Melaka Cake',
    category: 'Premium Cakes',
    slicePrice: 13,
    wholePrice: 130,
    description:
      'Pandan sponge cake filled with the fragrant of Gula Melaka and desiccated coconut shavings with the originality feels of palm sugar syrup.',
    ingredients: 'Pandan sponge cake, Palm sugar syrup, Angel flakes.',
    texture: 'Soft and chewy',
    density: 'Firm',
    weightSize: '+-2.3kg/ 10inch',
    base: 'Non-Biscuits',
    taste: 'Sweet unique local flavour of pandan and palm sugar with chewy coconut flakes.',
    visualVariant: 'pandan-gula-melaka',
  },
  {
    id: 'premium-biscoff-cake',
    name: 'Premium Biscoff Cake',
    category: 'Premium Cakes',
    slicePrice: 14,
    wholePrice: 140,
    description:
      'Scrumptious and moist vanilla sponge cake with premium creamy cream cheese and buttery and caramelised flavour of Lotus Biscoff.',
    ingredients:
      'Cream cheese, Eggs, Butter, Milk, Sugar, Vanilla Extract, chocolate, whipping cream, Lotus Biscoff crumbs, Lotus Biscoff Spread.',
    texture: 'Cheesy',
    density: 'Firm',
    weightSize: '+-2.3kg/ 10inch',
    base: 'Non-Biscuits',
    taste: 'Cheesy and creamy with the flavour of Lotus Biscoff.',
    visualVariant: 'premium-biscoff',
  },

  // Mille Crepe Cakes
  {
    id: 'biscoff-mille-crepe-cake',
    name: 'Biscoff Mille Crepe Cake',
    category: 'Mille Crepe Cakes',
    slicePrice: 15,
    wholePrice: 150,
    description:
      'A tasty and visually appealing stacked crepe filled with cream. Almost cloud-alike',
    ingredients:
      'Eggs, full cream, vanilla essence, flour, icing sugar, Lotus Biscoff spread, Lotus Biscoff biscuits.',
    texture: 'Soft and tender',
    density: 'Rich',
    weightSize: '+-2.5kg/ 10inch',
    base: 'Non-biscuits',
    taste: 'Incredibly light, with the taste of Biscoff Flavour.',
    visualVariant: 'crepe-biscoff',
  },
  {
    id: 'dark-cookies-mille-crepe-cake',
    name: 'Dark Cookies Mille Crepe Cake',
    category: 'Mille Crepe Cakes',
    slicePrice: 14,
    wholePrice: 140,
    description:
      'A tasty and visually appealing stacked crepe filled with cream. Almost cloud-alike',
    ingredients: 'Eggs, Full cream milk, Vanilla essence, Flour, Sugar, Dark cookie crumbs.',
    texture: 'Soft and tender',
    density: 'Rich',
    weightSize: '+-2.5kg/ 10inch',
    base: 'Non-biscuits',
    taste: 'Incredibly light, with the taste of dark cookies flavour.',
    visualVariant: 'crepe-dark-cookies',
  },
  {
    id: 'nutella-mille-crepe-cake',
    name: 'Nutella Mille Crepe Cake',
    category: 'Mille Crepe Cakes',
    slicePrice: 14,
    wholePrice: 140,
    description:
      'A tasty and visually appealing stacked crepe filled with cream with chocolate hazelnut flavour.',
    ingredients: 'Eggs, Full cream milk, Vanilla essence, Flour, Sugar, Hazelnut chocolate spread.',
    texture: 'Soft and tender',
    density: 'Rich',
    weightSize: '+-2.5kg/ 10inch',
    base: 'Non-biscuits',
    taste: 'Incredibly light, with the taste of chocolate hazelnut flavour.',
    visualVariant: 'crepe-nutella',
  },

  // Seasonal Cakes
  {
    id: 'merdeka-sponge-cake',
    name: 'Merdeka Heritage Sponge Cake',
    category: 'Seasonal Cakes',
    slicePrice: 13,
    wholePrice: 130,
    description:
      'Delicious reddish-brown chocolate sponge cake filled with Malaysia flag cream on top of it.',
    ingredients: 'Chocolate sponge, fresh whipping cream, cocoa powder, cream frosting.',
    texture: 'Soft and moist',
    density: 'Light',
    weightSize: '+-2.3kg/ 10inch',
    base: 'Non-biscuits',
    taste: 'Rich cocoa sponge layered with smooth vanilla cream.',
    visualVariant: 'seasonal-sponge',
  },
  {
    id: 'merdeka-mille-crepe-cake',
    name: 'Merdeka Mille Crepe Cake',
    category: 'Seasonal Cakes',
    slicePrice: 14,
    wholePrice: 140,
    description:
      'A tasty and visually appealing stacked crepe filled with cream with the decoration of the Malaysia flag on top.',
    ingredients: 'Eggs, full cream milk, vanilla essence, flour, sugar, whipped cream.',
    texture: 'Soft and tender',
    density: 'Rich',
    weightSize: '+-2.5kg/ 10inch',
    base: 'Non-biscuits',
    taste: 'Light layered crepe with sweet fresh cream.',
    visualVariant: 'seasonal-crepe',
  },

  // Cookies
  {
    id: 'almond-london-cookies',
    name: 'Almond London Cookies',
    category: 'Cookies',
    tubPrice: 30,
    tubInfo: '34 pieces per tub.',
    visualVariant: 'cookie-almond-london',
  },
  {
    id: 'almond-rocher-cookies',
    name: 'Almond Rocher Cookies',
    category: 'Cookies',
    tubPrice: 30,
    tubInfo: '30 pieces per tub.',
    visualVariant: 'cookie-almond-rocher',
  },
  {
    id: 'arab-makmur-cookies',
    name: 'Arab Makmur Cookies',
    category: 'Cookies',
    tubPrice: 25,
    tubInfo: '45 pieces per tub.',
    visualVariant: 'cookie-arab-makmur',
  },
];
