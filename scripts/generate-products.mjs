/**
 * Scans the real category folders inside public/products and regenerates
 * src/data/products.js plus scripts/image-manifest.json.
 *
 * Usage: node scripts/generate-products.mjs
 *
 * This is a build-time helper only. The generated data file is committed and
 * can be edited by hand when products change.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')
const productsDir = path.join(projectRoot, 'public', 'products')
const dataFile = path.join(projectRoot, 'src', 'data', 'products.js')
const manifestFile = path.join(__dirname, 'image-manifest.json')

const IMAGE_RE = /\.(png|jpe?g|webp|avif)$/i

const CATEGORY_DEFS = [
  {
    slug: 'milk',
    folder: 'Milk',
    label: 'Milk',
    navLabel: 'Milk',
    description: 'Farm-fresh cow milk, chilled and packed with care.',
    brands: ['PureMoo', 'GreenPastures', 'DairyDew', 'FreshFields', 'GoldenGraze', 'NatureCow', 'DesiRoots', 'MooHarvest'],
    describe: (brand, variant) =>
      `${variant.productType} from ${brand}, collected from well-cared-for cows and bottled the same day. Naturally creamy, clean-tasting and perfect for daily chai, breakfast or a tall glass on its own.`,
    variants: [
      { name: 'Amrit Fresh Cow Milk', productType: 'Fresh Cow Milk', size: '500 ml', price: 34, originalPrice: 40 },
      { name: 'Meadow Gold Full Cream Milk', productType: 'Full Cream Cow Milk', size: '1 L', price: 72, originalPrice: 85 },
      { name: 'Desi A2 Cow Milk', productType: 'A2 Cow Milk', size: '1 L', price: 95, originalPrice: 110 },
      { name: 'Morning Dew Toned Milk', productType: 'Toned Cow Milk', size: '500 ml', price: 30, originalPrice: 36 },
      { name: 'Farmhouse Malai Milk', productType: 'Malai Cow Milk', size: '1 L', price: 78, originalPrice: 90 },
      { name: 'Pure Graze Cow Milk', productType: 'Fresh Cow Milk', size: '500 ml', price: 36, originalPrice: 42 },
      { name: 'Gau Amrit Pure Cow Milk', productType: 'Pure Cow Milk', size: '1 L', price: 82, originalPrice: 96 },
      { name: 'Sattvik A2 Gir Cow Milk', productType: 'A2 Gir Cow Milk', size: '500 ml', price: 58, originalPrice: 68 },
      { name: 'Heritage Creamline Milk', productType: 'Creamline Cow Milk', size: '1 L', price: 88, originalPrice: 102 },
      { name: 'Everyday Cow Milk Pouch', productType: 'Toned Cow Milk', size: '500 ml', price: 29, originalPrice: 35 },
      { name: 'Bilona Cream Milk', productType: 'Full Cream Cow Milk', size: '1 L', price: 84, originalPrice: 98 },
      { name: 'Sunrise Farm Cow Milk', productType: 'Fresh Cow Milk', size: '750 ml', price: 52, originalPrice: 62 },
    ],
  },
  {
    slug: 'ghee',
    folder: 'Ghee',
    label: 'Ghee',
    navLabel: 'Ghee',
    description: 'Slow-churned traditional ghee with a rich, nutty aroma.',
    brands: ['GoldenGraze', 'DesiRoots', 'PureMoo', 'MooVeda', 'GreenPastures', 'FarmCare', 'NatureCow', 'MooHarvest', 'DairyDew', 'OrganicRoots'],
    describe: (brand, variant) =>
      `${variant.productType} by ${brand}, made slowly from fresh cow cream using traditional methods. Expect a warm golden colour, a gentle nutty fragrance and the clean, lingering finish that makes everyday cooking feel special.`,
    variants: [
      { name: 'Vedic Bilona Cow Ghee', productType: 'Traditional Bilona Ghee', size: '500 ml', price: 899, originalPrice: 1099 },
      { name: 'Swarna Pure Cow Ghee', productType: 'A2 Cow Ghee', size: '1 L', price: 1599, originalPrice: 1899 },
      { name: 'Hand-Churned Desi Ghee', productType: 'Hand-Churned Cow Ghee', size: '250 ml', price: 499, originalPrice: 599 },
      { name: 'A2 Gir Cow Ghee', productType: 'A2 Gir Cow Ghee', size: '500 ml', price: 1099, originalPrice: 1299 },
      { name: 'Golden Bilona Ghee', productType: 'Bilona Cow Ghee', size: '1 L', price: 1699, originalPrice: 1999 },
      { name: 'Farm Fresh Cow Ghee', productType: 'Cow Ghee', size: '500 ml', price: 849, originalPrice: 999 },
      { name: 'Nurture A2 Cow Ghee', productType: 'A2 Cow Ghee', size: '250 ml', price: 549, originalPrice: 649 },
      { name: 'Heritage Danedar Ghee', productType: 'Danedar Cow Ghee', size: '500 ml', price: 799, originalPrice: 949 },
      { name: 'Everyday Pure Ghee', productType: 'Pure Cow Ghee', size: '1 L', price: 1499, originalPrice: 1749 },
      { name: 'Organic Grass-Fed Ghee', productType: 'Grass-Fed Cow Ghee', size: '500 ml', price: 999, originalPrice: 1199 },
    ],
  },
  {
    slug: 'paneer',
    folder: 'Paneer',
    label: 'Paneer',
    navLabel: 'Paneer',
    description: 'Soft, fresh paneer set from rich cow milk.',
    brands: ['PureMoo', 'GreenPastures', 'DesiRoots', 'FreshFields', 'NatureCow', 'DairyDew', 'MooVeda', 'GoldenGraze', 'OrganicRoots'],
    describe: (brand, variant) =>
      `Freshly set ${variant.productType.toLowerCase()} from ${brand}. Soft, milky and delicate, it holds its shape in the pan and melts beautifully into curries, grills and everyday family dishes.`,
    variants: [
      { name: 'Malai Fresh Cow Paneer', productType: 'Fresh Cow Paneer', size: '200 g', price: 99, originalPrice: 120 },
      { name: 'Soft Melt Paneer Block', productType: 'Cow Milk Paneer', size: '500 g', price: 249, originalPrice: 299 },
      { name: 'Desi Cow Paneer', productType: 'Desi Cow Paneer', size: '200 g', price: 119, originalPrice: 140 },
      { name: 'Farmhouse Malai Paneer', productType: 'Malai Paneer', size: '500 g', price: 269, originalPrice: 320 },
      { name: 'Protein Rich Paneer', productType: 'High-Protein Paneer', size: '200 g', price: 129, originalPrice: 149 },
      { name: 'Everyday Fresh Paneer', productType: 'Fresh Paneer', size: '500 g', price: 229, originalPrice: 279 },
      { name: 'Hand-Set Cow Paneer', productType: 'Hand-Set Paneer', size: '200 g', price: 109, originalPrice: 129 },
      { name: 'Golden Graze Paneer', productType: 'Cow Milk Paneer', size: '500 g', price: 259, originalPrice: 309 },
      { name: 'Organic Cow Paneer', productType: 'Organic Paneer', size: '200 g', price: 139, originalPrice: 165 },
    ],
  },
  {
    slug: 'milkshake',
    folder: 'MilkShake',
    label: 'Milkshake',
    navLabel: 'Milkshake',
    description: 'Chilled, creamy cow-milk shakes in playful flavours.',
    brands: ['PureMoo', 'MooHarvest', 'DesiRoots', 'GreenPastures', 'NatureCow', 'GoldenGraze', 'DairyDew', 'MooVeda', 'FarmCare', 'OrganicRoots', 'EarthBloom'],
    describe: (brand, variant) =>
      `${variant.productType} by ${brand}, blended with creamy cow milk and a gentle touch of sweetness. Chilled, smooth and ready to sip — a little treat for hot afternoons and slow evenings.`,
    variants: [
      { name: 'Velvet Sip Vanilla Milkshake', productType: 'Vanilla Cow Milkshake', size: '200 ml', price: 59, originalPrice: 69 },
      { name: 'Choco Moo Milkshake', productType: 'Chocolate Cow Milkshake', size: '300 ml', price: 79, originalPrice: 89 },
      { name: 'Rose Malai Milkshake', productType: 'Rose Cow Milkshake', size: '200 ml', price: 65, originalPrice: 75 },
      { name: 'Mango Meadow Shake', productType: 'Mango Cow Milkshake', size: '300 ml', price: 85, originalPrice: 99 },
      { name: 'Badam Bliss Milkshake', productType: 'Almond Cow Milkshake', size: '200 ml', price: 69, originalPrice: 79 },
      { name: 'Kesar Cream Shake', productType: 'Saffron Cow Milkshake', size: '300 ml', price: 89, originalPrice: 99 },
      { name: 'Strawberry Moo Shake', productType: 'Strawberry Cow Milkshake', size: '200 ml', price: 59, originalPrice: 69 },
      { name: 'Cold Coffee Cow Shake', productType: 'Cold Coffee Cow Milkshake', size: '300 ml', price: 79, originalPrice: 89 },
      { name: 'Butterscotch Barn Shake', productType: 'Butterscotch Cow Milkshake', size: '200 ml', price: 65, originalPrice: 75 },
      { name: 'Pista Pasture Shake', productType: 'Pistachio Cow Milkshake', size: '300 ml', price: 89, originalPrice: 99 },
      { name: 'Oats & Honey Shake', productType: 'Oats Honey Cow Milkshake', size: '200 ml', price: 69, originalPrice: 79 },
    ],
  },
  {
    slug: 'curd',
    folder: 'Curd',
    label: 'Curd',
    navLabel: 'Curd',
    description: 'Naturally set curd with a clean, creamy tang.',
    brands: ['GreenPastures', 'PureMoo', 'DesiRoots', 'NatureCow', 'FreshFields', 'DairyDew', 'MooHarvest', 'FarmCare', 'GoldenGraze', 'OrganicRoots', 'EarthBloom'],
    describe: (brand, variant) =>
      `${variant.productType} from ${brand}, set gently from fresh cow milk with a live culture. Thick, creamy and lightly tangy, it is just as good with breakfast as it is in raita, lassi or a simple bowl with jaggery.`,
    variants: [
      { name: 'Meadow Fresh Cow Curd', productType: 'Fresh Cow Curd', size: '400 g', price: 45, originalPrice: 55 },
      { name: 'Creamy Malai Dahi', productType: 'Malai Cow Curd', size: '500 g', price: 65, originalPrice: 79 },
      { name: 'Desi Hand-Set Curd', productType: 'Hand-Set Cow Curd', size: '400 g', price: 55, originalPrice: 65 },
      { name: 'Greek Style Cow Curd', productType: 'Greek Cow Curd', size: '200 g', price: 49, originalPrice: 59 },
      { name: 'Farmhouse Dahi', productType: 'Fresh Cow Curd', size: '500 g', price: 59, originalPrice: 69 },
      { name: 'Moo Curd Cup', productType: 'Cow Curd', size: '200 g', price: 32, originalPrice: 38 },
      { name: 'Mishti Doi Delight', productType: 'Sweet Cow Curd', size: '400 g', price: 69, originalPrice: 79 },
      { name: 'Probiotic Cow Curd', productType: 'Probiotic Curd', size: '500 g', price: 75, originalPrice: 89 },
      { name: 'Golden Curd Bowl', productType: 'Thick Cow Curd', size: '400 g', price: 62, originalPrice: 72 },
      { name: 'Organic Cow Curd', productType: 'Organic Curd', size: '200 g', price: 42, originalPrice: 49 },
      { name: 'EarthBloom Set Curd', productType: 'Set Cow Curd', size: '500 g', price: 58, originalPrice: 69 },
    ],
  },
  {
    slug: 'butter',
    folder: 'Butter',
    label: 'Butter',
    navLabel: 'Butter',
    description: 'Freshly churned cow butter, soft and naturally fragrant.',
    brands: ['PureMoo', 'DesiRoots', 'GreenPastures', 'FreshFields', 'GoldenGraze', 'MooVeda', 'DairyDew', 'OrganicRoots'],
    describe: (brand, variant) =>
      `${variant.productType} by ${brand}, churned from fresh cow cream the old-fashioned way. Soft, rich and naturally fragrant, it spreads beautifully on warm bread and brings a creamy finish to everyday cooking.`,
    variants: [
      { name: 'Velvet Cow Butter', productType: 'Traditional Cow Butter', size: '250 g', price: 249, originalPrice: 299 },
      { name: 'White Makhan', productType: 'White Cow Butter', size: '100 g', price: 99, originalPrice: 119 },
      { name: 'Creamy Cultured Butter', productType: 'Cultured Cow Butter', size: '250 g', price: 269, originalPrice: 319 },
      { name: 'Farmhouse Makhan', productType: 'Fresh Cow Butter', size: '500 g', price: 449, originalPrice: 529 },
      { name: 'Golden Table Butter', productType: 'Table Cow Butter', size: '100 g', price: 119, originalPrice: 139 },
      { name: 'Hand-Churned Butter', productType: 'Hand-Churned Cow Butter', size: '250 g', price: 289, originalPrice: 349 },
      { name: 'Everyday Cow Butter', productType: 'Cow Butter', size: '500 g', price: 419, originalPrice: 499 },
      { name: 'Organic Makhan', productType: 'Organic Cow Butter', size: '250 g', price: 299, originalPrice: 359 },
    ],
  },
  {
    slug: 'compost',
    folder: 'CowDung',
    label: 'Cow Dung Compost',
    navLabel: 'Cow Dung Compost',
    description: 'Organic cow dung compost that feeds soil naturally.',
    brands: ['EarthBloom', 'OrganicRoots', 'DesiRoots', 'FarmCare', 'GreenPastures', 'PureMoo', 'NatureCow', 'MooHarvest', 'GoldenGraze', 'FreshFields'],
    describe: (brand, variant) =>
      `${variant.productType} by ${brand}, made from well-rotted cow dung and blended for healthy, living soil. It improves texture, supports root growth and gives kitchen gardens, pots and farm beds a gentle, natural boost.`,
    variants: [
      { name: 'EarthKind Cow Dung Compost', productType: 'Organic Cow Dung Compost', size: '5 kg', price: 249, originalPrice: 299 },
      { name: 'Garden Glow Compost', productType: 'Cow Dung Manure', size: '2 kg', price: 149, originalPrice: 179 },
      { name: 'Desi Khaad Organic Compost', productType: 'Organic Cow Dung Compost', size: '10 kg', price: 449, originalPrice: 529 },
      { name: 'Root Boost Cow Manure', productType: 'Cow Dung Compost', size: '1 kg', price: 79, originalPrice: 99 },
      { name: 'Terrace Garden Compost', productType: 'Fine Cow Dung Compost', size: '2 kg', price: 139, originalPrice: 169 },
      { name: 'Moo Soil Enricher', productType: 'Cow Dung Soil Enricher', size: '5 kg', price: 269, originalPrice: 329 },
      { name: 'Vermi Cow Compost', productType: 'Vermicompost Blend', size: '10 kg', price: 499, originalPrice: 599 },
      { name: 'Harvest Gold Compost', productType: 'Cow Dung Compost', size: '1 kg', price: 89, originalPrice: 109 },
      { name: 'Golden Soil Mix', productType: 'Cow Dung Potting Mix', size: '5 kg', price: 289, originalPrice: 349 },
      { name: 'Farm Fresh Organic Manure', productType: 'Organic Cow Manure', size: '2 kg', price: 159, originalPrice: 189 },
    ],
  },
  {
    slug: 'dhoop',
    folder: 'DhoopSticks',
    label: 'Dhoop Sticks',
    navLabel: 'Dhoop Sticks',
    description: 'Hand-rolled cow dung dhoop with a warm, earthy aroma.',
    brands: ['MooVeda', 'DesiRoots', 'OrganicRoots', 'GoldenGraze', 'NatureCow', 'FarmCare', 'EarthBloom', 'GreenPastures', 'PureMoo'],
    describe: (brand, variant) =>
      `${variant.productType} by ${brand}, hand-rolled with cow dung and natural fragrance. Light one for a calm, grounded atmosphere and a soft earthy aroma that brings a little ritual to everyday spaces.`,
    variants: [
      { name: 'Sacred Ember Dhoop Sticks', productType: 'Cow Dung Dhoop Sticks', size: 'Pack of 12', price: 129, originalPrice: 159 },
      { name: 'Temple Aroma Dhoop', productType: 'Cow Dung Dhoop', size: 'Pack of 24', price: 199, originalPrice: 249 },
      { name: 'Gaushala Dhoop Cones', productType: 'Cow Dung Dhoop Cones', size: 'Pack of 12', price: 149, originalPrice: 179 },
      { name: 'Sandalwood Cow Dhoop', productType: 'Sandal Cow Dung Dhoop', size: 'Pack of 24', price: 229, originalPrice: 279 },
      { name: 'Rose Dhoop Sticks', productType: 'Rose Cow Dung Dhoop', size: 'Pack of 12', price: 139, originalPrice: 169 },
      { name: 'Havan Dhoop Pack', productType: 'Havan Cow Dung Dhoop', size: 'Pack of 50', price: 349, originalPrice: 419 },
      { name: 'Guggul Dhoop Sticks', productType: 'Guggul Cow Dung Dhoop', size: 'Pack of 24', price: 219, originalPrice: 259 },
      { name: 'Lemongrass Cow Dhoop', productType: 'Lemongrass Cow Dung Dhoop', size: 'Pack of 12', price: 149, originalPrice: 179 },
      { name: 'Everyday Pooja Dhoop', productType: 'Cow Dung Pooja Dhoop', size: 'Pack of 50', price: 299, originalPrice: 349 },
    ],
  },
  {
    slug: 'plant-tonic',
    folder: null,
    rootImages: ['vedaglow.jpg'],
    label: 'Plant Tonic',
    navLabel: 'Plant Tonic',
    description: 'Traditional panchagavya tonic for vigorous plant growth.',
    brands: ['MooVeda'],
    describe: (brand, variant) =>
      `${variant.productType} by ${brand}, a traditional panchagavya blend made with five cow-based ingredients. Dilute with water to nourish plants from root to leaf and support strong, natural growth in your garden.`,
    variants: [
      { name: 'VedaGrow Panchagavya Plant Tonic', productType: 'Panchagavya Plant Tonic', size: '500 ml', price: 249, originalPrice: 299 },
    ],
  },
  {
    slug: 'cattle-feed',
    folder: 'Feed',
    label: 'Cattle Feed',
    navLabel: 'Cattle Feed',
    description: 'Balanced, wholesome feed for healthy, contented cattle.',
    brands: ['FarmCare', 'MooHarvest', 'DesiRoots', 'NatureCow', 'GreenPastures', 'OrganicRoots', 'PureMoo'],
    describe: (brand, variant) =>
      `${variant.productType} by ${brand}, thoughtfully blended grains and natural nutrition for everyday herd wellbeing. A balanced feed that supports digestion, condition and steady milk production.`,
    variants: [
      { name: 'FarmRoot Cattle Feed', productType: 'Balanced Cattle Feed', size: '10 kg', price: 399, originalPrice: 479 },
      { name: 'MooHarvest Feed Pellets', productType: 'Cow Feed Pellets', size: '25 kg', price: 999, originalPrice: 1199 },
      { name: 'Desi Cow Nutrition Mix', productType: 'Cow Nutrition Mix', size: '5 kg', price: 249, originalPrice: 299 },
      { name: 'Milk Booster Cattle Feed', productType: 'Milk Booster Feed', size: '10 kg', price: 449, originalPrice: 529 },
      { name: 'Green Pasture Feed', productType: 'Green Cattle Feed', size: '25 kg', price: 1099, originalPrice: 1299 },
      { name: 'Organic Cattle Feed', productType: 'Organic Cow Feed', size: '5 kg', price: 279, originalPrice: 329 },
      { name: 'Everyday Cow Feed', productType: 'Cow Feed', size: '10 kg', price: 369, originalPrice: 439 },
    ],
  },
  {
    slug: 'oil',
    folder: 'Oil',
    label: 'Herbal Oil',
    navLabel: 'Herbal Oil',
    description: 'Cow-based herbal oils for massage, hair and everyday care.',
    brands: ['MooVeda', 'DesiRoots', 'NatureCow', 'GoldenGraze', 'FarmCare', 'OrganicRoots', 'EarthBloom', 'PureMoo', 'GreenPastures', 'FreshFields', 'DairyDew', 'MooHarvest'],
    describe: (brand, variant) =>
      `${variant.productType} by ${brand}, a cow-based herbal blend made with time-honoured ingredients. Warm a little between your palms and massage gently for comforting everyday care.`,
    variants: [
      { name: 'MooVeda Cow Herbal Oil', productType: 'Cow-Based Herbal Massage Oil', size: '200 ml', price: 249, originalPrice: 299 },
      { name: 'Desi Roots Joint Care Oil', productType: 'Cow Herbal Joint Oil', size: '100 ml', price: 179, originalPrice: 209 },
      { name: 'NatureCow Hair Growth Oil', productType: 'Cow Herbal Hair Oil', size: '200 ml', price: 229, originalPrice: 279 },
      { name: 'Golden Graze Massage Oil', productType: 'Cow Herbal Body Oil', size: '500 ml', price: 499, originalPrice: 599 },
      { name: 'FarmCare Cattle Oil', productType: 'Cow Herbal Oil', size: '500 ml', price: 399, originalPrice: 479 },
      { name: 'OrganicRoots Skin Oil', productType: 'Cow Herbal Skin Oil', size: '100 ml', price: 199, originalPrice: 239 },
      { name: 'EarthBloom Relaxing Oil', productType: 'Cow Herbal Relaxation Oil', size: '200 ml', price: 269, originalPrice: 319 },
      { name: 'PureMoo Baby Massage Oil', productType: 'Cow Milk Baby Oil', size: '200 ml', price: 289, originalPrice: 349 },
      { name: 'GreenPastures Pain Relief Oil', productType: 'Cow Herbal Pain Oil', size: '100 ml', price: 189, originalPrice: 229 },
      { name: 'FreshFields Hair Oil', productType: 'Cow Herbal Hair Oil', size: '500 ml', price: 449, originalPrice: 529 },
      { name: 'DairyDew Body Oil', productType: 'Cow Herbal Body Oil', size: '200 ml', price: 239, originalPrice: 289 },
      { name: 'MooHarvest Warm Oil', productType: 'Cow Herbal Massage Oil', size: '500 ml', price: 479, originalPrice: 569 },
    ],
  },
]

function encodePublicPath(...parts) {
  return '/' + ['products', ...parts].map((part) => encodeURIComponent(part)).join('/')
}

function compareNames(a, b) {
  return a.localeCompare(b, 'en', { numeric: true })
}

function seededNumber(categoryIndex, itemIndex) {
  let value = Math.imul(categoryIndex + 7, 2654435761) ^ Math.imul(itemIndex + 13, 1597334677)
  value = (value ^ (value >>> 15)) >>> 0
  value = Math.imul(value, 2246822519) >>> 0
  return (value ^ (value >>> 13)) >>> 0
}

function collectFiles(def) {
  if (def.rootImages) {
    return def.rootImages.map((file) => ({ file, publicPath: encodePublicPath(file), sourcePath: path.join(productsDir, file) }))
  }

  const dir = path.join(productsDir, def.folder)
  if (!fs.existsSync(dir)) throw new Error(`Missing category folder: ${dir}`)

  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE_RE.test(file))
    .sort(compareNames)
    .map((file) => ({
      file,
      publicPath: encodePublicPath(def.folder, file),
      sourcePath: path.join(dir, file),
    }))
}

const manifest = []
const products = []
const categoryCounts = []
let sequence = 0

CATEGORY_DEFS.forEach((def, categoryIndex) => {
  const files = collectFiles(def)

  if (files.length !== def.variants.length) {
    throw new Error(
      `${def.folder || def.slug} has ${files.length} usable images but ${def.variants.length} product variants were defined.`,
    )
  }

  files.forEach((entry, itemIndex) => {
    if (!fs.existsSync(entry.sourcePath)) throw new Error(`Image not found: ${entry.sourcePath}`)

    const variant = def.variants[itemIndex]
    const brand = def.brands[itemIndex % def.brands.length]
    const seed = seededNumber(categoryIndex, itemIndex)
    const rating = Math.round((3.7 + (seed % 13) / 10) * 10) / 10
    const reviewCount = 42 + (seed % 880)
    const discount = Math.round(((variant.originalPrice - variant.price) / variant.originalPrice) * 100)
    const inStock = itemIndex === 0 || seed % 11 !== 0
    const id = `${def.slug}-${String(itemIndex + 1).padStart(3, '0')}`
    const thumbnail = `/products/thumbs/${def.slug}/${def.slug}-${String(itemIndex + 1).padStart(2, '0')}.jpg`

    const record = {
      id,
      name: variant.name,
      brand,
      category: def.slug,
      categoryLabel: def.label,
      productType: variant.productType,
      price: variant.price,
      originalPrice: variant.originalPrice,
      discount,
      size: variant.size,
      image: entry.publicPath,
      thumbnail,
      sourceFile: def.rootImages ? entry.file : `${def.folder}/${entry.file}`,
      rating,
      reviewCount,
      description: def.describe(brand, variant),
      inStock,
      addedAt: new Date(Date.UTC(2026, 11, 1) - (sequence * 2 + categoryIndex) * 86400000).toISOString(),
      featuredRank: 0,
    }

    products.push(record)
    sequence += 1

    manifest.push({
      id,
      category: def.slug,
      source: entry.publicPath,
      sourceFile: entry.sourcePath,
      thumbnail,
    })
  })

  categoryCounts.push({ slug: def.slug, label: def.label, navLabel: def.navLabel, description: def.description, count: files.length })
})

// Build a varied "Recommended" order by interleaving every category.
const buckets = CATEGORY_DEFS.map((def) => products.filter((product) => product.category === def.slug))
let rank = 0
let bucketIndex = 0
let hasMore = true
while (hasMore) {
  hasMore = false
  buckets.forEach((bucket) => {
    if (bucket[bucketIndex]) {
      bucket[bucketIndex].featuredRank = rank
      rank += 1
      hasMore = true
    }
  })
  bucketIndex += 1
}

const sizes = [...new Set(products.map((product) => product.size))].sort((a, b) => {
  const parse = (value) => {
    const match = value.match(/([\d.]+)\s*(ml|l|g|kg)/i)
    if (!match) return { group: 3, amount: Number(value.replace(/\D/g, '')) || 0 }
    const amount = Number(match[1])
    const unit = match[2].toLowerCase()
    if (unit === 'ml') return { group: 0, amount }
    if (unit === 'l') return { group: 0, amount: amount * 1000 }
    if (unit === 'g') return { group: 1, amount }
    return { group: 1, amount: amount * 1000 }
  }
  const parsedA = parse(a)
  const parsedB = parse(b)
  return parsedA.group - parsedB.group || parsedA.amount - parsedB.amount || a.localeCompare(b)
})

const brands = [...new Set(products.map((product) => product.brand))].sort((a, b) => a.localeCompare(b))
const minPrice = Math.floor(Math.min(...products.map((product) => product.price)) / 10) * 10
const maxPrice = Math.ceil(Math.max(...products.map((product) => product.price)) / 10) * 10

const generatedAt = new Date().toISOString()

const serializeProduct = (product) =>
  `  ${JSON.stringify(product, null, 2).replace(/\n/g, '\n  ')},`

const groups = CATEGORY_DEFS.map((def) => {
  const rows = products.filter((product) => product.category === def.slug)
  return `  // ${def.label} — ${rows.length} product${rows.length === 1 ? '' : 's'}\n${rows.map(serializeProduct).join('\n')}`
}).join('\n\n')

const output = `/**
 * AUTO-GENERATED FILE — do not edit the product array by hand unless you also
 * keep the image folders in sync. Regenerate with:
 *
 *   node scripts/generate-products.mjs
 *
 * All prices, ratings, brands and stock states are demonstration data. The
 * source images live in public/products/<category>/ and are never modified.
 * Generated at: ${generatedAt}
 */

