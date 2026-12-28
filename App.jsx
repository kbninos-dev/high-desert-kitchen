import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  ChefHat,
  Search,
  Plus,
  Camera,
  Mic,
  MicOff,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Leaf,
  Sprout,
  UtensilsCrossed,
  BookOpen,
  Settings,
  Download,
  Upload,
  Trash2,
  X,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Scale,
  AlertCircle,
  ShoppingBag,
  ChevronRight,
  MapPin,
  FileText,
  Layers,
  Thermometer,
  FlaskConical,
  Info,
  SlidersHorizontal,
  ArrowLeft,
  Star,
  Link2,
  ScanLine,
  Sparkle,
  Pencil
} from 'lucide-react';

// ============================================================================
// STORAGE KEYS & CONSTANTS
// ============================================================================
const STORAGE_KEYS = {
  RECIPES: 'hdk_recipes_v1',
  PANTRY: 'hdk_pantry_v1',
  NOTES: 'hdk_notes_v1'
};

const CUISINES = [
  'All',
  'China',
  'Ethiopia',
  'France',
  'Greece',
  'India',
  'Indonesia',
  'Iranian',
  'Italy',
  'Japan',
  'Japanese-Fusion',
  'Korea',
  'Lebanon',
  'Mediterranean',
  'Mexico',
  'Morocco',
  'New Mexican',
  'Persian',
  'Peru',
  'Peruvian',
  'Sichuan',
  'Southeast Asian',
  'Southern Indian',
  'Spain',
  'Thailand',
  'United States',
  'Vietnam',
  'Other'
];

const SPICE_LEVELS = ['All', 'Mild', 'Medium', 'High'];

const MEAL_TYPES = [
  'All',
  'Breakfast',
  'Lunch',
  'Breads',
  'Dinner',
  'Sides',
  'Desserts',
  'Drinks',
  'Ferments'
];

const TECHNIQUES = [
  'Spice Layering',
  'Fermentation',
  'Smoking',
  'Braising',
  'Instant Pot',
  'Vegetable-Forward',
  'Bake',
  'Roast',
  'Fry',
  'Stir-Fry',
  'Sauté',
  'Steam',
  'Simmer',
  'Grill',
  'Poach',
  'Pressure Cook',
  'Cure / Acid Cook'
];

const SOURCING_TAGS = [
  'All',
  'Home Garden',
  'Beck & Bulow',
  'Santa Fe Asian Market',
  'La Montañita Co-op',
  'Whole Foods'
];

const INGREDIENT_FORMS = [
  'Unspecified',
  'Fresh',
  'Powdered / Ground',
  'Whole / Dried',
  'Root / Rhizome',
  'Vegetable / Produce',
  'Noodles / Pasta',
  'Rice',
  'Legumes & Beans',
  'Grain / Flour',
  'Liquid / Broth',
  'Fermented / Pickled',
  'Canned / Jarred',
  'Frozen',
  'Paste / Purée',
  'Oil / Fat',
  'Vinegar / Acid',
  'Dairy / Refrigerated'
];

