export type Category =
  | "classic"
  | "spicy"
  | "cheese"
  | "sweet"
  | "variety"
  | "gift";

export type Size = "40g" | "80g" | "160g";

export type Review = {
  name: string;
  country: string;
  rating: number;
  title: string;
  body: string;
};

export type Product = {
  slug: string;
  name: string;
  flavour: string;
  kind: "single" | "bundle";
  category: Category;
  tagline: string;
  description: string;
  story: string;
  intensity: number; // 1–5
  notes: string[];
  color: { base: string; deep: string; tint: string; ink: string };
  image?: string;
  prices: Record<Size, number> | null;
  bundlePrice?: number;
  bundleCount?: number;
  compareAt?: number;
  rating: number;
  reviewCount: number;
  bestseller?: boolean;
  isNew?: boolean;
  ingredients: string;
  allergens: string;
  nutrition: { label: string; value: string }[];
  reviews: Review[];
};

const nutrition: { label: string; value: string }[] = [
  { label: "Energy", value: "347 kcal" },
  { label: "Fat", value: "3.1 g" },
  { label: "of which saturates", value: "0.6 g" },
  { label: "Carbohydrate", value: "68.4 g" },
  { label: "of which sugars", value: "2.4 g" },
  { label: "Fibre", value: "7.6 g" },
  { label: "Protein", value: "10.2 g" },
  { label: "Salt", value: "0.9 g" },
];

const r = (
  name: string,
  country: string,
  rating: number,
  title: string,
  body: string,
): Review => ({ name, country, rating, title, body });

const baseIngredients =
  "Roasted makhana (popped lotus seeds, 92%), cold-pressed sunflower oil, seasoning blend";

function single(p: Omit<Product, "kind" | "prices" | "nutrition" | "ingredients" | "allergens" | "reviews"> & {
  ingredients?: string;
  allergens?: string;
  reviews?: Review[];
}): Product {
  return {
    kind: "single",
    image: ["/images/makhana-bowl.jpg", "/images/hero-pouches.jpg", "/images/makhana-extra.jpg", "/images/roasting.jpg", "/images/makhana-spiced.jpg"][p.slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 5],
    prices: { "40g": 5.5, "80g": 9.5, "160g": 16 },
    nutrition,
    ingredients: p.ingredients ?? `${baseIngredients}.`,
    allergens: p.allergens ?? "May contain traces of milk, mustard and sesame.",
    reviews: p.reviews ?? [],
    ...p,
  };
}

