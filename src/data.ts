import { MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // --- STARTERS ---
  {
    id: 'starter-1',
    name: 'Peking Duck Spring Rolls',
    englishTranslation: '北京烤鸭春卷',
    description: 'Crispy pastry rolls filled with shredded roast duck, glass noodles, and Chinese five-spice. Served with a tangy hoisin dipping sauce (3 pcs).',
    price: 13.90,
    category: 'Starters',
    isPopular: true,
  },
  {
    id: 'starter-2',
    name: 'Pan-Fried Pork & Chive Dumplings',
    englishTranslation: '韭菜猪肉煎饺',
    description: 'House-made dumplings with juicy pork mince and fresh garlic chives, perfectly pan-seared for a golden, crispy skin. Served with aromatic black vinegar chili oil (6 pcs).',
    price: 14.80,
    category: 'Starters',
    isPopular: true,
  },
  {
    id: 'starter-3',
    name: 'Crispy Vegetarian Dim Sum',
    englishTranslation: '酥炸素炸点心',
    description: 'Delicate parcel dumplings brimming with water chestnuts, wood ear mushrooms, carrots, and sweet cabbage (4 pcs).',
    price: 11.50,
    category: 'Starters',
    isVegetarian: true,
  },
  {
    id: 'starter-4',
    name: 'Gouger Street Garlic Prawn Skewers',
    englishTranslation: '蒜蓉生煎虾串',
    description: 'Lightly seared prawns marinated in pounded garlic, Shaoxing rice wine, and white pepper, grilled over flame (3 skewers).',
    price: 16.50,
    category: 'Starters',
    isChefSpecial: false,
  },

  // --- CHEF'S SPECIALS ---
  {
    id: 'special-1',
    name: 'Signature Crispy Roasted Duck',
    englishTranslation: '明炉挂炉脆皮鸭',
    description: 'Double-marinated, slow-hung, and roasted to crispy-skinned perfection. Sliced and served bone-in with traditional spiced sweet plum glaze.',
    price: 38.00,
    category: "Chef's Specials",
    isChefSpecial: true,
    isPopular: true,
  },
  {
    id: 'special-2',
    name: 'Sizzling Mongolian Lamb Hot Plate',
    englishTranslation: '铁板蒙古羊肉',
    description: 'Tender lamb rump cooked with high-heat wok tossing in a rich, sweet and savory dark soy, sesame, bean paste, served on a blazing hot iron plate with scallions.',
    price: 29.50,
    category: "Chef's Specials",
    isChefSpecial: true,
    spicyLevel: 1,
  },
  {
    id: 'special-3',
    name: 'Spicy XO Beef Ribs with Broccolini',
    englishTranslation: 'XO酱牛肋骨',
    description: '24-hour slow braised premium beef short rib, wok finished in our signature dried-shrimp Adelaide XO sauce, served over charred tender-stem broccolini.',
    price: 34.00,
    category: "Chef's Specials",
    isChefSpecial: true,
    spicyLevel: 2,
    isPopular: true,
  },
  {
    id: 'special-4',
    name: 'Claypot Mapo Tofu with Minced Pork',
    englishTranslation: '砂锅麻婆豆腐',
    description: 'Silken tofu cubes simmered in a red hot bean paste broth with premium Sichuan peppercorn oil, garlic, and seasoned pork mince. Serves 2.',
    price: 23.50,
    category: "Chef's Specials",
    spicyLevel: 3,
    isVegetarian: false,
  },

  // --- SEAFOOD ---
  {
    id: 'seafood-1',
    name: 'Adelaide Hills Salt & Pepper Squid',
    englishTranslation: '椒盐五香鲜鱿袋',
    description: 'Our most famous dish on Gouger Street! Flash-fried local southern calamari tossed with fresh red chili, dynamic salt-pepper-crust, and garlic flakes.',
    price: 28.50,
    category: 'Seafood',
    isPopular: true,
    spicyLevel: 1,
  },
  {
    id: 'seafood-2',
    name: 'Wok-Tossed Pippies in Golden XO Sauce',
    englishTranslation: 'XO酱炒大蚬',
    description: 'Local South Australian sand pippies tossed at intense heat with garlic, spring onions, ginger, and caramelized house-crafted savory seafood XO sauce.',
    price: 36.50,
    category: 'Seafood',
    isChefSpecial: true,
    spicyLevel: 2,
  },
  {
    id: 'seafood-3',
    name: 'Ginger & Scallion Barramundi Fillets',
    englishTranslation: '姜葱清蒸盲鰽球',
    description: 'Steamed delicate local Barramundi fillets with julienne fresh ginger, scallion ribbons, premium sweet soy syrup, and hot sesame oil splash.',
    price: 32.00,
    category: 'Seafood',
    isGlutenFree: true,
  },

  // --- WOK & NOODLES ---
  {
    id: 'wok-1',
    name: 'East Taste Seafood Hor Fun',
    englishTranslation: '招牌海鲜炒河粉',
    description: 'Silky flat rice noodles wok-cooked with that elusive wok-hei smokiness, tossed with squid, prawns, fish cake slices, and crisp Chinese greens in light savory gravy.',
    price: 24.50,
    category: 'Wok & Noodles',
    isPopular: true,
  },
  {
    id: 'wok-2',
    name: 'Late-Night Wok Tossed Char Kway Teow',
    englishTranslation: '深夜秘制炒粿条',
    description: 'Smoky, classic flat rice noodles with savory lup cheong sausage, egg, beansprouts, chives, and plump prawns in deep dark sweet soy sauce.',
    price: 23.00,
    category: 'Wok & Noodles',
    spicyLevel: 1,
  },
  {
    id: 'wok-3',
    name: 'Roast Duck Fried Rice with Garlic Chives',
    englishTranslation: '烤鸭炒饭',
    description: 'Fragrant jasmine rice tossed with finely diced crispy roast duck, egg, scallions, asparagus tips, and caramelized premium dark soy broth.',
    price: 21.00,
    category: 'Wok & Noodles',
  },
  {
    id: 'wok-4',
    name: 'Wok-Fried Garlic String Beans',
    englishTranslation: '干煸四季豆',
    description: 'Blistered green beans wok-tossed with chopped green onions, premium garlic paste, preserved Sichuan mustard greens, and light soy sauce.',
    price: 19.50,
    category: 'Wok & Noodles',
    isVegetarian: true,
    isPopular: true,
  },

  // --- DESSERTS ---
  {
    id: 'dessert-1',
    name: 'Golden Mango Sago Pomelo Pudding',
    englishTranslation: '杨枝甘露',
    description: 'Chilled cream dessert with sweet Bowen mango purée, coconut milk, chewable tapioca sago pearls, and sharp fresh pomelo citrus bits.',
    price: 11.50,
    category: 'Desserts',
    isGlutenFree: true,
    isPopular: true,
  },
  {
    id: 'dessert-2',
    name: 'Red Lantern Deep-Fried Ice Cream',
    englishTranslation: '红灯笼炸冰淇淋',
    description: 'Rich, high-quality vanilla bean ice cream ball clad in dynamic honeycomb crunchy batter, deep fried instantly and drizzled with warm amber honey sauce.',
    price: 12.90,
    category: 'Desserts',
  },

  // --- DRINKS ---
  {
    id: 'drink-1',
    name: 'Tsingtao Premium Lager',
    description: 'Classic crisp Chinese beer, clean malt finish. Perfect partner for high-heat wok dishes and spicy chili stir-fries.',
    price: 8.50,
    category: 'Drinks',
  },
  {
    id: 'drink-2',
    name: 'Adelaide Hills Shiraz',
    description: 'Rich, bold, and locally sourced red wine with plum aromas and dark chocolate notes that perfectly cuts through roasted meats.',
    price: 11.00,
    category: 'Drinks',
  },
  {
    id: 'drink-3',
    name: 'Aromatic Jasmine Bud Tea (Pot)',
    description: 'Premium whole dried jasmine flower buds steeped in piping hot local filtered mountain water. Floral, soothing, and endless refills.',
    price: 4.50,
    category: 'Drinks',
    isVegetarian: true,
    isGlutenFree: true,
  },
  {
    id: 'drink-4',
    name: 'Iced Signature Hong Kong Milk Tea',
    description: 'Rich, high-tannin Ceylon black tea pulled on sweet condensed milk over crushed ice.',
    price: 6.50,
    category: 'Drinks',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Sarah Jenkins',
    rating: 5,
    comment: 'The salt & pepper squid on Gouger Street is legendary, and East Taste absolutely rules it. Sizzling hot, perfectly spiced, and the late-night energy is unmatched! We got a late slot after a show and it was packed and buzzing.',
    date: '2 weeks ago',
    popularDishHover: 'Adelaide Hills Salt & Pepper Squid',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120'
  },
  {
    id: 'rev-2',
    author: 'Kevin Wong',
    rating: 5,
    comment: 'Authentic wok-hei flavor! The Peking Duck rolls are incredibly crispy, and the Claypot Mapo Tofu has the genuine tongue-numbing Sichuan heat. Fast service, no-nonsense authentic Chinese dining. This is my go-to post-dinner hang.',
    date: '1 month ago',
    popularDishHover: 'Claypot Mapo Tofu with Minced Pork',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120'
  },
  {
    id: 'rev-3',
    author: 'Emily Thorne',
    rating: 4,
    comment: 'Outstanding food in Gouger Street. Highly recommend the Signature Roast Duck—the skin is beautifully crisp and glistening, and the sauce is stellar. It gets really busy around 8 PM on weekends, so booking ahead is a smart choice!',
    date: '3 weeks ago',
    popularDishHover: 'Signature Crispy Roasted Duck',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120&h=120'
  },
  {
    id: 'rev-4',
    author: 'Marcus Vance',
    rating: 5,
    comment: 'Open late, bold flavors, unpretentious. The seafood Hor Fun has deep charred smoky flavour which is hard to find done right elsewhere in Adelaide. Simple, delicious, amazing draft choices, and dynamic service.',
    date: 'Just recently',
    popularDishHover: 'East Taste Seafood Hor Fun',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120&h=120'
  }
];
export const OVERALL_RATING = 4.3;
export const TOTAL_REVIEWS_COUNT = 384;
export const PHONE_NUMBER = '+61 8 8231 0268';
export const DISPLAY_PHONE = '+61 8 8231 0268';
export const ADDRESS_STREET = '119 Gouger St';
export const ADDRESS_SUBURB = 'Adelaide SA 5000';