import { assetUrl } from '../utils/assetUrl.js'

const productData = [
${groups}
]

// Respect Vite's base path (e.g. "/SarvaDhenu/") for public-folder images.
export const products = productData.map((product) => ({
  ...product,
  image: assetUrl(product.image),
  thumbnail: assetUrl(product.thumbnail),
}))

export const categories = ${JSON.stringify(categoryCounts, null, 2)}

export const brands = ${JSON.stringify(brands, null, 2)}

export const sizes = ${JSON.stringify(sizes, null, 2)}

export const priceBounds = ${JSON.stringify({ min: minPrice, max: maxPrice }, null, 2)}

export const productMap = Object.fromEntries(products.map((product) => [product.id, product]))

export const categoryMap = Object.fromEntries(categories.map((category) => [category.slug, category]))
`

fs.mkdirSync(path.dirname(dataFile), { recursive: true })
fs.writeFileSync(dataFile, output, 'utf8')
fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2), 'utf8')

console.log(`Generated ${products.length} products across ${categoryCounts.length} categories.`)
console.log(`Wrote ${path.relative(projectRoot, dataFile)} and ${path.relative(projectRoot, manifestFile)}.`)
categoryCounts.forEach((category) => console.log(`  ${category.label}: ${category.count}`))

const outOfStock = products.filter((product) => !product.inStock)
console.log(`Out of stock demo items: ${outOfStock.length}`)
console.log(`Sizes: ${sizes.length}, brands: ${brands.length}, price range: ₹${minPrice}–₹${maxPrice}`)