export const products: Product[] = [
  single({
    slug: "himalayan-pink-salt",
    name: "Himalayan Pink Salt",
    flavour: "Pink Salt",
    category: "classic",
    tagline: "The original crunch.",
    description:
      "Our signature roast, finished with a whisper of Himalayan pink salt. Nothing to hide behind — just clean, airy crunch and a mineral finish that lets the makhana speak.",
    story:
      "We started here: one ingredient, one salt, one honest roast. It is still the pack we hand to anyone who asks what makhana tastes like.",
    intensity: 1,
    notes: ["Mineral", "Toasted", "Clean finish"],
    color: { base: "#e6b7b0", deep: "#c2827c", tint: "#f7e7e2", ink: "#5c3330" },
    rating: 4.9,
    reviewCount: 412,
    bestseller: true,
    reviews: [
      r("Amelia R.", "United Kingdom", 5, "Actually tastes premium", "I expected styrofoam and got something closer to a fine rice cracker. The salt level is perfect."),
      r("Daniel K.", "United States", 5, "My desk snack now", "Bought one pack to try, subscribed the next week. Light enough for a 3pm slump."),
      r("Priya S.", "Canada", 4, "Great, wish the bag were bigger", "Beautiful crunch. I go through 80g far too quickly."),
    ],
  }),
  single({
    slug: "peri-peri",
    name: "Peri Peri",
    flavour: "Peri Peri",
    category: "spicy",
    tagline: "Sun-fired heat, slow burn.",
    description:
      "African bird's eye chilli, smoked paprika and a squeeze of lemon. A bright, building heat that stays flavourable rather than punishing.",
    story:
      "Built with a Lisbon-trained chef who insisted heat without acid is just noise. We agreed, and added lemon peel.",
    intensity: 4,
    notes: ["Bird's eye chilli", "Smoked paprika", "Lemon peel"],
    color: { base: "#d2683f", deep: "#a9431f", tint: "#f8e3d8", ink: "#4b1e0e" },
    rating: 4.8,
    reviewCount: 356,
    bestseller: true,
    ingredients: `${baseIngredients} (paprika, chilli, garlic, lemon peel, sea salt, yeast extract).`,
    reviews: [
      r("Marcus T.", "Australia", 5, "Heat with flavour", "Proper peri peri, not just chilli powder. Went through a 160g bag in two sittings."),
      r("Sofia L.", "Germany", 4, "Nice kick", "Spicier than expected in the best way. Great with a cold drink."),
    ],
  }),
  single({
    slug: "cream-and-onion",
    name: "Cream & Onion",
    flavour: "Cream & Onion",
    category: "classic",
    tagline: "Soft, savoury, quietly addictive.",
    description:
      "Slow-sweetened onion, cultured cream powder and cracked pepper. The comfort flavour — familiar enough for a movie night, refined enough for a cheese board.",
    story:
      "The flavour our team argued about most. We tested 19 versions before landing on this one.",
    intensity: 2,
    notes: ["Caramelised onion", "Cultured cream", "Black pepper"],
    color: { base: "#e6d7b8", deep: "#bfa87f", tint: "#f8f1e0", ink: "#4d4128" },
    rating: 4.9,
    reviewCount: 488,
    bestseller: true,
    allergens: "Contains milk. May contain traces of mustard and sesame.",
    reviews: [
      r("Hannah W.", "United States", 5, "Better than crisps", "My kids think it's a treat, I think it's a smarter crisp. Everyone wins."),
      r("Omar A.", "United Arab Emirates", 5, "Perfect with tea", "Light, savoury, not greasy at all."),
      r("Claire D.", "France", 4, "Très bon", "Surprisingly delicate. The onion is sweet, not sharp."),
    ],
  }),
  single({
    slug: "himalayan-chilli-lime",
    name: "Himalayan Chilli Lime",
    flavour: "Chilli Lime",
    category: "spicy",
    tagline: "Sharp, bright, electric.",
    description:
      "Kaffir lime, green chilli and a dusting of Himalayan salt. The most refreshing pack in the range — the one people reach for after a workout.",
    story:
      "Inspired by the lime-chilli plates sold on Mumbai's streets at dusk, rebuilt with a lighter hand.",
    intensity: 5,
    notes: ["Kaffir lime", "Green chilli", "Sea salt"],
    color: { base: "#93a86a", deep: "#657b45", tint: "#e9eedc", ink: "#33401f" },
    rating: 4.7,
    reviewCount: 291,
    isNew: true,
    reviews: [
      r("Jonas B.", "Germany", 5, "So refreshing", "Unlike any snack I've had. The lime hits first, chilli after."),
      r("Nadia H.", "United Kingdom", 4, "Hot! But good", "Definitely the spiciest of the range. Keep water nearby."),
    ],
  }),
  single({
    slug: "smoky-bbq",
    name: "Smoky BBQ",
    flavour: "Smoky BBQ",
    category: "spicy",
    tagline: "Campfire in a pouch.",
    description:
      "Beechwood smoke, sweet tomato and a pinch of chipotle. Deep, rounded and faintly sweet, with the crunch carrying the smoke rather than the oil.",
    story:
      "We cold-smoke our seasoning base before blending. It takes longer and it is worth it.",
    intensity: 3,
    notes: ["Beechwood smoke", "Tomato", "Chipotle"],
    color: { base: "#a06a49", deep: "#74422a", tint: "#f2e2d5", ink: "#3d2013" },
    rating: 4.8,
    reviewCount: 337,
    reviews: [
      r("Ethan P.", "United States", 5, "Real smoke flavour", "Tastes like a barbecue, not a barbecue crisp. Impressed."),
      r("Laura M.", "Canada", 5, "Movie night staple", "Big bag, small bowl, gone."),
    ],
  }),
  single({
    slug: "cheddar-cheese",
    name: "Cheddar Cheese",
    flavour: "Cheddar",
    category: "cheese",
    tagline: "Aged, sharp, generous.",
    description:
      "Twelve-month aged cheddar powder with a touch of mustard and cracked pepper. Rich without the heaviness of a fried cheese snack.",
    story:
      "Developed with a Somerset dairy to get the sharpness right — the difference between cheddar and 'cheese flavour'.",
    intensity: 3,
    notes: ["Aged cheddar", "Mustard", "Cracked pepper"],
    color: { base: "#e6b34f", deep: "#b98526", tint: "#fbf0d5", ink: "#4a3206" },
    rating: 4.7,
    reviewCount: 264,
    bestseller: true,
    allergens: "Contains milk and mustard. May contain traces of sesame.",
    reviews: [
      r("Grace O.", "Australia", 5, "Cheddar actually tastes like cheddar", "Sharp and savoury. Great on a cheese plate, honestly."),
      r("Tom H.", "United Kingdom", 4, "Very moreish", "Would buy a bigger format. Hint, hint."),
    ],
  }),
  single({
    slug: "tandoori-masala",
    name: "Tandoori Masala",
    flavour: "Tandoori",
    category: "spicy",
    tagline: "Clay-oven warmth, modern finish.",
    description:
      "Toasted cumin, Kashmiri chilli, dried fenugreek and hung yoghurt powder. Warm spice with a yoghurt tang — the bridge between the subcontinent and the snack aisle.",
    story:
      "A family recipe from our founder's mother, rebalanced for a lighter, crisper finish.",
    intensity: 4,
    notes: ["Kashmiri chilli", "Fenugreek", "Hung yoghurt"],
    color: { base: "#c3603f", deep: "#8f3a22", tint: "#f7e1d6", ink: "#4a1c0d" },
    rating: 4.9,
    reviewCount: 377,
    ingredients: `${baseIngredients} (cumin, Kashmiri chilli, coriander, dried fenugreek, yoghurt powder, sea salt, turmeric).`,
    allergens: "Contains milk. May contain traces of mustard and sesame.",
    reviews: [
      r("Aisha R.", "United Arab Emirates", 5, "Tastes like home, feels modern", "The tandoori flavour is spot on. Not oily at all."),
      r("Ben C.", "United States", 5, "New favourite", "Warm spice, no burn. Pairs absurdly well with a cold lager."),
    ],
  }),
  single({
    slug: "sour-cream-and-herbs",
    name: "Sour Cream & Herbs",
    flavour: "Sour Cream",
    category: "classic",
    tagline: "Green, cooling, precise.",
    description:
      "Cultured sour cream, dill, parsley and chives. Cooling and herbal, with a gentle tang that keeps the crunch interesting to the last handful.",
    story:
      "The quiet one. It never tops the bestseller list, and it is always the first to sell out at events.",
    intensity: 2,
    notes: ["Dill", "Chives", "Cultured cream"],
    color: { base: "#9aab8b", deep: "#6e805f", tint: "#edf0e5", ink: "#303b28" },
    rating: 4.8,
    reviewCount: 229,
    allergens: "Contains milk. May contain traces of mustard and sesame.",
    reviews: [
      r("Mia J.", "Canada", 5, "Herby and light", "Very fresh tasting. My go-to with a glass of white wine."),
      r("Felix S.", "France", 4, "Délicat", "Good herb balance, not too sour."),
    ],
  }),
  single({
    slug: "dark-chocolate",
    name: "Dark Chocolate",
    flavour: "Dark Chocolate",
    category: "sweet",
    tagline: "70% cacao. 100% unexpected.",
    description:
      "Single-origin 70% cacao, a little sea salt, and a barely-there sweetness. The dessert pack — rich enough for two squares, light enough for the whole bag.",
    story:
      "Our strangest idea and now our most requested gift. Makhana and dark chocolate were made for each other.",
    intensity: 2,
    notes: ["70% cacao", "Sea salt", "Cocoa nib"],
    color: { base: "#6b4a3a", deep: "#452a1f", tint: "#efe4dc", ink: "#2a1710" },
    rating: 4.8,
    reviewCount: 318,
    isNew: true,
    ingredients: `${baseIngredients}, dark chocolate (cocoa mass, cane sugar, cocoa butter) (8%), sea salt.`,
    allergens: "Contains milk (traces). May contain soy and tree nuts.",
    reviews: [
      r("Isla F.", "United Kingdom", 5, "Dangerously good", "Chocolate-covered fox nuts should not be this easy to eat."),
      r("Ravi N.", "Australia", 5, "Gift-worthy", "Bought three. Kept two."),
    ],
  }),
  single({
    slug: "caramel-crunch",
    name: "Caramel Crunch",
    flavour: "Caramel",
    category: "sweet",
    tagline: "Golden, buttery, restrained.",
    description:
      "A thin caramel glaze, Madagascan vanilla and a pinch of fleur de sel. Sweet, but never cloying — closer to a praline than a candy.",
    story:
      "We break the roast into two passes and glaze between them, so the caramel sits on the shoulder of each puff instead of pooling.",
    intensity: 1,
    notes: ["Burnt caramel", "Vanilla", "Fleur de sel"],
    color: { base: "#d3a05c", deep: "#a8763a", tint: "#f9ecd8", ink: "#4d3216" },
    rating: 4.8,
    reviewCount: 302,
    ingredients: `${baseIngredients}, caramel glaze (cane sugar, butter, cream, vanilla, sea salt) (7%).`,
    allergens: "Contains milk. May contain traces of mustard, sesame and nuts.",
    reviews: [
      r("Zoe A.", "United States", 5, "Not too sweet", "Exactly the balance I wanted. The salt at the end is lovely."),
      r("Hugo L.", "Germany", 4, "Lovely texture", "Crunchy, buttery, gone too soon."),
    ],
  }),
];

