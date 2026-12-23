export const productForms = [
  {
    id: 'powder',
    name: 'Powder',
    image: '/protein-image.jpeg',
    eyebrow: 'Flexible powdered nutrition',
    title: 'Powder manufacturing',
    description: 'Compare flavours, mixability and serving sizes for protein powders, daily greens and hydration blends.',
    features: ['Protein and wellness blends', 'Custom flavour development', 'Jar, pouch and bulk packing', 'Controlled blending and testing'],
    demoProducts: [
      { name: 'Premium Whey Protein', category: 'Sports Nutrition', pack: '1 kg Jar' },
      { name: 'Daily Greens Blend', category: 'Health & Wellness', pack: '300 g Jar' },
      { name: 'Electrolyte Hydration Mix', category: 'Active Nutrition', pack: '250 g Pouch' },
    ],
  },
  {
    id: 'tablet',
    name: 'Tablets',
    eyebrow: 'Solid formats',
    title: 'Tablet manufacturing',
    description: 'Compare tablet shapes and coatings for vitamin and mineral ranges, then choose a bottle or blister pack.',
    features: ['Coated and uncoated options', 'Multiple shapes and sizes', 'Batch consistency checks', 'Bottle and blister support'],
    demoProducts: [
      { name: 'Daily Multivitamin', category: 'General Wellness', pack: '60 Tablets' },
      { name: 'Calcium + Vitamin D3', category: 'Bone Health', pack: '60 Tablets' },
      { name: 'Vitamin C + Zinc', category: 'Immunity', pack: '30 Tablets' },
    ],
  },
  {
    id: 'capsule',
    name: 'Capsules',
    eyebrow: 'Custom capsule fills',
    title: 'Capsule manufacturing',
    description: 'Specify the shell material and fill weight for botanical or vitamin blends, then compare bottle counts and bulk options.',
    features: ['Vegetarian capsule options', 'Custom ingredient blends', 'Accurate fill-weight control', 'Bottle and bulk formats'],
    demoProducts: [
      { name: 'Ashwagandha Extract', category: 'Stress Support', pack: '60 Capsules' },
      { name: 'Hair, Skin & Nails', category: 'Beauty Wellness', pack: '60 Capsules' },
      { name: 'Liver Support Blend', category: 'Hepatic Wellness', pack: '30 Capsules' },
    ],
  },
  {
    id: 'softgel',
    name: 'Softgels',
    eyebrow: 'Oil-based fills',
    title: 'Softgel manufacturing',
    description: 'Explore oil-based formulations, shell materials and retail bottle counts for omega-3 oils and vitamin blends.',
    features: ['Oil-based formulations', 'Easy-to-swallow formats', 'Multiple count options', 'Partner sourcing review'],
    demoProducts: [
      { name: 'Omega 3 Fish Oil', category: 'Heart Wellness', pack: '60 Softgels' },
      { name: 'Vitamin D3', category: 'Daily Wellness', pack: '90 Softgels' },
      { name: 'CoQ10 Complex', category: 'Active Ageing', pack: '60 Softgels' },
    ],
  },
  {
    id: 'sachet',
    name: 'Sachets',
    eyebrow: 'Portable single servings',
    title: 'Sachet manufacturing',
    description: 'Choose single servings for samples, travel packs or retail cartons. Compare the fill weight, film and print options.',
    features: ['Single-serve packaging', 'Custom printed laminates', 'Powder and granule formats', 'Retail-ready secondary packing'],
    demoProducts: [
      { name: 'Instant Energy Drink Mix', category: 'Energy', pack: '20 Sachets' },
      { name: 'Collagen Beauty Blend', category: 'Beauty Nutrition', pack: '30 Sachets' },
      { name: 'Hydration Mix', category: 'Hydration', pack: '10 Sachets' },
    ],
  },
  {
    id: 'effervescent-tablets',
    name: 'Effervescent Tablets',
    eyebrow: 'Tablets that dissolve in water',
    title: 'Effervescent Tablets',
    description: 'Explore tablets designed to fizz and dissolve in water. Discuss flavour, serving size, dissolution time and moisture protection for your product.',
    features: ['Dissolution time and water volume', 'Flavour and sweetness targets', 'Tablet size and serving weight', 'Moisture-resistant packaging'],
    demoProducts: [
      { name: 'Electrolyte Drink Tablets', category: 'Hydration', pack: '10-tablet tube' },
      { name: 'Vitamin C Drink Tablets', category: 'Daily Wellness', pack: '20-tablet tube' },
    ],
  },
];

export function getProductForm(id) {
  return productForms.find((item) => item.id === id);
}
