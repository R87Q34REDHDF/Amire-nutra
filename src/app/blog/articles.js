// The listing, article routes, related links and sharing previews use the same records.
export const articles = [
  {
    slug: 'future-of-whey-2026-ingredient-trends',
    category: 'Ingredient trends',
    title: 'How to brief a whey protein launch in 2026',
    description: 'Compare whey sources, decide what belongs on the ingredient list and plan a taste test before committing to a production run.',
    image: '/Future of Whey.jpeg',
    alt: 'A spoon lifting a sample of pale protein powder',
    sections: [
      {
        title: 'Start with the way people will mix it',
        text: 'Picture the first shake a customer makes. Will they use a bottle of cold water at the gym or a blender with milk at home? Tell the formulation team which experience matters most. If cold water is the priority, ask for samples you can compare in a shaker bottle.',
      },
      {
        title: 'Compare ingredients against the same brief',
        text: 'You might be considering whey concentrate, isolate or a blend with plant protein. Ask for a comparison at the same pack weight, flavour and target price. For each option, request the ingredient list, the source of the whey and a description of any flavourings or sweeteners. Mark which ingredients your brand wants to avoid.',
      },
      {
        title: 'Give feedback the team can act on',
        text: 'Prepare each sample the same way and label the cups with simple codes. Record how easily the powder mixes, how sweet it tastes and what lingers after the first sip. A note like “keep the cocoa flavour and reduce the sweetness” gives the next sample a clear direction.',
      },
    ],
    example: 'We’re developing a chocolate whey powder for people who mix it with water after training. Please compare concentrate and isolate in a pouch, with the same flavour and pack weight. Include the ingredient list and cost per pack for each option.',
    topic: 'Whey protein samples',
    action: 'Discuss a whey project',
    service: { href: '/products/sports/', label: 'Explore sports nutrition' },
  },
  {
    slug: 'scaling-moqs-for-startup-success',
    category: 'Production planning',
    title: 'How to plan for minimum order quantities',
    description: 'Find out which minimum order quantities apply to your formula, flavour and packaging, then compare quotes for a manageable first batch.',
    image: '/blog-post2.jpeg',
    alt: 'An operator checking the controls of a production line',
    sections: [
      {
        title: 'Ask what the minimum covers',
        text: 'A minimum order quantity, or MOQ, is the smallest order a supplier will accept. For a powder, the manufacturer might quote a batch weight while the packaging supplier quotes a number of printed pouches. Ask both suppliers to translate their minimums into finished packs for your chosen fill weight.',
      },
      {
        title: 'Price a single flavour first',
        text: 'If you plan to launch chocolate and vanilla, ask whether both flavours can share one production minimum or need separate runs. Ask for a single-flavour quote first, then ask what a second flavour adds to production, artwork and packaging costs.',
      },
      {
        title: 'Check the cost of leftover packaging',
        text: 'List the finished packs you expect to receive, the total amount payable and any unused packaging you will own. Divide the total by the number of finished packs to compare the initial cash outlay per pack. Ask who stores any remaining pouches and whether you can use them on a repeat order.',
      },
    ],
    example: 'Please quote a first run of chocolate protein powder in a pouch. Show the minimum batch weight, number of finished packs and any unused packaging. How would a second flavour affect the order and the repeat lead time?',
    topic: 'Minimum order quantities for a first batch',
    action: 'Ask about minimum orders',
    service: { href: '/services/private-labeling/', label: 'Explore private labelling' },
  },
  {
    slug: 'hybrid-protein-formulations',
    category: 'Formulation',
    title: 'Developing a dairy and plant protein blend',
    description: 'Turn an idea for a hybrid protein powder into a sample brief with clear ingredient preferences, texture goals and packaging choices.',
    image: '/Plant Based.webp',
    alt: 'Beans, nuts and seeds surrounding a sign reading Plant Based Protein',
    sections: [
      {
        title: 'Explain why you want a blend',
        text: 'A hybrid protein powder combines different protein sources. For a whey and pea blend, explain what you want the plant ingredient to contribute. Is the ingredient mix part of your brand story, or are you comparing a new texture with an existing whey powder? Give the team one priority to guide the first samples.',
      },
      {
        title: 'Keep the comparison simple',
        text: 'Ask for two sample blends with the same flavour and sweetener. Have the team identify the protein sources in each sample, such as whey with pea or whey with brown rice. Keep your mixing method consistent so you can describe differences in thickness, graininess and aftertaste.',
      },
      {
        title: 'Review the pack alongside the sample',
        text: 'A brand name or pack illustration can leave the source of the protein unclear. If the recipe combines whey and plant ingredients, make both easy to identify. Review the ingredient wording and allergen information with a qualified reviewer before approving artwork. Record the sample code that matches the final pack.',
      },
    ],
    example: 'We want a vanilla blend that combines whey with a plant protein. Please compare pea and brown rice options using the same flavour. We’ll review texture in cold water and would like a draft ingredient list for each sample.',
    topic: 'Dairy and plant protein formulation',
    action: 'Discuss a hybrid blend',
    service: { href: '/services/custom-formulation/', label: 'Explore custom formulation' },
  },
]

export function articlePath(article) {
  return `/blog/${article.slug}/`
}

export function journalMetadata({ title, description, image, alt, slug }) {
  const url = slug ? articlePath({ slug }) : '/blog/'
  const images = [{ url: image, alt }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: slug ? 'article' : 'website',
      title,
      description,
      url,
      siteName: 'Admire Nutra',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