const CATEGORY_LABELS = {
  'Indoor Container Garden': { icon: Sprout, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  'Outdoor High-Desert Garden': { icon: Leaf, color: 'text-amber-800 bg-amber-50 border-amber-200' },
  'Pantry & Spice Rack': { icon: UtensilsCrossed, color: 'text-orange-800 bg-orange-50 border-orange-200' },
  'Condiments & Sauces': { icon: FlaskConical, color: 'text-rose-800 bg-rose-50 border-rose-200' },
  'Spices & Seasonings': { icon: Flame, color: 'text-red-800 bg-red-50 border-red-200' },
  'Dried Chiles & Peppers': { icon: Flame, color: 'text-rose-900 bg-rose-50 border-rose-300' },
  'Oils': { icon: FlaskConical, color: 'text-amber-700 bg-amber-50 border-amber-300' },
  'Vinegars': { icon: FlaskConical, color: 'text-purple-800 bg-purple-50 border-purple-200' },
  'Pastes': { icon: UtensilsCrossed, color: 'text-orange-900 bg-orange-50 border-orange-300' },
  'Pickled & Fermented': { icon: FlaskConical, color: 'text-lime-800 bg-lime-50 border-lime-200' },
  'Roots & Alliums': { icon: Sprout, color: 'text-amber-900 bg-amber-50 border-amber-200' },
  'Vegetables & Produce': { icon: Leaf, color: 'text-green-800 bg-green-50 border-green-200' },
  'Noodles & Pasta': { icon: Layers, color: 'text-yellow-800 bg-yellow-50 border-yellow-200' },
  'Rice': { icon: Layers, color: 'text-amber-800 bg-amber-50 border-amber-200' },
  'Legumes & Beans': { icon: Sparkles, color: 'text-orange-800 bg-orange-50 border-orange-200' },
  'Noodles & Grains': { icon: Layers, color: 'text-yellow-800 bg-yellow-50 border-yellow-200' },
  'Flours & Baking': { icon: Layers, color: 'text-stone-700 bg-stone-50 border-stone-200' },
  'Broths & Stocks': { icon: FlaskConical, color: 'text-sky-800 bg-sky-50 border-sky-200' },
  'Teas & Infusions': { icon: Leaf, color: 'text-teal-800 bg-teal-50 border-teal-200' },
  'Nuts & Seeds': { icon: Sparkles, color: 'text-stone-700 bg-stone-100 border-stone-300' }
};

// ============================================================================
// INITIAL SEED DATA: PANTRY & GARDEN
// ============================================================================
const INITIAL_PANTRY = [
  { id: 'p-galangal', name: 'Galangal', category: 'Indoor Container Garden', inStock: true, source: 'Home Garden', note: 'Fresh rhizome — citrusy, piney warmth' },
  { id: 'p-lemongrass', name: 'Lemongrass', category: 'Indoor Container Garden', inStock: true, source: 'Home Garden', note: 'Bruise lower white stalks before infusing' },
  { id: 'p-kaffir', name: 'Kaffir lime leaves', category: 'Indoor Container Garden', inStock: true, source: 'Home Garden', note: 'Tear to release aromatic oils' },
  { id: 'p-yuzu', name: 'Yuzu citrus', category: 'Indoor Container Garden', inStock: true, source: 'Home Garden', note: 'Zest & juice for bright finishing acid' },

  { id: 'p-tom-cp', name: 'Cherokee Purple heirloom tomatoes', category: 'Outdoor High-Desert Garden', inStock: true, source: 'Home Garden', note: 'Rich, smoky sweetness for salsas & dals' },
  { id: 'p-tom-bk', name: 'Black Krim heirloom tomatoes', category: 'Outdoor High-Desert Garden', inStock: true, source: 'Home Garden', note: 'Deep savory umami' },
  { id: 'p-tom-carb', name: 'Carbon heirloom tomatoes', category: 'Outdoor High-Desert Garden', inStock: true, source: 'Home Garden', note: 'Balanced acidity' },
  { id: 'p-tom-roma', name: 'Roma heirloom tomatoes', category: 'Outdoor High-Desert Garden', inStock: true, source: 'Home Garden', note: 'Ideal for roasting & sauces' },
  { id: 'p-lemonbalm', name: 'Lemon balm', category: 'Outdoor High-Desert Garden', inStock: true, source: 'Home Garden', note: 'Bright herbal finish & teas' },

  { id: 'p-sichuan', name: 'Sichuan peppercorns', category: 'Pantry & Spice Rack', inStock: true, source: 'Santa Fe Asian Market', note: 'Red & green varieties for málà numbness' },
  { id: 'p-cumin', name: 'Whole cumin', category: 'Pantry & Spice Rack', inStock: true, source: 'Santa Fe Asian Market', note: 'Toast whole before crushing' },
  { id: 'p-coriander', name: 'Coriander', category: 'Pantry & Spice Rack', inStock: true, source: 'La Montañita Co-op', note: 'Whole seeds & ground' },
  { id: 'p-turmeric', name: 'Turmeric', category: 'Pantry & Spice Rack', inStock: true, source: 'La Montañita Co-op', note: 'Blooms best in warm fat + black pepper' },
  { id: 'p-blackmiso', name: 'Black miso', category: 'Pantry & Spice Rack', inStock: true, source: 'Santa Fe Asian Market', note: 'Aged, deep umami paste' },
  { id: 'p-chilicrisp', name: 'Chili crisp/oil', category: 'Pantry & Spice Rack', inStock: true, source: 'Santa Fe Asian Market', note: 'House-style aromatic chili oil' },
  { id: 'p-fishsauce', name: 'Fish sauce', category: 'Pantry & Spice Rack', inStock: true, source: 'Santa Fe Asian Market', note: 'First-press anchovy umami' },
  { id: 'p-fermpaste', name: 'Fermented pastes', category: 'Pantry & Spice Rack', inStock: true, source: 'Santa Fe Asian Market', note: 'Doubanjiang, gochujang, fermented black bean' },
  { id: 'p-ricevin', name: 'Rice vinegar', category: 'Pantry & Spice Rack', inStock: true, source: 'Santa Fe Asian Market', note: 'Unseasoned & Chinkiang black vinegar' },
  { id: 'p-tamari', name: 'Gluten-free tamari/soy', category: 'Pantry & Spice Rack', inStock: true, source: 'Whole Foods', note: 'Naturally brewed' },
  { id: 'p-oliveoil', name: 'Olive oil', category: 'Pantry & Spice Rack', inStock: true, source: 'La Montañita Co-op', note: 'Extra virgin for finishing & roasting' },
  { id: 'p-garlic', name: 'Garlic', category: 'Pantry & Spice Rack', inStock: true, source: 'La Montañita Co-op', note: 'Fresh bulbs' },
  { id: 'p-ginger', name: 'Ginger', category: 'Pantry & Spice Rack', inStock: true, source: 'Whole Foods', note: 'Fresh knobby root' },
  { id: 'p-shallots', name: 'Shallots', category: 'Pantry & Spice Rack', inStock: true, source: 'Whole Foods', note: 'Sweet allium base' },
  { id: 'p-quinoa', name: 'Quinoa', category: 'Pantry & Spice Rack', inStock: true, source: 'La Montañita Co-op', note: 'Tri-color or white' },
  { id: 'p-rice', name: 'Arborio/Basmati rice', category: 'Pantry & Spice Rack', inStock: true, source: 'Whole Foods', note: 'Long-grain basmati & short-grain arborio' }
];

// ============================================================================
// INITIAL SEED DATA: 7 TAILORED RECIPES
// ============================================================================
const INITIAL_RECIPES = [
  {
    id: 'r-biangbiang',
    title: 'Hand-Cut Biang Biang Noodles with Spicy Sichuan Cumin Lamb',
    cuisine: 'Sichuan',
    difficulty: 'Advanced',
    spiceLevel: 'High',
    techniques: ['Spice Layering', 'Fermentation'],
    prepTime: 35,
    cookTime: 25,
    servings: 4,
    sourceHint: 'Beck & Bulow (Lamb) · Santa Fe Asian Market (Spices)',
    flavorProfile: 'Bold numbing heat (málà), smoky toasted cumin, tangy black vinegar, chewy belt-wide noodles gleaming in aromatic chili oil.',
    notes: 'For maximum chew, let the dough rest twice in oil. Bloom the crushed Sichuan peppercorns and cumin separately so the delicate floral oils do not scorch.',
    ingredients: [
      { item: 'Lamb shoulder, thinly sliced', amount: 1, unit: 'lb', metricAmount: 450, metricUnit: 'g' },
      { item: 'Bread flour (for hand-pulled noodles)', amount: 2.5, unit: 'cups', metricAmount: 300, metricUnit: 'g' },
      { item: 'Whole cumin', amount: 2, unit: 'tbsp', metricAmount: 14, metricUnit: 'g' },
      { item: 'Sichuan peppercorns', amount: 1.5, unit: 'tbsp', metricAmount: 10, metricUnit: 'g' },
      { item: 'Chili crisp/oil', amount: 3, unit: 'tbsp', metricAmount: 45, metricUnit: 'ml' },
      { item: 'Fermented pastes (Doubanjiang)', amount: 1.5, unit: 'tbsp', metricAmount: 24, metricUnit: 'g' },
      { item: 'Garlic', amount: 6, unit: 'cloves', metricAmount: 6, metricUnit: 'cloves' },
      { item: 'Ginger', amount: 2, unit: 'tbsp', metricAmount: 20, metricUnit: 'g' },
      { item: 'Shallots', amount: 3, unit: 'whole', metricAmount: 3, metricUnit: 'whole' },
      { item: 'Gluten-free tamari/soy', amount: 2, unit: 'tbsp', metricAmount: 30, metricUnit: 'ml' },
      { item: 'Rice vinegar', amount: 1.5, unit: 'tbsp', metricAmount: 22, metricUnit: 'ml' },
      { item: 'Cilantro & scallions (garnish)', amount: 0.5, unit: 'cup', metricAmount: 30, metricUnit: 'g' }
    ],
    steps: [
      { text: 'Mix flour, 1/2 tsp salt, and ~150ml warm water. Knead until smooth, brush with oil, and rest covered so gluten relaxes.', timerMinutes: 20 },
      { text: 'Marinate sliced lamb with 1 tbsp tamari, 1 tsp cumin, and a splash of rice vinegar while prepping aromatics.', timerMinutes: 10 },
      { text: 'Dry-toast whole cumin and Sichuan peppercorns in a wok until fragrant; coarsely crush half in a mortar and pestle.', timerMinutes: 3 },
      { text: 'Divide dough into 8 oblong logs, coat in oil, press flat with a rolling pin, then slap and stretch into wide Biang Biang belts.', timerMinutes: 8 },
      { text: 'Sear lamb over high heat until browned edges form. Remove, stir-fry garlic, ginger, shallots, and fermented doubanjiang until oil turns red.', timerMinutes: 5 },
      { text: 'Boil noodles in salted water until they float and turn glossy.', timerMinutes: 3 },
      { text: 'Drain noodles into bowls, top with lamb, toasted spices, chili crisp/oil, rice vinegar, and remaining tamari. Toss vigorously and garnish.', timerMinutes: 0 }
    ]
  },
  {
    id: 'r-malabar',
    title: 'Malabar Fish Curry',
    cuisine: 'Southern Indian',
    difficulty: 'Medium-Advanced',
    spiceLevel: 'High',
    techniques: ['Spice Layering'],
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    sourceHint: 'Whole Foods (Firm White Fish) · Home Garden (Kaffir lime & Tomatoes)',
    flavorProfile: 'Tangy, fiery, coconut-velvet sauce brightened by kaffir lime leaves, heirloom tomato acidity, and layered whole spices.',
    notes: 'Substitute kudampuli (Malabar tamarind) with a squeeze of homegrown yuzu juice at the end for an electric Santa Fe twist.',
    ingredients: [
      { item: 'Firm white fish fillets (cod or halibut)', amount: 1.5, unit: 'lb', metricAmount: 680, metricUnit: 'g' },
      { item: 'Cherokee Purple heirloom tomatoes', amount: 2, unit: 'medium', metricAmount: 300, metricUnit: 'g' },
      { item: 'Shallots', amount: 4, unit: 'whole', metricAmount: 4, metricUnit: 'whole' },
      { item: 'Garlic', amount: 5, unit: 'cloves', metricAmount: 5, metricUnit: 'cloves' },
      { item: 'Ginger', amount: 2, unit: 'tbsp', metricAmount: 20, metricUnit: 'g' },
      { item: 'Kaffir lime leaves', amount: 4, unit: 'leaves', metricAmount: 4, metricUnit: 'leaves' },
      { item: 'Turmeric', amount: 1.5, unit: 'tsp', metricAmount: 4, metricUnit: 'g' },
      { item: 'Coriander', amount: 2, unit: 'tbsp', metricAmount: 14, metricUnit: 'g' },
      { item: 'Whole cumin', amount: 1, unit: 'tsp', metricAmount: 3, metricUnit: 'g' },
      { item: 'Coconut milk (full-fat)', amount: 1.5, unit: 'cups', metricAmount: 360, metricUnit: 'ml' },
      { item: 'Yuzu citrus', amount: 1, unit: 'whole', metricAmount: 1, metricUnit: 'whole' },
      { item: 'Arborio/Basmati rice', amount: 1.5, unit: 'cups', metricAmount: 280, metricUnit: 'g' }
    ],
    steps: [
      { text: 'Rinse basmati rice and simmer covered with 2.25 cups water and a pinch of salt.', timerMinutes: 15 },
      { text: 'Temper whole cumin and torn kaffir lime leaves in coconut or olive oil until aromatic and sputtering.', timerMinutes: 2 },
      { text: 'Sauté sliced shallots, ginger, and garlic until deeply golden and jammy.', timerMinutes: 7 },
      { text: 'Bloom turmeric and coriander for 45 seconds, then stir in chopped Cherokee Purple heirloom tomatoes until broken down.', timerMinutes: 6 },
      { text: 'Pour in coconut milk and simmer gently to marry spices.', timerMinutes: 5 },
      { text: 'Nestle fish fillets into the simmering curry, cover, and poach delicately without stirring vigorously.', timerMinutes: 6 },
      { text: 'Finish off the heat with fresh yuzu citrus zest and juice. Serve over steaming basmati.', timerMinutes: 0 }
    ]
  },
  {
    id: 'r-shanks',
    title: 'Smoked & Braised Beef Shanks',
    cuisine: 'New Mexican',
    difficulty: 'Advanced',
    spiceLevel: 'Medium',
    techniques: ['Smoking', 'Braising', 'Instant Pot'],
    prepTime: 25,
    cookTime: 90,
    servings: 6,
    sourceHint: 'Beck & Bulow (Beef Shanks) · Home Garden (Roma tomatoes)',
    flavorProfile: 'Deep piñon-style smoke meets fork-tender collagen richness, earthy cumin, charred heirloom tomato, and savory tamari depth.',
    notes: 'High-altitude Santa Fe tip: Pressure cook on High for 55 minutes in the Instant Pot (add 10% time above 7,000 ft) or braise low in a Dutch oven for 3.5 hours.',
    ingredients: [
      { item: 'Beef shanks (bone-in cross-cut)', amount: 3, unit: 'lb', metricAmount: 1360, metricUnit: 'g' },
      { item: 'Roma heirloom tomatoes', amount: 4, unit: 'whole', metricAmount: 450, metricUnit: 'g' },
      { item: 'Whole cumin', amount: 1.5, unit: 'tbsp', metricAmount: 11, metricUnit: 'g' },
      { item: 'Coriander', amount: 1, unit: 'tbsp', metricAmount: 7, metricUnit: 'g' },
      { item: 'Garlic', amount: 8, unit: 'cloves', metricAmount: 8, metricUnit: 'cloves' },
      { item: 'Shallots', amount: 3, unit: 'whole', metricAmount: 3, metricUnit: 'whole' },
      { item: 'Fermented pastes (Black bean or miso)', amount: 2, unit: 'tbsp', metricAmount: 32, metricUnit: 'g' },
      { item: 'Gluten-free tamari/soy', amount: 3, unit: 'tbsp', metricAmount: 45, metricUnit: 'ml' },
      { item: 'Beef broth', amount: 2, unit: 'cups', metricAmount: 480, metricUnit: 'ml' },
      { item: 'Olive oil', amount: 2, unit: 'tbsp', metricAmount: 30, metricUnit: 'ml' },
      { item: 'Lemon balm', amount: 0.25, unit: 'cup', metricAmount: 10, metricUnit: 'g' }
    ],
    steps: [
      { text: 'Rub beef shanks with cracked cumin, coriander, and salt. Smoke over fruitwood or oak at 225°F (107°C) to build a mahogany bark.', timerMinutes: 45 },
      { text: 'Char Roma heirloom tomatoes, shallots, and garlic in olive oil inside your Instant Pot (Sauté mode) or Dutch oven.', timerMinutes: 8 },
      { text: 'Deglaze with tamari, fermented paste, and beef broth, scraping up all browned fond.', timerMinutes: 3 },
      { text: 'Submerge smoked shanks. Seal Instant Pot and cook on High Pressure (high-altitude adjusted) or oven-braise at 300°F.', timerMinutes: 55 },
      { text: 'Allow natural pressure release before opening to keep meat fibers succulent.', timerMinutes: 15 },
      { text: 'Reduce braising liquid slightly if desired, spoon over shanks, and finish with fresh lemon balm leaves.', timerMinutes: 0 }
    ]
  },
  {
    id: 'r-pepes',
    title: 'Indonesian Pepes (Galangal & Lemongrass Wrapped Fish)',
    cuisine: 'Southeast Asian',
    difficulty: 'Moderate',
    spiceLevel: 'High',
    techniques: ['Spice Layering', 'Vegetable-Forward'],
    prepTime: 25,
    cookTime: 20,
    servings: 4,
    sourceHint: 'Home Garden (Galangal, Lemongrass, Kaffir lime) · Santa Fe Asian Market (Banana leaves)',
    flavorProfile: 'Perfumed, steamed-in-leaf delicacy brimming with bruised lemongrass, galangal warmth, kaffir lime perfume, and savory fish sauce.',
    notes: 'No banana leaves? Parchment paper packets work wonderfully and still trap the volatile aromatic steam from your indoor container garden herbs.',
    ingredients: [
      { item: 'Firm fish fillets (snapper or mahi-mahi)', amount: 1.25, unit: 'lb', metricAmount: 560, metricUnit: 'g' },
      { item: 'Galangal', amount: 3, unit: 'tbsp', metricAmount: 30, metricUnit: 'g' },
      { item: 'Lemongrass', amount: 2, unit: 'stalks', metricAmount: 2, metricUnit: 'stalks' },
      { item: 'Kaffir lime leaves', amount: 6, unit: 'leaves', metricAmount: 6, metricUnit: 'leaves' },
      { item: 'Shallots', amount: 4, unit: 'whole', metricAmount: 4, metricUnit: 'whole' },
      { item: 'Garlic', amount: 5, unit: 'cloves', metricAmount: 5, metricUnit: 'cloves' },
      { item: 'Turmeric', amount: 1, unit: 'tsp', metricAmount: 3, metricUnit: 'g' },
      { item: 'Fish sauce', amount: 1.5, unit: 'tbsp', metricAmount: 22, metricUnit: 'ml' },
      { item: 'Chili crisp/oil', amount: 1.5, unit: 'tbsp', metricAmount: 22, metricUnit: 'ml' },
      { item: 'Black Krim heirloom tomatoes', amount: 2, unit: 'small', metricAmount: 200, metricUnit: 'g' },
      { item: 'Banana leaves or parchment squares', amount: 4, unit: 'sheets', metricAmount: 4, metricUnit: 'sheets' }
    ],
    steps: [
      { text: 'Pound galangal, white lemongrass core, shallots, garlic, and turmeric into a bright golden paste (bumbu).', timerMinutes: 6 },
      { text: 'Fold in fish sauce, chili crisp/oil, and finely chiffonaded kaffir lime leaves.', timerMinutes: 2 },
      { text: 'Coat fish fillets and sliced Black Krim heirloom tomatoes generously with the paste. Wrap tightly in banana leaves or parchment.', timerMinutes: 7 },
      { text: 'Steam packets over gently boiling water until fish flakes easily and the kitchen smells floral and citrusy.', timerMinutes: 14 },
      { text: 'Optional: blister the wrapped packets on a hot cast-iron griddle or grill for a smoky leaf aroma.', timerMinutes: 4 }
    ]
  },
  {
    id: 'r-peruvian',
    title: 'Peruvian Quinoa Salad with Aji Verde (Green Sauce)',
    cuisine: 'Peruvian',
    difficulty: 'Moderate-Easy',
    spiceLevel: 'Medium',
    techniques: ['Vegetable-Forward', 'Spice Layering'],
    prepTime: 15,
    cookTime: 18,
    servings: 4,
    sourceHint: 'La Montañita Co-op (Quinoa) · Home Garden (Heirloom Tomatoes & Lemon Balm)',
    flavorProfile: 'Fluffy nutty quinoa tossed with sweet high-desert heirloom tomatoes and drenched in creamy, electric-green herb chili sauce.',
    notes: 'Swap part of the lime juice in Aji Verde with homegrown yuzu juice and add a few leaves of lemon balm for a vibrant floral edge.',
    ingredients: [
      { item: 'Quinoa', amount: 1.5, unit: 'cups', metricAmount: 260, metricUnit: 'g' },
      { item: 'Carbon heirloom tomatoes', amount: 2, unit: 'medium', metricAmount: 280, metricUnit: 'g' },
      { item: 'Cherokee Purple heirloom tomatoes', amount: 1, unit: 'medium', metricAmount: 150, metricUnit: 'g' },
      { item: 'Lemon balm', amount: 0.25, unit: 'cup', metricAmount: 10, metricUnit: 'g' },
      { item: 'Garlic', amount: 2, unit: 'cloves', metricAmount: 2, metricUnit: 'cloves' },
      { item: 'Shallots', amount: 1, unit: 'whole', metricAmount: 1, metricUnit: 'whole' },
      { item: 'Olive oil', amount: 3, unit: 'tbsp', metricAmount: 45, metricUnit: 'ml' },
      { item: 'Yuzu citrus', amount: 1, unit: 'whole', metricAmount: 1, metricUnit: 'whole' },
      { item: 'Rice vinegar', amount: 1, unit: 'tbsp', metricAmount: 15, metricUnit: 'ml' },
      { item: 'Jalapeños or serrano chiles', amount: 2, unit: 'whole', metricAmount: 2, metricUnit: 'whole' },
      { item: 'Fresh cilantro', amount: 1, unit: 'cup', metricAmount: 40, metricUnit: 'g' },
      { item: 'Avocado', amount: 1, unit: 'whole', metricAmount: 1, metricUnit: 'whole' }
    ],
    steps: [
      { text: 'Rinse quinoa thoroughly in fine mesh sieve. Simmer with 2.75 cups salted water until tails pop.', timerMinutes: 15 },
      { text: 'Spread cooked quinoa on a tray to cool and stay fluffy.', timerMinutes: 5 },
      { text: 'Blend jalapeños, cilantro, lemon balm, garlic, yuzu juice, rice vinegar, olive oil, and pinch of salt until glossy emerald green.', timerMinutes: 2 },
      { text: 'Dice Carbon and Cherokee Purple heirloom tomatoes and finely mince shallot.', timerMinutes: 4 },
      { text: 'Fold tomatoes, shallots, and sliced avocado into quinoa. Drizzle generously with Aji Verde and serve.', timerMinutes: 0 }
    ]
  },
  {
    id: 'r-blackmiso',
    title: 'Black Miso Ramen',
    cuisine: 'Japanese-Fusion',
    difficulty: 'Advanced',
    spiceLevel: 'High',
    techniques: ['Fermentation', 'Spice Layering', 'Instant Pot'],
    prepTime: 30,
    cookTime: 40,
    servings: 4,
    sourceHint: 'Santa Fe Asian Market (Black miso, noodles) · Home Garden (Yuzu & Ginger)',
    flavorProfile: 'Inky, deeply savory fermented black miso broth crowned with charred aromatics, tingling chili crisp, and bright yuzu finish.',
    notes: 'Never boil miso vigorously! Whisk the black miso into warm tare off the heat so delicate fermented enzymes and aromatics stay intact.',
    ingredients: [
      { item: 'Black miso', amount: 4, unit: 'tbsp', metricAmount: 72, metricUnit: 'g' },
      { item: 'Fermented pastes (Garlic-chili or black bean)', amount: 1, unit: 'tbsp', metricAmount: 16, metricUnit: 'g' },
      { item: 'Gluten-free tamari/soy', amount: 2, unit: 'tbsp', metricAmount: 30, metricUnit: 'ml' },
      { item: 'Chili crisp/oil', amount: 2.5, unit: 'tbsp', metricAmount: 38, metricUnit: 'ml' },
      { item: 'Garlic', amount: 6, unit: 'cloves', metricAmount: 6, metricUnit: 'cloves' },
      { item: 'Ginger', amount: 3, unit: 'tbsp', metricAmount: 30, metricUnit: 'g' },
      { item: 'Shallots', amount: 3, unit: 'whole', metricAmount: 3, metricUnit: 'whole' },
      { item: 'Sichuan peppercorns', amount: 0.5, unit: 'tsp', metricAmount: 2, metricUnit: 'g' },
      { item: 'Yuzu citrus', amount: 1, unit: 'whole', metricAmount: 1, metricUnit: 'whole' },
      { item: 'Vegetable or mushroom broth', amount: 6, unit: 'cups', metricAmount: 1440, metricUnit: 'ml' },
      { item: 'Ramen noodles', amount: 4, unit: 'servings', metricAmount: 4, metricUnit: 'servings' }
    ],
    steps: [
      { text: 'Char halved shallots, ginger coins, and garlic in olive oil until deeply caramelized.', timerMinutes: 8 },
      { text: 'Add broth and simmer (or Instant Pot High Pressure 10 mins) to infuse deep roasted aroma.', timerMinutes: 20 },
      { text: 'Prepare tare by whisking black miso, fermented paste, and tamari with a ladle of hot broth in a bowl.', timerMinutes: 3 },
      { text: 'Cook ramen noodles until springy al dente.', timerMinutes: 3 },
      { text: 'Strain broth into bowls over the black miso tare, swirl to dissolve, add noodles, chili crisp/oil, crushed Sichuan peppercorns, and fresh yuzu zest.', timerMinutes: 0 }
    ]
  },
  {
    id: 'r-dal',
    title: 'Anti-Inflammatory Heirloom Carrot & Lentil Dal',
    cuisine: 'Southern Indian',
    difficulty: 'Moderate-Easy',
    spiceLevel: 'Medium',
    techniques: ['Vegetable-Forward', 'Spice Layering', 'Instant Pot'],
    prepTime: 15,
    cookTime: 25,
    servings: 6,
    sourceHint: 'La Montañita Co-op (Lentils, Carrots) · Home Garden (Heirloom Tomatoes, Lemongrass)',
    flavorProfile: 'Golden, comforting red lentil & sweet heirloom carrot stew lifted by sizzling cumin-turmeric tadka and juicy high-desert tomatoes.',
    notes: 'A little olive oil and black pepper in the final tadka boost curcumin absorption from the turmeric.',
    ingredients: [
      { item: 'Red lentils (rinsed)', amount: 1.5, unit: 'cups', metricAmount: 290, metricUnit: 'g' },
      { item: 'Heirloom carrots, diced', amount: 3, unit: 'cups', metricAmount: 380, metricUnit: 'g' },
      { item: 'Roma heirloom tomatoes', amount: 2, unit: 'whole', metricAmount: 220, metricUnit: 'g' },
      { item: 'Turmeric', amount: 2, unit: 'tsp', metricAmount: 6, metricUnit: 'g' },
      { item: 'Whole cumin', amount: 1.5, unit: 'tsp', metricAmount: 4, metricUnit: 'g' },
      { item: 'Coriander', amount: 1.5, unit: 'tsp', metricAmount: 4, metricUnit: 'g' },
      { item: 'Ginger', amount: 2, unit: 'tbsp', metricAmount: 20, metricUnit: 'g' },
      { item: 'Garlic', amount: 4, unit: 'cloves', metricAmount: 4, metricUnit: 'cloves' },
      { item: 'Olive oil', amount: 3, unit: 'tbsp', metricAmount: 45, metricUnit: 'ml' },
      { item: 'Lemongrass', amount: 1, unit: 'stalk', metricAmount: 1, metricUnit: 'stalk' },
      { item: 'Vegetable broth or water', amount: 5, unit: 'cups', metricAmount: 1200, metricUnit: 'ml' }
    ],
    steps: [
      { text: 'Combine lentils, heirloom carrots, diced Roma tomatoes, bruised lemongrass stalk, turmeric, and broth in a pot or Instant Pot.', timerMinutes: 2 },
      { text: 'Simmer uncovered until lentils dissolve creamy (or Instant Pot High Pressure for 8 minutes).', timerMinutes: 18 },
      { text: 'Remove lemongrass stalk and whisk dal lightly for a velvety texture.', timerMinutes: 2 },
      { text: 'Make tadka: heat olive oil in a small skillet, sizzle whole cumin, coriander, ginger, and garlic until fragrant and golden.', timerMinutes: 3 },
      { text: 'Pour sizzling aromatic tadka directly over the warm dal right before serving.', timerMinutes: 0 }
    ]
  }
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function normalizeText(str) {
  return (str || '').toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
}

function compressImageFile(file, maxWidth = 800, quality = 0.72) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(ev.target.result);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function calculatePantryMatch(recipe, pantryItems) {
  const inStockNames = pantryItems
    .filter((p) => p.inStock)
    .map((p) => normalizeText(p.name));

  let matchedCount = 0;
  const details = recipe.ingredients.map((ing) => {
    const ingNorm = normalizeText(ing.item);
    const isFreshlyGroundSpice = /\bfreshly\s+(ground|cracked)\b/i.test(ing.item || '');
    const expectsFreshOrPrep = !isFreshlyGroundSpice && /\b(fresh|chopped|grated|minced|sliced|peeled|julienned|diced)\b/i.test(ing.item || '');
    const isGarlicOrOnion = /\b(garlic|onions?)\b/i.test(ingNorm);
    const explicitlyPowdered = /\b(powder|powdered|granulated)\b/i.test(ingNorm);
    const isBellOrFreshPepper = /\b(bell\s+peppers?|sweet\s+peppers?|red\s+peppers?|green\s+peppers?|yellow\s+peppers?|orange\s+peppers?|mini\s+peppers?|capsicum|poblano|jalapeno|serrano|habanero)s?\b/i.test(ingNorm);
    const matchedItem = pantryItems.find((p) => {
      if (!p.inStock) return false;
      const stockName = normalizeText(p.name);
      if (!stockName) return false;
      // Allow exact or direct spice matches like "white pepper" -> "white pepper"
      const isDirectPepperSpice = /\b(white|black|green|pink|sichuan|cayenne)\s+peppers?\b/i.test(ingNorm) &&
        /\b(white|black|green|pink|sichuan|cayenne)\s+peppers?\b/i.test(stockName);
      if (isDirectPepperSpice && (ingNorm.includes(stockName) || stockName.includes(ingNorm))) {
        return true;
      }
      // Allow direct salt matches (e.g., "salt", "kosher salt", "sea salt", "flaky salt")
      const isDirectSalt = /\bsalt\b/i.test(ingNorm) && /\bsalt\b/i.test(stockName);
      if (isDirectSalt) {
        return true;
      }
      // Keep all grain forms strictly distinct: vinegar/acid, flour/powder/ground, milk, and whole/grain
      const grainList = ['rice', 'oat', 'wheat', 'barley', 'corn', 'rye', 'spelt', 'quinoa', 'millet', 'sorghum', 'buckwheat', 'farro', 'bulgur', 'couscous', 'amaranth', 'teff', 'kamut', 'malt'];
      const sharedGrain = grainList.find((g) => new RegExp(`\\b${g}s?\\b`, 'i').test(ingNorm) && new RegExp(`\\b${g}s?\\b`, 'i').test(stockName));
      if (sharedGrain) {
        const ingIsVinegar = /\bvinegar\b/i.test(ingNorm);
        const stockIsVinegar = /\bvinegar\b/i.test(stockName) || p.form === 'Vinegar / Acid';
        if (ingIsVinegar !== stockIsVinegar) return false;

        const ingIsFlourOrPowder = /\b(flour|powder|powdered|ground|meal|starch)\b/i.test(ingNorm);
        const stockIsFlourOrPowder = /\b(flour|powder|powdered|ground|meal|starch)\b/i.test(stockName) || p.form === 'Powdered / Ground' || p.form === 'Grain / Flour';
        if (ingIsFlourOrPowder !== stockIsFlourOrPowder) return false;

        const ingIsMilk = /\bmilk\b/i.test(ingNorm);
        const stockIsMilk = /\bmilk\b/i.test(stockName) || p.form === 'Liquid / Broth' || p.form === 'Dairy / Refrigerated';
        if (ingIsMilk !== stockIsMilk) return false;

        if (sharedGrain === 'rice') {
          const ingIsGlutinous = /\b(glutinous|sticky|sweet|mochi)\s+rice\b/i.test(ingNorm);
          const stockIsGlutinous = /\b(glutinous|sticky|sweet|mochi)\s+rice\b/i.test(stockName);
          if (ingIsGlutinous !== stockIsGlutinous) return false;
        }
      }
      if (expectsFreshOrPrep && p.form === 'Powdered / Ground') return false;
      if (isGarlicOrOnion && !explicitlyPowdered && p.form === 'Powdered / Ground') return false;
      if (
        isBellOrFreshPepper &&
        (stockName.includes('peppercorn') ||
          p.form === 'Whole / Dried' ||
          p.form === 'Powdered / Ground' ||
          /\b(black\s+)?peppers?\b|\bwhite\s+peppers?\b|\bred\s+peppers?\b/.test(stockName))
      ) {
        return false;
      }
      if (ingNorm.includes(stockName) || stockName.includes(ingNorm)) return true;
      const stockWords = stockName.split(' ').filter((w) => w.length > 3);
      return stockWords.some((w) => {
        if (w.startsWith('pepper') && isBellOrFreshPepper) return false;
        if (sharedGrain && (w.startsWith(sharedGrain))) return false;
        return (
          ingNorm.includes(w) &&
          ['tomato', 'tomatoes', 'pepper', 'salt', 'miso', 'cumin', 'garlic', 'ginger', 'shallot', 'yuzu', 'galangal', 'lemongrass', 'kaffir', 'turmeric', 'coriander', 'tamari', 'quinoa', 'rice', 'olive', 'vinegar', 'chili', 'fish'].some((k) => w.startsWith(k))
        );
      });
    });
    const isMatched = !!matchedItem;
    if (isMatched) matchedCount++;
    return {
      ...ing,
      inStock: isMatched,
      pantryForm: matchedItem?.form && matchedItem.form !== 'Unspecified' ? matchedItem.form : null
    };
  });

  const percentage = recipe.ingredients.length
    ? Math.round((matchedCount / recipe.ingredients.length) * 100)
    : 0;

  return { percentage, matchedCount, total: recipe.ingredients.length, details };
}

function formatAmount(num) {
  if (typeof num !== 'number' || isNaN(num)) return num;
  if (Number.isInteger(num)) return num.toString();
  const rounded = Math.round(num * 100) / 100;
  if (Math.abs(rounded - 0.25) < 0.03) return '¼';
  if (Math.abs(rounded - 0.5) < 0.03) return '½';
  if (Math.abs(rounded - 0.75) < 0.03) return '¾';
  if (Math.abs(rounded - 0.33) < 0.03) return '⅓';
  if (Math.abs(rounded - 0.67) < 0.03) return '⅔';
  return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(1).replace(/\.0$/, '');
}

function parseRawRecipeText(rawText) {
  const lines = rawText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (!lines.length) {
    return { title: '', ingredients: [], steps: [] };
  }

  let title = lines[0].replace(/^#+\s*/, '');
  const ingredients = [];
  const steps = [];
  let mode = 'auto';

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const lower = line.toLowerCase();
    if (lower.startsWith('ingredient')) {
      mode = 'ingredients';
      continue;
    }
    if (lower.startsWith('instruction') || lower.startsWith('step') || lower.startsWith('direction') || lower.startsWith('method')) {
      mode = 'steps';
      continue;
    }

    const cleaned = line.replace(/^[-*•\d.)]+\s*/, '');
    if (mode === 'ingredients') {
      const match = cleaned.match(/^([\d./]+)\s*(tbsp|tsp|cup|cups|lb|oz|g|ml|cloves|stalks|whole|leaves)?\s*(.*)$/i);
      if (match) {
        const amt = parseFloat(match[1]) || 1;
        ingredients.push({
          item: match[3] || cleaned,
          amount: amt,
          unit: match[2] || '',
          metricAmount: amt,
          metricUnit: match[2] || ''
        });
      } else {
        ingredients.push({ item: cleaned, amount: 1, unit: '', metricAmount: 1, metricUnit: '' });
      }
    } else if (mode === 'steps') {
      const minMatch = cleaned.match(/(\d+)\s*(min|minute|minutes)/i);
      steps.push({ text: cleaned, timerMinutes: minMatch ? parseInt(minMatch[1], 10) : 0 });
    } else {
      if (cleaned.length < 48 && /\d/.test(cleaned)) {
        ingredients.push({ item: cleaned, amount: 1, unit: '', metricAmount: 1, metricUnit: '' });
      } else {
        const minMatch = cleaned.match(/(\d+)\s*(min|minute|minutes)/i);
        steps.push({ text: cleaned, timerMinutes: minMatch ? parseInt(minMatch[1], 10) : 0 });
      }
    }
  }

  return { title, ingredients, steps };
}

// ============================================================================
// SUB-COMPONENT: STEP TIMER
// ============================================================================
function StepTimer({ defaultMinutes }) {
  const [secondsLeft, setSecondsLeft] = useState(defaultMinutes * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, secondsLeft]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const isDone = secondsLeft === 0;

  return (
    <div className="inline-flex items-center gap-1.5 mt-2 bg-stone-100 border border-stone-200 rounded-full px-2.5 py-1 text-xs font-medium text-stone-800">
      <Clock className="w-3.5 h-3.5 text-[#B85C38]" />
      <span className={`font-mono tabular-nums ${isDone ? 'text-emerald-700 font-bold' : ''}`}>
        {isDone ? 'Done!' : `${mins}:${secs.toString().padStart(2, '0')}`}
      </span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (isDone) setSecondsLeft(defaultMinutes * 60);
          setRunning((r) => !r);
        }}
        className="p-1 rounded-full hover:bg-stone-200 text-[#B85C38] transition"
        title={running ? 'Pause timer' : 'Start timer'}
      >
        {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setRunning(false);
          setSecondsLeft(defaultMinutes * 60);
        }}
        className="p-1 rounded-full hover:bg-stone-200 text-stone-500 transition"
        title="Reset timer"
      >
        <RotateCcw className="w-3 h-3" />
      </button>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [recipes, setRecipes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RECIPES);
      return saved ? JSON.parse(saved) : INITIAL_RECIPES;
    } catch {
      return INITIAL_RECIPES;
    }
  });

  const [pantry, setPantry] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PANTRY);
      return saved ? JSON.parse(saved) : INITIAL_PANTRY;
    } catch {
      return INITIAL_PANTRY;
    }
  });

  const [activeTab, setActiveTab] = useState('recipes');
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  const [multiplier, setMultiplier] = useState(1);
  const [unitSystem, setUnitSystem] = useState('US');
  const [checkedIngredients, setCheckedIngredients] = useState({});

  const [searchQuery, setSearchQuery] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('All');
  const [mealTypeFilter, setMealTypeFilter] = useState('All');
  const [spiceFilter, setSpiceFilter] = useState('All');
  const [techniqueFilter, setTechniqueFilter] = useState('All');
  const [highMatchOnly, setHighMatchOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  const [pantrySourceFilter, setPantrySourceFilter] = useState('All');
  const [pantrySearchQuery, setPantrySearchQuery] = useState('');
  const [convValue, setConvValue] = useState('1');
  const [convType, setConvType] = useState('wet');
  const [convFrom, setConvFrom] = useState('cup');
  const [convTo, setConvTo] = useState('ml');
  const [shoppingRecipeId, setShoppingRecipeId] = useState('');
  const [checkedShoppingItems, setCheckedShoppingItems] = useState({});
  const [newPantryName, setNewPantryName] = useState('');
  const [newPantryCat, setNewPantryCat] = useState('Pantry & Spice Rack');
  const [newPantrySource, setNewPantrySource] = useState('Home Garden');
  const [newPantryForm, setNewPantryForm] = useState('Unspecified');
  const [customPantrySource, setCustomPantrySource] = useState('');
  const [showSpiceScanner, setShowSpiceScanner] = useState(false);

  const [showScanModal, setShowScanModal] = useState(false);
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(recipes));
    } catch (e) {
      console.error('Failed saving recipes', e);
    }
  }, [recipes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PANTRY, JSON.stringify(pantry));
    } catch (e) {
      console.error('Failed saving pantry', e);
    }
  }, [pantry]);

  const recipesWithMatch = useMemo(() => {
    return recipes.map((r) => ({
      ...r,
      match: calculatePantryMatch(r, pantry)
    }));
  }, [recipes, pantry]);

  const availableCuisines = useMemo(() => {
    const custom = recipes
      .map((r) => r.cuisine)
      .filter((c) => c && !CUISINES.includes(c));
    const uniqueCustom = Array.from(new Set(custom)).sort();
    return [...CUISINES.filter((c) => c !== 'Other'), ...uniqueCustom];
  }, [recipes]);

  const filteredRecipes = useMemo(() => {
    const list = recipesWithMatch.filter((r) => {
      if (cuisineFilter !== 'All' && r.cuisine !== cuisineFilter) return false;
      if (mealTypeFilter !== 'All' && (r.mealType || 'Dinner') !== mealTypeFilter) return false;
      if (spiceFilter !== 'All' && r.spiceLevel !== spiceFilter) return false;
      if (techniqueFilter !== 'All' && !r.techniques.includes(techniqueFilter)) return false;
      if (highMatchOnly && r.match.percentage < 65) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const inTitle = r.title.toLowerCase().includes(q);
        const inCuisine = r.cuisine.toLowerCase().includes(q);
        const inTech = r.techniques.some((t) => t.toLowerCase().includes(q));
        const inIng = r.ingredients.some((i) => i.item.toLowerCase().includes(q));
        if (!inTitle && !inCuisine && !inTech && !inIng) return false;
      }
      return true;
    });
    if (sortBy === 'match') {
      return [...list].sort((a, b) => b.match.percentage - a.match.percentage);
    }
    if (sortBy === 'time') {
      const getTotal = (r) =>
        r.totalTimeOverride
          ? r.totalTimeOverride
          : (r.prepTime || 0) + (r.cookTime || 0) + (r.techniqueTime || 0);
      return [...list].sort((a, b) => getTotal(a) - getTotal(b));
    }
    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [recipesWithMatch, cuisineFilter, mealTypeFilter, spiceFilter, techniqueFilter, highMatchOnly, searchQuery, sortBy]);

  const selectedRecipe = useMemo(() => {
    return recipesWithMatch.find((r) => r.id === selectedRecipeId) || null;
  }, [recipesWithMatch, selectedRecipeId]);

  const handleDeleteRecipe = (id) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
    setSelectedRecipeId(null);
    showToast('Recipe deleted', 'info');
  };

  const togglePantryItem = (id) => {
    setPantry((prev) =>
      prev.map((item) => (item.id === id ? { ...item, inStock: !item.inStock } : item))
    );
  };

  const addPantryItem = (e) => {
    e.preventDefault();
    if (!newPantryName.trim()) return;
    const finalSource =
      newPantrySource === 'Other'
        ? customPantrySource.trim() || 'Other Vendor'
        : newPantrySource;
    const item = {
      id: `p-${Date.now()}`,
      name: newPantryName.trim(),
      category: newPantryCat,
      inStock: true,
      source: finalSource,
      form: newPantryForm,
      note: 'Custom kitchen staple'
    };
    setPantry((prev) => [item, ...prev]);
    setPantrySourceFilter('All');
    setPantrySearchQuery('');
    setNewPantryName('');
    setNewPantryForm('Unspecified');
    setCustomPantrySource('');
    showToast(`Added "${item.name}" to ${item.category}`);
  };

  const handleBulkAddSpices = (detectedItems) => {
    let addedCount = 0;
    let restockedCount = 0;

    setPantry((prev) => {
      const updated = [...prev];
      detectedItems.forEach(({ name, source, note, category, image }) => {
        const norm = normalizeText(name);
        const existingIdx = updated.findIndex(
          (p) => normalizeText(p.name) === norm || normalizeText(p.name).includes(norm)
        );
        if (existingIdx >= 0) {
          if (!updated[existingIdx].inStock || (image && !updated[existingIdx].image)) {
            updated[existingIdx] = {
              ...updated[existingIdx],
              inStock: true,
              image: updated[existingIdx].image || image || ''
            };
            restockedCount++;
          }
        } else {
          updated.unshift({
            id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name,
            category: category || 'Spices & Seasonings',
            inStock: true,
            source: source || 'Santa Fe Asian Market',
            note: note || 'Scanned via pantry camera',
            image: image || ''
          });
          addedCount++;
        }
      });
      return updated;
    });

    setShowSpiceScanner(false);
    showToast(`Scan complete: ${addedCount} added, ${restockedCount} restocked`);
  };

  const deletePantryItem = (id) => {
    setPantry((prev) => prev.filter((item) => item.id !== id));
    showToast('Item removed from inventory', 'info');
  };

  const updatePantryCategory = (id, newCategory) => {
    setPantry((prev) =>
      prev.map((item) => (item.id === id ? { ...item, category: newCategory } : item))
    );
    showToast(`Moved to ${newCategory}`);
  };

  const updatePantryForm = (id, newForm) => {
    setPantry((prev) =>
      prev.map((item) => (item.id === id ? { ...item, form: newForm } : item))
    );
    showToast(newForm === 'Unspecified' ? 'Form cleared' : `Marked as ${newForm}`);
  };

  const quickAddToPantry = (ingredientName) => {
    const cleanName = (ingredientName || '').trim();
    if (!cleanName) return;
    const norm = normalizeText(cleanName);
    const existing = pantry.find((p) => normalizeText(p.name) === norm);
    if (existing) {
      if (!existing.inStock) {
        setPantry((prev) =>
          prev.map((p) => (p.id === existing.id ? { ...p, inStock: true } : p))
        );
      }
      showToast(`Marked "${existing.name}" in stock`);
      return;
    }
    const newItem = {
      id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      category: 'Pantry & Spice Rack',
      inStock: true,
      source: 'Home Kitchen',
      form: 'Unspecified',
      note: 'Quick-added from recipe'
    };
    setPantry((prev) => [newItem, ...prev]);
    showToast(`Added "${cleanName}" to Pantry`);
  };

  const handleExportJSON = () => {
    const payload = {
      app: 'High Desert Kitchen',
      exportedAt: new Date().toISOString(),
      recipes,
      pantry
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `high-desert-kitchen-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed.recipes)) setRecipes(parsed.recipes);
        if (Array.isArray(parsed.pantry)) setPantry(parsed.pantry);
        showToast('Kitchen backup restored successfully');
        setShowSettingsModal(false);
      } catch {
        showToast('Invalid JSON backup file', 'error');
      }
    };
    reader.readAsText(file);
  };

  const updateRecipeNotes = (recipeId, newNote) => {
    setRecipes((prev) =>
      prev.map((r) => (r.id === recipeId ? { ...r, notes: newNote } : r))
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2A2622] font-sans selection:bg-[#B85C38]/20">
      <header className="sticky top-0 z-30 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#E6DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div
            onClick={() => {
              setActiveTab('recipes');
              setSelectedRecipeId(null);
            }}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#B85C38] text-[#FAF6F0] flex items-center justify-center shadow-sm group-hover:scale-105 transition">
              <ChefHat className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#2A2622] leading-tight">
                High Desert Kitchen
              </h1>
              <p className="text-[11px] uppercase tracking-widest text-[#6B705C] font-semibold flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Santa Fe · Global Pantry
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center bg-[#EFE8DC] p-1 rounded-xl border border-[#E2D7C5]">
            {[
              { id: 'recipes', label: 'Recipes', icon: BookOpen },
              { id: 'pantry', label: 'Staples & Garden', icon: Sprout },
              { id: 'ready', label: 'Ready to Cook', icon: CheckCircle2 },
              { id: 'tools', label: 'Convert & List', icon: Scale }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  setSelectedRecipeId(null);
                }}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition ${
                  activeTab === id
                    ? 'bg-[#FAF6F0] text-[#B85C38] shadow-sm'
                    : 'text-[#5A534A] hover:text-[#2A2622]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowScanModal(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium bg-[#4F5D3F] text-[#FAF6F0] hover:bg-[#3F4B32] shadow-sm transition"
              title="Scan or Import Recipe"
            >
              <Camera className="w-4 h-4" />
              <span className="hidden lg:inline">Scan / Import</span>
            </button>
            <button
              onClick={() => setShowRecordModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium bg-[#B85C38] text-[#FAF6F0] hover:bg-[#9E4B2B] shadow-sm transition"
              title="Record New Recipe"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Record Recipe</span>
            </button>
            <button
              onClick={() => setShowSettingsModal(true)}
              className="p-2 rounded-xl border border-[#DFD5C5] bg-white/70 hover:bg-white text-[#5A534A] transition"
              title="Backup & Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex md:hidden border-t border-[#E6DDD1] bg-[#F5EFE6]">
          {[
            { id: 'recipes', label: 'Recipes', icon: BookOpen },
            { id: 'pantry', label: 'Pantry', icon: Sprout },
            { id: 'ready', label: 'Ready', icon: CheckCircle2 },
            { id: 'tools', label: 'Convert', icon: Scale }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => {
                setActiveTab(id);
                setSelectedRecipeId(null);
              }}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold transition ${
                activeTab === id
                  ? 'text-[#B85C38] border-b-2 border-[#B85C38] bg-[#FAF6F0]'
                  : 'text-[#6B6257]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'recipes' && !selectedRecipe && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#3F4B32] via-[#4F5D3F] to-[#6B705C] rounded-2xl p-6 text-[#FAF6F0] shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  {pantry.filter((p) => p.inStock).length} staples & garden items in stock
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                  What are we cooking
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setShowScanModal(true)}
                  className="inline-flex sm:hidden items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-sm font-medium transition"
                >
                  <Camera className="w-4 h-4" /> Scan Recipe
                </button>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search dishes, spices, techniques..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF6F0] text-[#2A2622] placeholder-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300 shadow-inner"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white/80 border border-[#E5DCCB] rounded-2xl p-4 space-y-3 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6B6257] flex items-center gap-1 mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Filters:
                </span>
                <select
                  value={cuisineFilter}
                  onChange={(e) => setCuisineFilter(e.target.value)}
                  className="text-xs font-medium bg-[#FAF6F0] border border-[#DFD5C5] rounded-lg px-3 py-1.5 text-[#2A2622] focus:outline-none focus:border-[#B85C38]"
                >
                  {availableCuisines.map((c) => (
                    <option key={c} value={c}>
                      {c === 'All' ? 'All Cuisines' : c}
                    </option>
                  ))}
                </select>

                <select
                  value={mealTypeFilter}
                  onChange={(e) => setMealTypeFilter(e.target.value)}
                  className="text-xs font-medium bg-[#FAF6F0] border border-[#DFD5C5] rounded-lg px-3 py-1.5 text-[#2A2622] focus:outline-none focus:border-[#B85C38]"
                >
                  {MEAL_TYPES.map((m) => (
                    <option key={m} value={m}>
                      {m === 'All' ? 'All Meal Types' : m}
                    </option>
                  ))}
                </select>

                <select
                  value={spiceFilter}
                  onChange={(e) => setSpiceFilter(e.target.value)}
                  className="text-xs font-medium bg-[#FAF6F0] border border-[#DFD5C5] rounded-lg px-3 py-1.5 text-[#2A2622] focus:outline-none focus:border-[#B85C38]"
                >
                  {SPICE_LEVELS.map((s) => (
                    <option key={s} value={s}>
                      {s === 'All' ? 'All Spice Levels' : `${s} Spice`}
                    </option>
                  ))}
                </select>

                <select
                  value={techniqueFilter}
                  onChange={(e) => setTechniqueFilter(e.target.value)}
                  className="text-xs font-medium bg-[#FAF6F0] border border-[#DFD5C5] rounded-lg px-3 py-1.5 text-[#2A2622] focus:outline-none focus:border-[#B85C38]"
                >
                  <option value="All">All Techniques</option>
                  {TECHNIQUES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs font-medium bg-[#FAF6F0] border border-[#DFD5C5] rounded-lg px-3 py-1.5 text-[#2A2622] focus:outline-none focus:border-[#B85C38]"
                >
                  <option value="default">Sort: Default</option>
                  <option value="match">Sort: Highest Match %</option>
                  <option value="time">Sort: Quickest Time</option>
                  <option value="az">Sort: A–Z</option>
                </select>

                <button
                  onClick={() => setHighMatchOnly((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition ${
                    highMatchOnly
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-[#FAF6F0] text-[#4F5D3F] border-[#DFD5C5] hover:border-[#4F5D3F]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Can Make Now (≥65% Match)
                </button>

                {(cuisineFilter !== 'All' || mealTypeFilter !== 'All' || spiceFilter !== 'All' || techniqueFilter !== 'All' || highMatchOnly || searchQuery) && (
                  <button
                    onClick={() => {
                      setCuisineFilter('All');
                      setMealTypeFilter('All');
                      setSpiceFilter('All');
                      setTechniqueFilter('All');
                      setHighMatchOnly(false);
                      setSearchQuery('');
                    }}
                    className="text-xs text-[#B85C38] hover:underline font-medium ml-auto"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {filteredRecipes.length === 0 ? (
              <div className="text-center py-16 bg-white/60 rounded-2xl border border-dashed border-[#D8CCB8]">
                <UtensilsCrossed className="w-10 h-10 text-[#B85C38]/50 mx-auto mb-3" />
                <h3 className="font-serif text-lg font-semibold text-[#2A2622]">No matching recipes</h3>
                <p className="text-sm text-[#6B6257] mt-1">
                  Try loosening your filters or record a new dish with the button above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredRecipes.map((recipe) => {
                  const pct = recipe.match.percentage;
                  const matchColor =
                    pct >= 75
                      ? 'text-emerald-800 bg-emerald-50 border-emerald-200'
                      : pct >= 50
                      ? 'text-amber-800 bg-amber-50 border-amber-200'
                      : 'text-stone-700 bg-stone-100 border-stone-200';

                  return (
                    <article
                      key={recipe.id}
                      onClick={() => {
                        setSelectedRecipeId(recipe.id);
                        setMultiplier(1);
                        setCheckedIngredients({});
                      }}
                      className="group bg-white rounded-2xl border border-[#E6DDD1] hover:border-[#B85C38]/60 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col overflow-hidden"
                    >
                      {recipe.image ? (
                        <div className="h-40 w-full overflow-hidden bg-[#EFE8DC]">
                          <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                        </div>
                      ) : (
                        <div className="h-1.5 w-full bg-gradient-to-r from-[#B85C38] via-[#D48C46] to-[#4F5D3F]" />
                      )}
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2 mb-2.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B705C]">
                            {recipe.cuisine}
                          </span>
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${matchColor}`}>
                            {pct}% Pantry Match
                          </span>
                        </div>

                        <h3 className="font-serif text-lg font-bold text-[#2A2622] group-hover:text-[#B85C38] transition leading-snug mb-2">
                          {recipe.title}
                        </h3>

                        <p className="text-xs text-[#6B6257] line-clamp-2 mb-4">
                          {recipe.flavorProfile}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
                          {recipe.techniques.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#F4ECE1] text-[#5A534A]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-[#EFE8DC] flex items-center justify-between text-xs text-[#5A534A]">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#B85C38]" />
                              {recipe.totalTimeOverride ? recipe.totalTimeOverride : (recipe.prepTime || 0) + (recipe.cookTime || 0) + (recipe.techniqueTime || 0)}m
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Flame
                                className={`w-3.5 h-3.5 ${
                                  recipe.spiceLevel === 'High'
                                    ? 'text-red-600'
                                    : recipe.spiceLevel === 'Medium'
                                    ? 'text-amber-600'
                                    : 'text-emerald-600'
                                }`}
                              />
                              {recipe.spiceLevel}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#4F5D3F] group-hover:translate-x-0.5 transition">
                            Cook <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'recipes' && selectedRecipe && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedRecipeId(null)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A534A] hover:text-[#B85C38] transition"
              >
                <ArrowLeft className="w-4 h-4" /> Back to recipes
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setEditingRecipe(selectedRecipe);
                    setShowRecordModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#DFD5C5] bg-white text-[#5A534A] hover:text-[#B85C38] hover:border-[#B85C38] transition"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={() => handleDeleteRecipe(selectedRecipe.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#E6DDD1] p-6 sm:p-8 shadow-sm space-y-4">
              {selectedRecipe.image && (
                <div className="w-full h-56 sm:h-72 rounded-xl overflow-hidden bg-[#EFE8DC] -mt-1">
                  <img
                    src={selectedRecipe.image}
                    alt={selectedRecipe.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6B705C]">
                  {selectedRecipe.cuisine}
                </span>
                <span className="text-stone-300">·</span>
                <span className="text-xs font-medium text-[#5A534A]">{selectedRecipe.difficulty}</span>
                <span className="text-stone-300">·</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5A534A]">
                  <Clock className="w-3.5 h-3.5 text-[#B85C38]" />
                  {selectedRecipe.totalTimeOverride ? selectedRecipe.totalTimeOverride : (selectedRecipe.prepTime || 0) + (selectedRecipe.cookTime || 0) + (selectedRecipe.techniqueTime || 0)} min total
                  {(selectedRecipe.prepTime > 0 || selectedRecipe.cookTime > 0 || selectedRecipe.techniqueTime > 0) && (
                    <span className="text-[#6B6257]">
                      {' '}({[
                        selectedRecipe.prepTime > 0 ? `${selectedRecipe.prepTime}m prep` : null,
                        selectedRecipe.cookTime > 0 ? `${selectedRecipe.cookTime}m cook` : null,
                        selectedRecipe.techniqueTime > 0 ? `${selectedRecipe.techniqueTime}m ${selectedRecipe.techniqueTimeLabel || 'technique'}` : null
                      ].filter(Boolean).join(' · ')})
                    </span>
                  )}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2A2622]">
                {selectedRecipe.title}
              </h2>
              <p className="text-sm text-[#5A534A] leading-relaxed">
                {selectedRecipe.flavorProfile}
              </p>
              {selectedRecipe.sourceHint && (() => {
                const urlMatch = selectedRecipe.sourceHint.match(/(https?:\/\/[^\s]+)/);
                if (urlMatch) {
                  const href = urlMatch[1];
                  const prefix = selectedRecipe.sourceHint.replace(href, '').trim();
                  return (
                    <p className="text-xs text-[#6B705C] font-medium flex items-center gap-1.5 flex-wrap">
                      <Link2 className="w-3.5 h-3.5 shrink-0" />
                      {prefix && <span>{prefix}</span>}
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#B85C38] underline hover:text-[#9E4B2B] break-all"
                      >
                        {href}
                      </a>
                    </p>
                  );
                }
                return (
                  <p className="text-xs text-[#6B705C] font-medium flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {selectedRecipe.sourceHint}
                  </p>
                );
              })()}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-white rounded-2xl border border-[#E6DDD1] p-5 sm:p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-bold text-[#2A2622]">Ingredients</h3>
                    <button
                      type="button"
                      onClick={() => setUnitSystem((u) => (u === 'US' ? 'Metric' : 'US'))}
                      className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#EFE8DC] text-[#5A534A] hover:text-[#2A2622] transition"
                    >
                      {unitSystem === 'US' ? 'US → Metric' : 'Metric → US'}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF6F0] p-2.5 rounded-xl border border-[#E6DDD1]">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[#5A534A]">Servings:</span>
                      <div className="inline-flex items-center bg-white border border-[#DFD5C5] rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() => {
                            const current = Math.max(1, Math.round(selectedRecipe.servings * multiplier));
                            const next = Math.max(1, current - 1);
                            setMultiplier(next / selectedRecipe.servings);
                          }}
                          className="px-2 py-1 text-xs font-bold text-[#5A534A] hover:bg-[#EFE8DC] transition"
                          title="Decrease servings"
                        >
                          −
                        </button>
                        <span className="px-2.5 py-1 text-xs font-bold text-[#2A2622] tabular-nums min-w-[2rem] text-center">
                          {formatAmount(selectedRecipe.servings * multiplier)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const current = Math.max(1, Math.round(selectedRecipe.servings * multiplier));
                            const next = current + 1;
                            setMultiplier(next / selectedRecipe.servings);
                          }}
                          className="px-2 py-1 text-xs font-bold text-[#5A534A] hover:bg-[#EFE8DC] transition"
                          title="Increase servings"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[0.5, 1, 2, 4].map((m) => (
                        <button
                          key={m}
                          onClick={() => setMultiplier(m)}
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg transition ${
                            multiplier === m
                              ? 'bg-[#B85C38] text-white'
                              : 'text-[#5A534A] hover:bg-[#E8DEC8]'
                          }`}
                        >
                          {m}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <ul className="divide-y divide-[#F0E8DC]">
                    {selectedRecipe.match.details.map((ing, idx) => {
                      const isChecked = !!checkedIngredients[idx];
                      const rawAmt = unitSystem === 'US' ? ing.amount : (ing.metricAmount ?? ing.amount);
                      const unitLabel = unitSystem === 'US' ? ing.unit : (ing.metricUnit ?? ing.unit);
                      const itemAlreadyHasQty = /^\s*[\d¼½¾⅓⅔]/.test(ing.item || '');
                      const showAmountBadge =
                        !itemAlreadyHasQty && rawAmt !== null && rawAmt !== undefined && rawAmt !== '';
                      return (
                        <li
                          key={idx}
                          onClick={() =>
                            setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className="py-2.5 flex items-start gap-3 cursor-pointer group"
                        >
                          {isChecked ? (
                            <CheckCircle2 className="w-4 h-4 text-[#4F5D3F] mt-0.5 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-stone-300 group-hover:text-[#B85C38] mt-0.5 shrink-0" />
                          )}
                          <div className={`flex-1 text-sm ${isChecked ? 'line-through text-stone-400' : 'text-[#2A2622]'}`}>
                            {showAmountBadge && (
                              <>
                                <span className="font-semibold text-[#B85C38]">
                                  {formatAmount(rawAmt * multiplier)} {unitLabel}
                                </span>{' '}
                              </>
                            )}
                            {ing.item}
                          </div>
                          {ing.inStock && (
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded shrink-0 ${
                                ing.pantryForm === 'Fresh'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : ing.pantryForm === 'Powdered / Ground'
                                  ? 'bg-orange-100 text-orange-800'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}
                            >
                              {ing.pantryForm
                                ? `In Pantry · ${
                                    ing.pantryForm === 'Powdered / Ground'
                                      ? 'Powdered'
                                      : ing.pantryForm === 'Whole / Dried'
                                      ? 'Whole/Dried'
                                      : ing.pantryForm
                                  }`
                                : 'In Pantry'}
                            </span>
                          )}
                          {!ing.inStock && (
                            <div className="flex items-center gap-1 shrink-0">
                              <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                                Need
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  quickAddToPantry(ing.item);
                                }}
                                title="Add this ingredient to your pantry"
                                className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#4F5D3F] text-white hover:bg-[#3F4B32] transition"
                              >
                                + Pantry
                              </button>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="bg-[#F5EFE6] rounded-2xl border border-[#E2D7C5] p-5 space-y-2">
                  <h4 className="font-serif text-base font-bold text-[#2A2622] flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-[#B85C38]" /> Cook's Notes & Tweaks
                  </h4>
                  <textarea
                    value={selectedRecipe.notes || ''}
                    onChange={(e) => updateRecipeNotes(selectedRecipe.id, e.target.value)}
                    rows={3}
                    placeholder="Add tasting notes, altitude adjustments, or spice swaps..."
                    className="w-full rounded-xl bg-white/80 border border-[#DFD5C5] p-3 text-sm text-[#2A2622] focus:outline-none focus:border-[#B85C38]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white rounded-2xl border border-[#E6DDD1] p-5 sm:p-7 shadow-sm space-y-5">
                  <h3 className="font-serif text-xl font-bold text-[#2A2622]">Step-by-Step Method</h3>
                  <ol className="space-y-5">
                    {selectedRecipe.steps.map((step, idx) => (
                      <li key={idx} className="flex gap-4">
                        <div className="w-7 h-7 rounded-full bg-[#B85C38]/10 text-[#B85C38] font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm sm:text-base text-[#2A2622] leading-relaxed">
                            {step.text}
                          </p>
                          {step.timerMinutes > 0 && (
                            <StepTimer defaultMinutes={step.timerMinutes} />
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pantry' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E6DDD1] p-6 shadow-sm space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#2A2622]">
                    My Kitchen Staples & Garden
                  </h2>
                  <p className="text-sm text-[#6B6257] mt-1">
                    Toggle items in or out of stock to instantly recalculate Pantry Match % across every recipe.
                  </p>
                </div>
                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={pantrySearchQuery}
                    onChange={(e) => setPantrySearchQuery(e.target.value)}
                    placeholder="Search pantry, spices, notes..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FAF6F0] border border-[#DFD5C5] text-sm text-[#2A2622] placeholder-stone-400 focus:outline-none focus:border-[#B85C38]"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => setShowSpiceScanner(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full bg-[#B85C38] text-white hover:bg-[#9E4B2B] shadow-sm transition"
                >
                  <Camera className="w-3.5 h-3.5" /> Scan Spices with Camera
                </button>
                {SOURCING_TAGS.map((src) => (
                  <button
                    key={src}
                    onClick={() => setPantrySourceFilter(src)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
                      pantrySourceFilter === src
                        ? 'bg-[#4F5D3F] text-white border-[#4F5D3F]'
                        : 'bg-[#FAF6F0] text-[#5A534A] border-[#DFD5C5] hover:border-[#4F5D3F]'
                    }`}
                  >
                    {src}
                  </button>
                ))}
                <button
                  onClick={() => setPantrySourceFilter('Other')}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
                    pantrySourceFilter === 'Other'
                      ? 'bg-[#4F5D3F] text-white border-[#4F5D3F]'
                      : 'bg-[#FAF6F0] text-[#5A534A] border-dashed border-[#DFD5C5] hover:border-[#4F5D3F]'
                  }`}
                >
                  Other / Unlisted
                </button>
              </div>
            </div>

            <form
              onSubmit={addPantryItem}
              className="bg-[#F5EFE6] border border-[#E2D7C5] rounded-2xl p-4 flex flex-col sm:flex-row flex-wrap gap-3"
            >
              <input
                type="text"
                value={newPantryName}
                onChange={(e) => setNewPantryName(e.target.value)}
                placeholder="Add staple or herb (e.g., Hatch green chile, black garlic)..."
                className="flex-1 min-w-[200px] px-4 py-2 rounded-xl bg-white border border-[#DFD5C5] text-sm focus:outline-none focus:border-[#B85C38]"
              />
              <select
                value={newPantryCat}
                onChange={(e) => setNewPantryCat(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white border border-[#DFD5C5] text-sm focus:outline-none"
              >
                {Object.keys(CATEGORY_LABELS).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <select
                value={newPantrySource}
                onChange={(e) => setNewPantrySource(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white border border-[#DFD5C5] text-sm focus:outline-none"
              >
                {SOURCING_TAGS.filter((s) => s !== 'All').map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
                <option value="Other">Other / Unlisted...</option>
              </select>
              <select
                value={newPantryForm}
                onChange={(e) => setNewPantryForm(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white border border-[#DFD5C5] text-sm focus:outline-none"
              >
                {INGREDIENT_FORMS.map((f) => (
                  <option key={f} value={f}>
                    {f === 'Unspecified' ? 'Form (optional)' : f}
                  </option>
                ))}
              </select>
              {newPantrySource === 'Other' && (
                <input
                  type="text"
                  value={customPantrySource}
                  onChange={(e) => setCustomPantrySource(e.target.value)}
                  placeholder="Enter vendor name..."
                  className="px-3 py-2 rounded-xl bg-white border border-[#B85C38]/60 text-sm focus:outline-none focus:border-[#B85C38]"
                />
              )}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#B85C38] text-white text-sm font-semibold hover:bg-[#9E4B2B] transition"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </form>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {Object.keys(CATEGORY_LABELS).map((category) => {
                const { icon: CatIcon, color } = CATEGORY_LABELS[category];
                const q = pantrySearchQuery.trim().toLowerCase();
                const items = pantry.filter((p) => {
                  if (p.category !== category) return false;
                  const matchesSource =
                    pantrySourceFilter === 'All' ||
                    (pantrySourceFilter === 'Other'
                      ? !SOURCING_TAGS.filter((s) => s !== 'All').includes(p.source)
                      : p.source === pantrySourceFilter);
                  if (!matchesSource) return false;
                  if (!q) return true;
                  return (
                    p.name.toLowerCase().includes(q) ||
                    (p.source || '').toLowerCase().includes(q) ||
                    (p.note || '').toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q)
                  );
                });

                return (
                  <div
                    key={category}
                    className="bg-white rounded-2xl border border-[#E6DDD1] p-5 shadow-sm flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#EFE8DC]">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border ${color}`}>
                        <CatIcon className="w-3.5 h-3.5" />
                        {category}
                      </span>
                      <span className="text-xs font-semibold text-stone-400">
                        {items.filter((i) => i.inStock).length}/{items.length}
                      </span>
                    </div>

                    <ul className="space-y-2.5 flex-1">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className={`p-3 rounded-xl border flex items-start justify-between gap-2 transition ${
                            item.inStock
                              ? 'bg-[#FAF6F0] border-[#E6DDD1]'
                              : 'bg-stone-50 border-dashed border-stone-200 opacity-65'
                          }`}
                        >
                          <button
                            onClick={() => togglePantryItem(item.id)}
                            className="flex items-start gap-2.5 text-left flex-1 min-w-0"
                          >
                            {item.inStock ? (
                              <CheckCircle2 className="w-4 h-4 text-[#4F5D3F] mt-0.5 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" />
                            )}
                            {item.image && (
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-9 h-9 rounded-lg object-cover border border-[#DFD5C5] bg-white shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <p className={`text-sm font-semibold leading-snug ${item.inStock ? 'text-[#2A2622]' : 'line-through text-stone-500'}`}>
                                {item.name}
                              </p>
                              {item.note && (
                                <p className="text-[11px] text-[#6B6257] mt-0.5 truncate">{item.note}</p>
                              )}
                              <span className="inline-block text-[10px] font-medium text-[#6B705C] mt-1">
                                {item.source}
                              </span>
                            </div>
                          </button>
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            <button
                              onClick={() => deletePantryItem(item.id)}
                              className="text-stone-300 hover:text-red-500 transition p-0.5"
                              title="Delete item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <select
                              value={item.category}
                              onChange={(e) => updatePantryCategory(item.id, e.target.value)}
                              className="text-[10px] bg-white border border-[#DFD5C5] rounded px-1.5 py-0.5 text-[#5A534A] max-w-[110px]"
                            >
                              {Object.keys(CATEGORY_LABELS).map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                            <select
                              value={item.form || 'Unspecified'}
                              onChange={(e) => updatePantryForm(item.id, e.target.value)}
                              className="text-[10px] bg-white border border-[#DFD5C5] rounded px-1.5 py-0.5 text-[#5A534A] max-w-[110px]"
                            >
                              {INGREDIENT_FORMS.map((f) => (
                                <option key={f} value={f}>
                                  {f === 'Unspecified' ? 'Form...' : f}
                                </option>
                              ))}
                            </select>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'ready' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E6DDD1] p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#2A2622]">
                  Ready to Cook
                </h2>
                <p className="text-sm text-[#6B6257] mt-1">
                  All recipes ranked from highest to lowest percentage of ingredients currently in your pantry.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {recipesWithMatch.filter((r) => r.match.percentage === 100).length} at 100% ready
              </span>
            </div>

            <div className="space-y-3">
              {[...recipesWithMatch]
                .sort((a, b) => b.match.percentage - a.match.percentage || a.title.localeCompare(b.title))
                .map((recipe, idx) => {
                  const pct = recipe.match.percentage;
                  const missing = recipe.match.details.filter((d) => !d.inStock);
                  const barColor =
                    pct >= 75 ? 'bg-emerald-600' : pct >= 50 ? 'bg-amber-500' : 'bg-stone-400';
                  const badgeColor =
                    pct >= 75
                      ? 'text-emerald-800 bg-emerald-50 border-emerald-200'
                      : pct >= 50
                      ? 'text-amber-800 bg-amber-50 border-amber-200'
                      : 'text-stone-700 bg-stone-100 border-stone-200';

                  return (
                    <div
                      key={recipe.id}
                      onClick={() => {
                        setSelectedRecipeId(recipe.id);
                        setMultiplier(1);
                        setCheckedIngredients({});
                        setActiveTab('recipes');
                      }}
                      className="bg-white rounded-2xl border border-[#E6DDD1] hover:border-[#B85C38]/60 p-5 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col sm:flex-row sm:items-center gap-4"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#EFE8DC] text-[#5A534A] font-bold text-xs flex items-center justify-center shrink-0">
                        #{idx + 1}
                      </div>
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-serif text-lg font-bold text-[#2A2622] truncate">
                            {recipe.title}
                          </h3>
                          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${badgeColor}`}>
                            {pct}% Ready ({recipe.match.matchedCount}/{recipe.match.total})
                          </span>
                        </div>
                        <div className="w-full h-2 bg-[#EFE8DC] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6257]">
                          <span className="font-semibold text-[#6B705C]">{recipe.cuisine}</span>
                          <span>·</span>
                          <span>
                            {missing.length === 0
                              ? 'Everything in stock!'
                              : `Missing: ${missing.slice(0, 4).map((m) => m.item).join(', ')}${missing.length > 4 ? ` +${missing.length - 4} more` : ''}`}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-stone-300 hidden sm:block shrink-0" />
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {activeTab === 'tools' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-[#E6DDD1] p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[#2A2622]">
                Kitchen Converter & Shopping List
              </h2>
              <p className="text-sm text-[#6B6257] mt-1">
                Convert wet (volume) and dry (weight) measurements, and view missing ingredients for any recipe.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Wet & Dry Measurement Converter */}
              <div className="bg-white rounded-2xl border border-[#E6DDD1] p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-bold text-[#2A2622] flex items-center gap-2">
                    <Scale className="w-5 h-5 text-[#B85C38]" /> Measurement Converter
                  </h3>
                  <div className="flex bg-[#EFE8DC] p-1 rounded-xl border border-[#E2D7C5]">
                    <button
                      type="button"
                      onClick={() => {
                        setConvType('wet');
                        setConvFrom('cup');
                        setConvTo('ml');
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                        convType === 'wet' ? 'bg-white text-[#B85C38] shadow-sm' : 'text-[#5A534A]'
                      }`}
                    >
                      Wet (Volume)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConvType('dry');
                        setConvFrom('oz');
                        setConvTo('g');
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                        convType === 'dry' ? 'bg-white text-[#B85C38] shadow-sm' : 'text-[#5A534A]'
                      }`}
                    >
                      Dry (Weight)
                    </button>
                  </div>
                </div>

                {(() => {
                  const factors =
                    convType === 'wet'
                      ? { tsp: 4.92892, tbsp: 14.7868, 'fl oz': 29.5735, cup: 236.588, ml: 1, L: 1000 }
                      : { g: 1, kg: 1000, oz: 28.3495, lb: 453.592 };
                  const num = parseFloat(convValue) || 0;
                  const result = ((num * (factors[convFrom] || 1)) / (factors[convTo] || 1));
                  const formatted = result >= 100 ? result.toFixed(1) : result >= 1 ? result.toFixed(2) : result.toFixed(3);
                  const units = Object.keys(factors);

                  return (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B6257] mb-1">
                            Amount
                          </label>
                          <input
                            type="number"
                            step="any"
                            value={convValue}
                            onChange={(e) => setConvValue(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DFD5C5] text-sm font-semibold focus:outline-none focus:border-[#B85C38]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B6257] mb-1">
                            From
                          </label>
                          <select
                            value={convFrom}
                            onChange={(e) => setConvFrom(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DFD5C5] text-sm font-medium focus:outline-none"
                          >
                            {units.map((u) => (
                              <option key={u} value={u}>{u}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6B6257] mb-1">
                            To
                          </label>
                          <select
                            value={convTo}
                            onChange={(e) => setConvTo(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[#FAF6F0] border border-[#DFD5C5] text-sm font-medium focus:outline-none"
                          >
                            {units.map((u) => (
                              <option key={u} value={u}>{u}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="bg-[#FAF6F0] border border-[#E6DDD1] rounded-xl p-4 text-center">
                        <span className="text-xs text-[#6B6257] font-medium">
                          {convValue || 0} {convFrom} =
                        </span>
                        <p className="font-serif text-3xl font-bold text-[#B85C38] mt-1 tabular-nums">
                          {formatted.replace(/\.?0+$/, '')} {convTo}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#EFE8DC] space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#6B705C]">
                          Quick Dry Reference (1 Cup ≈)
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-xs text-[#5A534A]">
                          <div className="bg-[#FAF6F0] rounded-lg px-3 py-1.5 flex justify-between"><span>All-Purpose Flour</span><strong>120 g</strong></div>
                          <div className="bg-[#FAF6F0] rounded-lg px-3 py-1.5 flex justify-between"><span>Bread Flour</span><strong>127 g</strong></div>
                          <div className="bg-[#FAF6F0] rounded-lg px-3 py-1.5 flex justify-between"><span>Basmati Rice</span><strong>185 g</strong></div>
                          <div className="bg-[#FAF6F0] rounded-lg px-3 py-1.5 flex justify-between"><span>Red Lentils</span><strong>192 g</strong></div>
                          <div className="bg-[#FAF6F0] rounded-lg px-3 py-1.5 flex justify-between"><span>Quinoa</span><strong>170 g</strong></div>
                          <div className="bg-[#FAF6F0] rounded-lg px-3 py-1.5 flex justify-between"><span>Kosher Salt (tbsp)</span><strong>15 g</strong></div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Recipe Shopping List (Ingredients Needed) */}
              <div className="bg-white rounded-2xl border border-[#E6DDD1] p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-bold text-[#2A2622] flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#4F5D3F]" /> Ingredients Needed
                  </h3>
                  <select
                    value={shoppingRecipeId || selectedRecipeId || ''}
                    onChange={(e) => setShoppingRecipeId(e.target.value)}
                    className="text-xs font-medium bg-[#FAF6F0] border border-[#DFD5C5] rounded-lg px-3 py-1.5 text-[#2A2622] max-w-[240px] focus:outline-none focus:border-[#B85C38]"
                  >
                    <option value="">Choose a recipe...</option>
                    {recipesWithMatch.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                </div>

                {(() => {
                  const target = recipesWithMatch.find((r) => r.id === (shoppingRecipeId || selectedRecipeId));
                  if (!target) {
                    return (
                      <div className="py-10 text-center bg-[#FAF6F0] rounded-xl border border-dashed border-[#DFD5C5]">
                        <ShoppingBag className="w-8 h-8 text-stone-300 mx-auto mb-2" />
                        <p className="text-sm text-[#6B6257]">
                          Pick a recipe above to see what you still need to buy.
                        </p>
                      </div>
                    );
                  }
                  const needed = target.match.details.filter((d) => !d.inStock);
                  return (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-[#6B6257]">
                        <span>{target.match.matchedCount} of {target.match.total} already in stock</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#4F5D3F]">{target.match.percentage}% Match</span>
                          {needed.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                const text = needed
                                  .map((i) =>
                                    `${i.amount ? `${formatAmount(i.amount)} ${i.unit} ` : ''}${i.item}`.trim()
                                  )
                                  .join('\n');
                                navigator.clipboard?.writeText(`${target.title} — Shopping List:\n${text}`);
                                showToast('Shopping list copied!');
                              }}
                              className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#4F5D3F] text-white hover:bg-[#3F4B32] transition"
                            >
                              Copy List
                            </button>
                          )}
                        </div>
                      </div>
                      {needed.length === 0 ? (
                        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" /> You have every ingredient in stock!
                        </div>
                      ) : (
                        <ul className="divide-y divide-[#EFE8DC]">
                          {needed.map((ing, idx) => {
                            const key = `${target.id}-${idx}`;
                            const isDone = !!checkedShoppingItems[key];
                            return (
                              <li
                                key={idx}
                                onClick={() =>
                                  setCheckedShoppingItems((prev) => ({ ...prev, [key]: !prev[key] }))
                                }
                                className="py-2.5 flex items-center justify-between gap-2 text-sm cursor-pointer group"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  {isDone ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#4F5D3F] shrink-0" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-stone-300 group-hover:text-[#B85C38] shrink-0" />
                                  )}
                                  <span className={`truncate ${isDone ? 'line-through text-stone-400' : 'text-[#2A2622]'}`}>
                                    {ing.amount ? <strong className="text-[#B85C38] mr-1">{formatAmount(ing.amount)} {ing.unit}</strong> : null}
                                    {ing.item}
                                  </span>
                                </div>
                                <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ${isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                                  {isDone ? 'Got it' : 'Need'}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </main>

      {showScanModal && (
        <ScanImportModal
          onClose={() => setShowScanModal(false)}
          onImport={(newRecipe) => {
            setRecipes((prev) => [newRecipe, ...prev]);
            setSelectedRecipeId(newRecipe.id);
            setActiveTab('recipes');
            setShowScanModal(false);
            showToast(`Imported "${newRecipe.title}"`);
          }}
        />
      )}

      {showSpiceScanner && (
        <SpiceCameraModal
          onClose={() => setShowSpiceScanner(false)}
          onConfirmSpices={handleBulkAddSpices}
        />
      )}

      {showRecordModal && (
        <RecordRecipeModal
          initialRecipe={editingRecipe}
          onClose={() => {
            setShowRecordModal(false);
            setEditingRecipe(null);
          }}
          onSave={(savedRecipe) => {
            if (editingRecipe) {
              setRecipes((prev) =>
                prev.map((r) => (r.id === savedRecipe.id ? savedRecipe : r))
              );
              setSelectedRecipeId(savedRecipe.id);
              showToast(`Updated "${savedRecipe.title}"`);
            } else {
              setRecipes((prev) => [savedRecipe, ...prev]);
              setSelectedRecipeId(savedRecipe.id);
              setActiveTab('recipes');
              showToast(`Saved "${savedRecipe.title}"`);
            }
            setShowRecordModal(false);
            setEditingRecipe(null);
          }}
        />
      )}

      {showSettingsModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF6F0] border border-[#DFD5C5] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-[#2A2622]">Backup & Data Portability</h3>
              <button onClick={() => setShowSettingsModal(false)} className="text-stone-400 hover:text-[#2A2622]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#5A534A]">
              All recipes, cooking notes, and your Santa Fe pantry/garden inventory are automatically saved in your browser's localStorage. Export a JSON backup anytime.
            </p>
            <div className="space-y-3">
              <button
                onClick={handleExportJSON}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#4F5D3F] text-white text-sm font-semibold hover:bg-[#3F4B32] transition"
              >
                <Download className="w-4 h-4" /> Export Recipes & Pantry (.json)
              </button>
              <label className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#B85C38] text-[#B85C38] text-sm font-semibold hover:bg-[#B85C38]/5 cursor-pointer transition">
                <Upload className="w-4 h-4" /> Import Backup (.json)
                <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
              </label>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#2A2622] text-[#FAF6F0] px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 animate-fade-in">
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-400" />
          ) : (
            <Check className="w-4 h-4 text-emerald-400" />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODAL: RECORD OR EDIT RECIPE
// ============================================================================
function RecordRecipeModal({ initialRecipe, onClose, onSave }) {
  const isCustomInitial =
    initialRecipe?.cuisine &&
    !CUISINES.filter((c) => c !== 'All' && c !== 'Other').includes(initialRecipe.cuisine);

  const [title, setTitle] = useState(initialRecipe?.title || '');
  const [cuisine, setCuisine] = useState(
    isCustomInitial ? 'Other' : initialRecipe?.cuisine || 'New Mexican'
  );
  const [customCuisine, setCustomCuisine] = useState(
    isCustomInitial ? initialRecipe.cuisine : ''
  );
  const [difficulty, setDifficulty] = useState(initialRecipe?.difficulty || 'Moderate');
  const [spiceLevel, setSpiceLevel] = useState(initialRecipe?.spiceLevel || 'High');
  const [mealType, setMealType] = useState(initialRecipe?.mealType || 'Dinner');
  const [servings, setServings] = useState(initialRecipe?.servings || 4);
  const [prepTime, setPrepTime] = useState(initialRecipe?.prepTime ?? 15);
  const [cookTime, setCookTime] = useState(initialRecipe?.cookTime ?? 25);
  const [techniqueTime, setTechniqueTime] = useState(initialRecipe?.techniqueTime ?? 0);
  const [techniqueTimeLabel, setTechniqueTimeLabel] = useState(initialRecipe?.techniqueTimeLabel || '');
  const [totalTimeOverride, setTotalTimeOverride] = useState(initialRecipe?.totalTimeOverride ?? '');
  const [image, setImage] = useState(initialRecipe?.image || '');
  const [selectedTechs, setSelectedTechs] = useState(initialRecipe?.techniques || ['Spice Layering']);
  const [ingredientsText, setIngredientsText] = useState(
    initialRecipe
      ? initialRecipe.ingredients
          .map((i) => `${i.amount ? i.amount + ' ' : ''}${i.unit ? i.unit + ' ' : ''}${i.item}`.trim())
          .join('\n')
      : ''
  );
  const [stepsText, setStepsText] = useState(
    initialRecipe ? initialRecipe.steps.map((s) => s.text).join('\n') : ''
  );
  const [notes, setNotes] = useState(initialRecipe?.notes || '');

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 800, 0.72);
    setImage(compressed);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const finalCuisine =
      cuisine === 'Other' ? customCuisine.trim() || 'Other' : cuisine;

    const ingList = ingredientsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const match = line.match(
          /^(\d+\s*\/\s*\d+|\d*\.?\d+)\s*(tbsp|tsp|cup|cups|lb|lbs|oz|g|kg|ml|l|cloves|clove|stalks|stalk|whole|leaves|leaf|medium|small|large|servings)?\s*(.*)$/i
        );
        if (match) {
          let amt = 1;
          if (match[1].includes('/')) {
            const [num, den] = match[1].split('/').map((n) => parseFloat(n.trim()));
            amt = den ? num / den : parseFloat(num) || 1;
          } else {
            amt = parseFloat(match[1]);
          }
          return {
            item: (match[3] || line).trim(),
            amount: amt,
            unit: match[2] || '',
            metricAmount: amt,
            metricUnit: match[2] || ''
          };
        }
        return {
          item: line,
          amount: null,
          unit: '',
          metricAmount: null,
          metricUnit: ''
        };
      });

    const stepList = stepsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const minMatch = line.match(/(\d+)\s*(min|minute|minutes)/i);
        return { text: line, timerMinutes: minMatch ? parseInt(minMatch[1], 10) : 0 };
      });

    onSave({
      id: initialRecipe?.id || `r-rec-${Date.now()}`,
      title: title.trim(),
      cuisine: finalCuisine,
      mealType,
      difficulty,
      spiceLevel,
      techniques: selectedTechs,
      prepTime: Math.max(0, parseInt(prepTime, 10) || 0),
      cookTime: Math.max(0, parseInt(cookTime, 10) || 0),
      techniqueTime: Math.max(0, parseInt(techniqueTime, 10) || 0),
      techniqueTimeLabel: techniqueTimeLabel.trim(),
      totalTimeOverride: totalTimeOverride !== '' ? Math.max(0, parseInt(totalTimeOverride, 10) || 0) : null,
      servings: Math.max(1, parseInt(servings, 10) || 4),
      image: image || '',
      sourceHint: initialRecipe?.sourceHint || 'Recorded in kitchen',
      flavorProfile: initialRecipe?.flavorProfile || notes || 'Custom home-recorded creation.',
      notes,
      ingredients: ingList.length ? ingList : [{ item: 'See notes', amount: 1, unit: '', metricAmount: 1, metricUnit: '' }],
      steps: stepList.length ? stepList : [{ text: 'Cook with intuition and taste as you go.', timerMinutes: 0 }]
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-[#FAF6F0] border border-[#DFD5C5] rounded-2xl max-w-xl w-full p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold text-[#2A2622]">
            {initialRecipe ? 'Edit Recipe' : 'Record New Recipe'}
          </h3>
          <button type="button" onClick={onClose} className="text-stone-400 hover:text-[#2A2622]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Recipe title..."
          className="w-full px-4 py-2 rounded-xl bg-white border border-[#DFD5C5] text-sm font-medium focus:outline-none focus:border-[#B85C38]"
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <select
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-[#DFD5C5] text-xs font-medium"
          >
            {CUISINES.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={mealType}
            onChange={(e) => setMealType(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-[#DFD5C5] text-xs font-medium"
          >
            {MEAL_TYPES.filter((m) => m !== 'All').map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-[#DFD5C5] text-xs font-medium"
          >
            {['Easy', 'Moderate-Easy', 'Moderate', 'Medium-Advanced', 'Advanced'].map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <select
            value={spiceLevel}
            onChange={(e) => setSpiceLevel(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-[#DFD5C5] text-xs font-medium"
          >
            {SPICE_LEVELS.filter((s) => s !== 'All').map((s) => (
              <option key={s} value={s}>
                {s} Spice
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#5A534A]">Base Servings:</label>
            <input
              type="number"
              min="1"
              max="100"
              value={servings}
              onChange={(e) => setServings(e.target.value)}
              className="w-20 px-3 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-sm font-medium focus:outline-none focus:border-[#B85C38]"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#5A534A]">Prep (min):</label>
            <input
              type="number"
              min="0"
              max="1440"
              value={prepTime}
              onChange={(e) => setPrepTime(e.target.value)}
              className="w-20 px-3 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-sm font-medium focus:outline-none focus:border-[#B85C38]"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#5A534A]">Cook (min):</label>
            <input
              type="number"
              min="0"
              max="1440"
              value={cookTime}
              onChange={(e) => setCookTime(e.target.value)}
              className="w-20 px-3 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-sm font-medium focus:outline-none focus:border-[#B85C38]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 bg-[#F5EFE6] p-3 rounded-xl border border-[#E2D7C5]">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#5A534A]">Special Technique (min):</label>
            <input
              type="number"
              min="0"
              max="10080"
              value={techniqueTime}
              onChange={(e) => setTechniqueTime(e.target.value)}
              className="w-20 px-3 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-sm font-medium focus:outline-none focus:border-[#B85C38]"
            />
          </div>
          <input
            type="text"
            value={techniqueTimeLabel}
            onChange={(e) => setTechniqueTimeLabel(e.target.value)}
            placeholder="Label (e.g., Marinate, Smoke, Ferment)"
            className="flex-1 min-w-[160px] px-3 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-xs focus:outline-none focus:border-[#B85C38]"
          />
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#5A534A]">Total Override (min):</label>
            <input
              type="number"
              min="0"
              max="10080"
              value={totalTimeOverride}
              onChange={(e) => setTotalTimeOverride(e.target.value)}
              placeholder={`${(parseInt(prepTime, 10) || 0) + (parseInt(cookTime, 10) || 0) + (parseInt(techniqueTime, 10) || 0)}`}
              className="w-20 px-3 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-sm font-medium focus:outline-none focus:border-[#B85C38]"
            />
          </div>
        </div>

        {cuisine === 'Other' && (
          <input
            type="text"
            value={customCuisine}
            onChange={(e) => setCustomCuisine(e.target.value)}
            placeholder="Write in custom cuisine..."
            className="w-full px-4 py-2 rounded-xl bg-white border border-[#B85C38]/60 text-sm focus:outline-none focus:border-[#B85C38]"
          />
        )}

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#5A534A]">Recipe Photo (optional)</label>
          {image ? (
            <div className="relative rounded-xl overflow-hidden border border-[#DFD5C5]">
              <img src={image} alt="Recipe preview" className="w-full h-36 object-cover" />
              <button
                type="button"
                onClick={() => setImage('')}
                className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-semibold hover:bg-black/80 transition"
              >
                Remove
              </button>
            </div>
          ) : (
            <label className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#B85C38]/60 bg-white text-[#B85C38] text-xs font-semibold hover:bg-[#B85C38]/5 cursor-pointer transition">
              <Camera className="w-4 h-4" /> Take or Upload Photo
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#5A534A]">Cooking Techniques</label>
          <div className="flex flex-wrap gap-1.5">
            {TECHNIQUES.map((tech) => {
              const active = selectedTechs.includes(tech);
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() =>
                    setSelectedTechs((prev) =>
                      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
                    )
                  }
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border transition ${
                    active
                      ? 'bg-[#4F5D3F] text-white border-[#4F5D3F]'
                      : 'bg-white text-[#5A534A] border-[#DFD5C5] hover:border-[#4F5D3F]'
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#5A534A]">Ingredients (one per line)</label>
          <textarea
            value={ingredientsText}
            onChange={(e) => setIngredientsText(e.target.value)}
            rows={4}
            placeholder={`2 tbsp olive oil\n1 lb lamb shoulder\n4 cloves garlic`}
            className="w-full rounded-xl bg-white border border-[#DFD5C5] p-3 text-sm focus:outline-none focus:border-[#B85C38]"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#5A534A]">Instructions (one step per line)</label>
          <textarea
            value={stepsText}
            onChange={(e) => setStepsText(e.target.value)}
            rows={4}
            placeholder={`Heat olive oil in a skillet.\nSear lamb for 5 minutes.`}
            className="w-full rounded-xl bg-white border border-[#DFD5C5] p-3 text-sm focus:outline-none focus:border-[#B85C38]"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-[#5A534A]">Notes & Flavor Profile (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="High-altitude tips, spice swaps, or tasting notes..."
            className="w-full rounded-xl bg-white border border-[#DFD5C5] p-3 text-sm focus:outline-none focus:border-[#B85C38]"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm text-[#5A534A] hover:bg-[#EFE8DC] transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-[#B85C38] text-white text-sm font-semibold hover:bg-[#9E4B2B] transition"
          >
            {initialRecipe ? 'Save Changes' : 'Save Recipe'}
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// MODAL: SPICE & INGREDIENT CAMERA SCANNER
// ============================================================================
function SpiceCameraModal({ onClose, onConfirmSpices }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const scanIntervalRef = useRef(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [cameraError, setCameraError] = useState('');
  const [barcodeInput, setBarcodeInput] = useState('');
  const [barcodeLoading, setBarcodeLoading] = useState(false);
  const [barcodeStatus, setBarcodeStatus] = useState('');
  const [customItemName, setCustomItemName] = useState('');
  const [customItemCat, setCustomItemCat] = useState('Spices & Seasonings');
  const [selected, setSelected] = useState([
    { name: 'Star anise', category: 'Spices & Seasonings', source: 'Santa Fe Asian Market', note: 'Warm licorice aroma', checked: true },
    { name: 'Cardamom pods', category: 'Spices & Seasonings', source: 'Santa Fe Asian Market', note: 'Green or black whole pods', checked: true },
    { name: 'Fenugreek seeds', category: 'Spices & Seasonings', source: 'La Montañita Co-op', note: 'Bittersweet maple note', checked: false },
    { name: 'Smoked paprika', category: 'Spices & Seasonings', source: 'La Montañita Co-op', note: 'Earthy high-desert warmth', checked: false }
  ]);

  const stopCamera = useCallback(() => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const lookupBarcode = useCallback(async (code) => {
    const cleanCode = (code || '').trim().replace(/\D/g, '');
    if (!cleanCode) return;
    setBarcodeLoading(true);
    setBarcodeStatus(`Looking up barcode ${cleanCode}...`);
    try {
      const res = await fetch(`https://world.openfoodfacts.org/api/v0/product/${cleanCode}.json`);
      const data = await res.json();
      if (data.status === 1 && data.product) {
        const p = data.product;
        const productName = p.product_name || p.product_name_en || p.generic_name || `Product ${cleanCode}`;
        const brand = p.brands ? p.brands.split(',')[0].trim() : 'Barcode Scan';
        const imgUrl = p.image_front_small_url || p.image_front_url || p.image_url || '';
        setSelected((prev) => [
          {
            name: productName,
            category: customItemCat,
            source: brand,
            note: `Barcode: ${cleanCode}`,
            image: imgUrl,
            checked: true
          },
          ...prev
        ]);
        if (imgUrl) setCapturedImage(imgUrl);
        setBarcodeStatus(`Found: ${productName}`);
        setBarcodeInput('');
      } else {
        setBarcodeStatus(`No product found for ${cleanCode}. You can type it in below.`);
      }
    } catch {
      setBarcodeStatus('Could not reach barcode database. Check your internet connection.');
    } finally {
      setBarcodeLoading(false);
    }
  }, [customItemCat]);

  const startCamera = async () => {
    setCameraError('');
    setBarcodeStatus('');
    setCapturedImage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      if ('BarcodeDetector' in window) {
        const detector = new window.BarcodeDetector({
          formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128']
        });
        scanIntervalRef.current = setInterval(async () => {
          if (!videoRef.current || videoRef.current.readyState < 2) return;
          try {
            const barcodes = await detector.detect(videoRef.current);
            if (barcodes.length > 0) {
              const code = barcodes[0].rawValue;
              stopCamera();
              lookupBarcode(code);
            }
          } catch {
            // Ignore single-frame detection errors
          }
        }, 600);
      } else {
        setBarcodeStatus('Live barcode auto-detect not supported on this browser — snap a photo or enter the number below.');
      }
    } catch {
      setCameraError('Camera access blocked or unavailable. Use "Upload Photo" or enter the barcode number below.');
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    const rawW = videoRef.current.videoWidth || 640;
    const rawH = videoRef.current.videoHeight || 480;
    const maxW = 800;
    canvas.width = rawW > maxW ? maxW : rawW;
    canvas.height = rawW > maxW ? Math.round((rawH * maxW) / rawW) : rawH;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    setCapturedImage(canvas.toDataURL('image/jpeg', 0.72));
    stopCamera();
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 800, 0.72);
    setCapturedImage(compressed);
    stopCamera();
  };

  const addCustomScannedItem = () => {
    if (!customItemName.trim()) return;
    setSelected((prev) => [
      {
        name: customItemName.trim(),
        category: customItemCat,
        source: 'Home Kitchen',
        note: 'Added during pantry scan',
        checked: true
      },
      ...prev
    ]);
    setCustomItemName('');
  };

  const toggle = (idx) => {
    setSelected((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, checked: !item.checked } : item))
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FAF6F0] border border-[#DFD5C5] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold text-[#2A2622]">Scan Spices & Ingredients</h3>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="text-stone-400 hover:text-[#2A2622]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Camera / Photo Preview Area */}
        <div className="bg-[#EFE8DC] rounded-xl border border-[#DFD5C5] overflow-hidden">
          {cameraActive ? (
            <div className="relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-48 object-cover bg-black"
              />
              <button
                type="button"
                onClick={capturePhoto}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#B85C38] text-white text-xs font-bold shadow-lg hover:bg-[#9E4B2B] transition"
              >
                Snap Photo
              </button>
              <button
                type="button"
                onClick={stopCamera}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition"
                title="Close camera"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : capturedImage ? (
            <div className="relative">
              <img
                src={capturedImage}
                alt="Captured item"
                className="w-full h-48 object-cover"
              />
              <button
                type="button"
                onClick={() => setCapturedImage(null)}
                className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-semibold hover:bg-black/80 transition"
              >
                Clear
              </button>
            </div>
          ) : (
            <div className="p-5 text-center space-y-3">
              <Camera className="w-8 h-8 text-[#B85C38]/70 mx-auto" />
              <p className="text-xs text-[#5A534A]">
                Point your camera at a barcode to auto-fill the product name & photo, or snap/upload an image.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#B85C38] text-white text-xs font-semibold hover:bg-[#9E4B2B] transition"
                >
                  <Camera className="w-3.5 h-3.5" /> Open Camera
                </button>
                <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-[#5A534A] text-xs font-semibold hover:border-[#B85C38] cursor-pointer transition">
                  <Upload className="w-3.5 h-3.5" /> Upload Photo
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
              {cameraError && (
                <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                  {cameraError}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Barcode Lookup */}
        <div className="bg-white rounded-xl border border-[#DFD5C5] p-3 space-y-2">
          <p className="text-xs font-semibold text-[#2A2622] flex items-center gap-1.5">
            <ScanLine className="w-3.5 h-3.5 text-[#B85C38]" /> Barcode Lookup (auto-fills name & image)
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              inputMode="numeric"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  lookupBarcode(barcodeInput);
                }
              }}
              placeholder="Enter UPC / EAN barcode number..."
              className="flex-1 px-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#DFD5C5] text-xs focus:outline-none focus:border-[#B85C38]"
            />
            <button
              type="button"
              disabled={barcodeLoading || !barcodeInput.trim()}
              onClick={() => lookupBarcode(barcodeInput)}
              className="px-3 py-1.5 rounded-xl bg-[#B85C38] text-white text-xs font-semibold disabled:opacity-50"
            >
              {barcodeLoading ? '...' : 'Lookup'}
            </button>
          </div>
          {barcodeStatus && (
            <p className="text-[11px] font-medium text-[#4F5D3F]">{barcodeStatus}</p>
          )}
        </div>

        {/* Quick Add from Photo */}
        <div className="space-y-2">
          <p className="text-xs text-[#6B6257]">
            Type any ingredient you see in your photo to add it straight to your checklist:
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={customItemName}
              onChange={(e) => setCustomItemName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomScannedItem();
                }
              }}
              placeholder="e.g., Soba noodles, Oolong tea, Walnuts"
              className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-xs focus:outline-none focus:border-[#B85C38]"
            />
            <button
              type="button"
              onClick={addCustomScannedItem}
              className="px-3 py-1.5 rounded-xl bg-[#4F5D3F] text-white text-xs font-semibold"
            >
              Add
            </button>
          </div>
          <select
            value={customItemCat}
            onChange={(e) => setCustomItemCat(e.target.value)}
            className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#DFD5C5] text-xs focus:outline-none"
          >
            {Object.keys(CATEGORY_LABELS).map((cat) => (
              <option key={cat} value={cat}>
                Category: {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          {selected.map((sp, idx) => (
            <button
              key={`${sp.name}-${idx}`}
              type="button"
              onClick={() => toggle(idx)}
              className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition ${
                sp.checked ? 'bg-white border-[#4F5D3F]' : 'bg-stone-50 border-stone-200 opacity-70'
              }`}
            >
              {sp.checked ? (
                <CheckCircle2 className="w-4 h-4 text-[#4F5D3F] shrink-0" />
              ) : (
                <Circle className="w-4 h-4 text-stone-400 shrink-0" />
              )}
              {sp.image && (
                <img
                  src={sp.image}
                  alt={sp.name}
                  className="w-10 h-10 rounded-lg object-cover border border-[#DFD5C5] bg-white shrink-0"
                />
              )}
              <div>
                <p className="text-sm font-semibold text-[#2A2622]">{sp.name}</p>
                <p className="text-[11px] text-[#6B6257]">{sp.category} · {sp.source}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="px-4 py-2 rounded-xl text-sm text-[#5A534A]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onConfirmSpices(selected.filter((s) => s.checked));
            }}
            className="px-5 py-2 rounded-xl bg-[#B85C38] text-white text-sm font-semibold"
          >
            Add Selected
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL: SCAN / IMPORT RECIPE (WEBSITE LINK & PASTE TEXT)
// ============================================================================
function ScanImportModal({ onClose, onImport }) {
  const [mode, setMode] = useState('url');
  const [url, setUrl] = useState('');
  const [titleOverride, setTitleOverride] = useState('');
  const [rawText, setRawText] = useState('');

  const handleImport = (e) => {
    e.preventDefault();
    const parsed = parseRawRecipeText(rawText);

    let derivedTitle = titleOverride.trim() || parsed.title;
    if (!derivedTitle && url.trim()) {
      try {
        const u = new URL(url.trim());
        const slug = u.pathname
          .split('/')
          .filter(Boolean)
          .pop() || 'Imported Recipe';
        derivedTitle = slug
          .replace(/[-_]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
      } catch {
        derivedTitle = 'Imported Recipe';
      }
    }

    onImport({
      id: `r-imp-${Date.now()}`,
      title: derivedTitle || 'Imported Recipe',
      cuisine: 'Other',
      difficulty: 'Moderate',
      spiceLevel: 'Medium',
      techniques: ['Spice Layering'],
      prepTime: 15,
      cookTime: 25,
      servings: 4,
      sourceHint: url.trim() ? `Imported from ${url.trim()}` : 'Imported from pasted text',
      flavorProfile: 'Imported recipe — adjust notes, cuisine, and servings anytime.',
      notes: url.trim() ? `Source link: ${url.trim()}` : '',
      ingredients: parsed.ingredients.length
        ? parsed.ingredients
        : [{ item: 'Add ingredients using Edit Recipe', amount: null, unit: '', metricAmount: null, metricUnit: '' }],
      steps: parsed.steps.length
        ? parsed.steps
        : [{ text: 'Add instructions using Edit Recipe.', timerMinutes: 0 }]
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <form
        onSubmit={handleImport}
        className="bg-[#FAF6F0] border border-[#DFD5C5] rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-bold text-[#2A2622]">Import Recipe</h3>
          <button type="button" onClick={onClose} className="text-stone-400 hover:text-[#2A2622]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex bg-[#EFE8DC] p-1 rounded-xl border border-[#E2D7C5]">
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              mode === 'url' ? 'bg-white text-[#B85C38] shadow-sm' : 'text-[#5A534A]'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" /> Website Link
          </button>
          <button
            type="button"
            onClick={() => setMode('text')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              mode === 'text' ? 'bg-white text-[#B85C38] shadow-sm' : 'text-[#5A534A]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> Paste Text
          </button>
        </div>

        {mode === 'url' && (
          <div className="space-y-3">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste recipe website URL (https://...)"
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DFD5C5] text-sm focus:outline-none focus:border-[#B85C38]"
            />
            <input
              type="text"
              value={titleOverride}
              onChange={(e) => setTitleOverride(e.target.value)}
              placeholder="Optional recipe title"
              className="w-full px-4 py-2 rounded-xl bg-white border border-[#DFD5C5] text-sm focus:outline-none focus:border-[#B85C38]"
            />
            <p className="text-[11px] text-[#6B6257]">
              Paste the copied ingredients & instructions below so they are automatically parsed and saved with the link.
            </p>
          </div>
        )}

        <textarea
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          rows={6}
          placeholder={`Recipe Title\n\nIngredients\n2 tbsp olive oil\n1 lb lamb shoulder\n\nInstructions\nSear lamb for 5 minutes.`}
          className="w-full rounded-xl bg-white border border-[#DFD5C5] p-3 text-sm focus:outline-none focus:border-[#B85C38]"
        />

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm text-[#5A534A] hover:bg-[#EFE8DC] transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-[#4F5D3F] text-white text-sm font-semibold hover:bg-[#3F4B32] transition"
          >
            Import Recipe
          </button>
        </div>
      </form>
    </div>
  );
}
