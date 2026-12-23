// This catalogue describes ideas for a brief. Availability and batch sizes are quoted per project.
export const categories = [
  {
    id: 'sports', title: 'Sports nutrition', format: 'powder', altFormat: 'sachet',
    intro: 'Compare protein sources, flavours and pack sizes for training ranges, from single servings to retail tubs.',
    choices: ['Flavour and sweetener preference', 'Serving size and scoop', 'Number of packs per flavour'],
    formulae: [
      ['Whey protein isolate', 'Discuss dairy sourcing, flavour samples and how the powder mixes in water.', 'Performance'],
      ['Plant-based blend', 'Compare pea and brown rice blends and ask for a review of vegan sourcing requirements.', 'Vegan'],
      ['Mass gainer', 'Select the protein and carbohydrate blend, tub size and serving count.', 'Performance'],
      ['Pre-workout formula', 'Specify the flavour, pack size and any ingredients to exclude.', 'Energy'],
      ['Creatine monohydrate', 'Compare an unflavoured powder in a jar with single-serve sachets.', 'Performance'],
      ['BCAA complex', 'Choose a flavour profile and a pack format for the amino acid blend.', 'Performance'],
    ],
    question: 'Can I start with two flavours?',
    answer: 'Send the quantity for each flavour separately. The team can then check the minimum batch for each blend and quote for the two label designs.',
  },
  {
    id: 'pediatric', title: 'Paediatric nutrition', format: 'sachet', altFormat: 'powder',
    intro: 'Plan a children’s range around the intended age group, flavour and pack design. Include your technical review requirements in the brief.',
    choices: ['Intended age group and market', 'Format and flavour samples', 'Packaging and labelling review'],
    formulae: [
      ['Multivitamin drops', 'Specify the bottle size and preferred dropper design for review.', 'Wellness'],
      ['Calcium and vitamin D syrup', 'Compare flavour samples and discuss measuring accessories.', 'Wellness'],
      ['Iron supplement', 'Outline the proposed format and your sensory review requirements.', 'Wellness'],
      ['Probiotic powder', 'Discuss single-serve packs, storage information and stability documentation.', 'Wellness'],
    ],
    question: 'What should my technical team provide?',
    answer: 'Include the intended age group, target country and packaging brief. Identify who will review the proposed formula and sign off on the finished label.',
  },
  {
    id: 'orthopedics', title: 'Bone and joint nutrition', format: 'tablet', altFormat: 'powder',
    intro: 'Compare mineral tablets, vitamin blends and collagen powders for a bone and joint range.',
    choices: ['Mineral or collagen source', 'Tablet shape or powder flavour', 'Container and retail pack size'],
    formulae: [
      ['Calcium + vitamin D3', 'Compare tablet shapes, coatings and bottle counts.', 'Wellness'],
      ['Glucosamine complex', 'Specify the preferred ingredient source and required declarations.', 'Wellness'],
      ['Collagen peptides', 'Review unflavoured or flavoured powder samples in jars or pouches.', 'Wellness'],
      ['Vitamin K2 + D3', 'Discuss a combined vitamin brief and suitable retail pack sizes.', 'Wellness'],
    ],
    question: 'How do I compare a tablet with a powder?',
    answer: 'Request two quotes with the same intended serving count. Include the tablet count per bottle and the target weight per powder pack.',
  },
  {
    id: 'immunity', title: 'Immune health', format: 'capsule', altFormat: 'tablet',
    intro: 'Develop a vitamin, mineral or botanical range and compare capsule and tablet options for your brand.',
    choices: ['Vitamin and mineral preferences', 'Botanical sourcing requirements', 'Bottle or blister pack count'],
    formulae: [
      ['Vitamin C complex', 'Discuss a vitamin C blend with optional bioflavonoids.', 'Wellness'],
      ['Zinc + vitamin C', 'Compare a combined tablet with a capsule format.', 'Wellness'],
      ['Elderberry extract', 'Request botanical sourcing and specification details.', 'Wellness'],
      ['Advanced multivitamin', 'Outline a broader blend of vitamins and minerals for review.', 'Wellness'],
    ],
    question: 'Can I compare different pack counts?',
    answer: 'Yes. List each count and the estimated number of bottles you need. Ask for separate ingredient, packaging and artwork costs.',
  },
  {
    id: 'cardio', title: 'Heart health', format: 'softgel', altFormat: 'capsule',
    intro: 'Explore softgels for oils and capsules for botanical extracts. Compare ingredient sourcing, pack counts and documentation.',
    choices: ['Oil or botanical source', 'Shell material and colour', 'Storage and testing documents'],
    formulae: [
      ['Omega-3 fish oil', 'Discuss EPA and DHA specifications and the origin of the oil.', 'Wellness'],
      ['CoQ10 complex', 'Compare carrier options and softgel pack sizes.', 'Wellness'],
      ['Garlic extract', 'Review extract specifications and packaging options.', 'Wellness'],
      ['Hawthorn berry', 'Outline your botanical sourcing and documentation needs.', 'Wellness'],
    ],
    question: 'Can I ask for product-specific test reports?',
    answer: 'Include the oil or extract specification in your request and list the reports you need. The team can confirm which documents are available for that product.',
  },
  {
    id: 'hair-skin', title: 'Hair and skin', format: 'capsule', altFormat: 'sachet',
    intro: 'Create a beauty supplement range with biotin blends, collagen powders and botanical ingredients in retail or travel packs.',
    choices: ['Origin of collagen or botanicals', 'Flavour and finish of the powder', 'Sample sachet or retail jar'],
    formulae: [
      ['Biotin complex', 'Discuss a capsule range with biotin, zinc and selected vitamins.', 'Beauty'],
      ['Marine collagen', 'Compare flavour options for collagen peptides in travel sachets or jars.', 'Beauty'],
      ['Skin nutrition blend', 'Consider vitamins C and E alongside your preferred botanical ingredients.', 'Beauty'],
      ['Hair nutrition blend', 'Outline the B vitamins and botanical sources for technical review.', 'Beauty'],
    ],
    question: 'Can I review the flavour before ordering retail packs?',
    answer: 'Request a sample review in the project brief. Name the flavour, preferred sweetener and intended pack so the team can outline sampling costs and timings.',
  },
  {
    id: 'hepatic', title: 'Liver health', format: 'capsule', altFormat: 'tablet',
    intro: 'Compare botanical extracts, ingredient documentation and finished pack options for a liver health range.',
    choices: ['Botanical names and sources', 'Required extract specifications', 'Capsule shell and pack count'],
    formulae: [
      ['Milk thistle extract', 'Request the ingredient specification and silymarin documentation.', 'Wellness'],
      ['Botanical complex', 'Discuss a blend of milk thistle, dandelion and artichoke extracts.', 'Wellness'],
      ['NAC + selenium', 'Share your target market and the technical review needed for this combination.', 'Wellness'],
      ['Traditional herbal blend', 'List the herbs and extract sources your brand would like to assess.', 'Wellness'],
    ],
    question: 'How should I define a botanical ingredient?',
    answer: 'Send the common and botanical names, plant part, desired extract specification and any supplier documentation you already have.',
  },
  {
    id: 'eye', title: 'Eye care', format: 'softgel', altFormat: 'capsule',
    intro: 'Compare carotenoid blends, omega-3 oils and vitamin combinations. Specify ingredient sources and the pack you want to launch.',
    choices: ['Preferred ingredient source', 'Oil or dry blend', 'Shell type and number per pack'],
    formulae: [
      ['Lutein + zeaxanthin', 'Discuss marigold extract sourcing and a suitable format.', 'Wellness'],
      ['Eye vitamin complex', 'Select vitamin and mineral options for the formulation review.', 'Wellness'],
      ['Omega-3 eye formula', 'Ask about DHA specifications, oil source and softgel counts.', 'Wellness'],
      ['Bilberry + lutein', 'Compare botanical documentation and capsule shell options.', 'Wellness'],
    ],
    question: 'Can I compare oil and dry formats?',
    answer: 'Ask the team to assess both versions against the same ingredient brief. Compare pack sizes, sampling requirements and minimum runs before choosing.',
  },
];

export function enquiry(topic) {
  return '/contact/?topic=' + encodeURIComponent(topic);
}

export function pageMeta(title, description, url, image = '/admire-nutra-logo.png') {
  const sharing = { title: title + ' | Admire Nutra', description, images: [image] };
  return {
    title, description, alternates: { canonical: url },
    openGraph: { ...sharing, url, type: 'website' },
    twitter: { ...sharing, card: 'summary_large_image' },
  };
}