export type Bundle = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAt?: number;
  count: number;
  includes: string[];
  category: Category;
  bestseller?: boolean;
};

export const bundles: Bundle[] = [
  {
    slug: "starter-pack",
    name: "Starter Pack",
    tagline: "Four packs. One decision.",
    description:
      "Pink Salt, Cream & Onion, Peri Peri and Smoky BBQ — the four we would hand you across a counter.",
    price: 34,
    compareAt: 38,
    count: 4,
    includes: ["Himalayan Pink Salt 80g", "Cream & Onion 80g", "Peri Peri 80g", "Smoky BBQ 80g"],
    category: "variety",
    bestseller: true,
  },
  {
    slug: "flavour-discovery-box",
    name: "Flavour Discovery Box",
    tagline: "The whole range, in one box.",
    description:
      "All ten flavours in the range, individually wrapped, with a tasting card and space to note your favourite.",
    price: 49,
    compareAt: 62,
    count: 6,
    includes: [
      "All ten 80g flavours",
      "Flavour tasting card",
      "Recyclable rigid gift box",
    ],
    category: "variety",
    bestseller: true,
  },
  {
    slug: "family-snack-box",
    name: "Family Snack Box",
    tagline: "Built for sharing.",
    description:
      "Six 160g packs of the crowd-pleasers, sized for lunchboxes, movie nights and disappointing weather.",
    price: 69,
    compareAt: 84,
    count: 6,
    includes: ["Six 160g packs", "Two classic, two spicy, two cheese flavours", "Reusable tin"],
    category: "variety",
  },
  {
    slug: "ultimate-makhana-collection",
    name: "Ultimate Collection",
    tagline: "Everything. Beautifully boxed.",
    description:
      "The full range in both sizes, presented in a magnetic-lid gift box with a hand-numbered tasting menu. Our most-gifted box.",
    price: 99,
    compareAt: 128,
    count: 10,
    includes: ["Ten 80g flavours", "Six 160g packs", "Magnetic gift box", "Hand-numbered tasting menu"],
    category: "gift",
  },
];

export const allProducts: Product[] = [
  ...products,
  ...bundles.map<Product>((b, i) => ({
    slug: b.slug,
    name: b.name,
    flavour: b.tagline.replace(/\.$/, ""),
    kind: "bundle",
    category: b.category,
    tagline: b.tagline,
    description: b.description,
    story: b.includes.join(" · "),
    image: "/images/gift-box.jpg",
    intensity: 0,
    notes: b.includes,
    color: [
      { base: "#dfe3d3", deep: "#6c7a4d", tint: "#f0f2e9", ink: "#2c3520" },
      { base: "#eadcc2", deep: "#a58a55", tint: "#f7eeda", ink: "#43351a" },
      { base: "#d8e2df", deep: "#3c5b4e", tint: "#eef3f1", ink: "#1e3328" },
      { base: "#e8d6c0", deep: "#8a5a3b", tint: "#f8ece0", ink: "#3d2413" },
    ][i % 4],
    prices: null,
    bundlePrice: b.price,
    bundleCount: b.count,
    compareAt: b.compareAt,
    rating: 4.9 - i * 0.05,
    reviewCount: 180 + i * 47,
    bestseller: b.bestseller,
    isNew: i === 3,
    ingredients: "See individual packs for full ingredient and allergen information.",
    allergens: "Contains milk in some packs. Packed in a facility that handles mustard, sesame and nuts.",
    nutrition,
    reviews: [
      r("Elena V.", "Germany", 5, "Gifted three, kept one", "The box feels genuinely luxurious. No plastic filler."),
      r("Sam W.", "United Kingdom", 5, "Perfect introduction", "I had no idea what makhana was. Now I have favourites."),
    ],
  })),
];

export function getProduct(slug: string) {
  return allProducts.find((p) => p.slug === slug);
}

export const flavorCategories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "classic", label: "Classic Flavours" },
  { id: "spicy", label: "Spicy Flavours" },
  { id: "cheese", label: "Cheese Flavours" },
  { id: "sweet", label: "Sweet Flavours" },
  { id: "variety", label: "Variety Packs" },
  { id: "gift", label: "Gift Boxes" },
];

export const categoryLabel = (c: Category) =>
  flavorCategories.find((f) => f.id === c)?.label ?? c;

export const currencyRates = [
  { code: "USD", symbol: "$", rate: 1, label: "United States Dollar" },
  { code: "GBP", symbol: "£", rate: 0.79, label: "British Pound" },
  { code: "EUR", symbol: "€", rate: 0.92, label: "Euro" },
  { code: "CAD", symbol: "CA$", rate: 1.36, label: "Canadian Dollar" },
  { code: "AUD", symbol: "A$", rate: 1.52, label: "Australian Dollar" },
  { code: "AED", symbol: "AED ", rate: 3.67, label: "UAE Dirham" },
  { code: "INR", symbol: "₹", rate: 84, label: "Indian Rupee" },
] as const;

export type CurrencyCode = (typeof currencyRates)[number]["code"];
