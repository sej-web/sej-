import { SupplementProduct } from '../types';

export const SUPPLEMENTS_DATA: SupplementProduct[] = [
  // CREATINE
  {
    id: 'supp-wellcore-creatine',
    name: 'Wellcore Micronised Creatine Monohydrate',
    brand: 'Wellcore',
    category: 'CREATINE',
    priceInr: 599,
    mrpInr: 749,
    packSize: '100g Jar',
    servings: 33,
    flavor: 'Unflavoured',
    keyMetric: '3g Pure Creatine / Serving',
    description:
      'Lab-tested 100% pure micronised creatine monohydrate engineered for rapid water solubility, peak ATP regeneration, and progressive strength gains.',
    highlights: [
      'Zero fillers, added sugar, or artificial binders',
      'Ultra-fine micronised mesh for zero gritty residue',
      'Supports explosive power and muscle cell hydration'
    ],
    imageUrl: '/images/wellcore-micronised-creatine-100g.webp',
    imageAlt: 'Wellcore Micronised Creatine Monohydrate 100g unflavoured jar with steel scoop under ₹1,000',
    imageFileName: 'wellcore-micronised-creatine-100g.webp',
    imageCaption: 'Wellcore Creatine 100g · 33 servings · Pure micronised monohydrate at ₹599.',
    availability: 'In Stock'
  },
  {
    id: 'supp-mb-creamp',
    name: 'MuscleBlaze CreAMP Creatine Monohydrate',
    brand: 'MuscleBlaze',
    category: 'CREATINE',
    priceInr: 549,
    mrpInr: 699,
    packSize: '100g Jar',
    servings: 33,
    flavor: 'Citrus Blast',
    keyMetric: 'CreAbsorb Bioavailability Formula',
    description:
      'Pure creatine monohydrate fortified with MuscleBlaze CreAbsorb technology to maximize cellular uptake and prevent stomach discomfort.',
    highlights: [
      'Enhanced absorption matrix reduces GI bloating',
      'Refreshing citrus profile mixes cleanly in cold water',
      'Batch-tested purity verified for competitive lifters'
    ],
    imageUrl: '/images/muscleblaze-creamp-creatine-100g.webp',
    imageAlt: 'MuscleBlaze CreAMP Creatine Monohydrate 100g Citrus Blast jar priced under ₹1,000',
    imageFileName: 'muscleblaze-creamp-creatine-100g.webp',
    imageCaption: 'MuscleBlaze CreAMP 100g · Citrus Blast · Enhanced bioavailability at ₹549.',
    availability: 'In Stock'
  },
  {
    id: 'supp-nakpro-creatine',
    name: 'Nakpro Micronised Creatine Monohydrate',
    brand: 'Nakpro',
    category: 'CREATINE',
    priceInr: 499,
    mrpInr: 699,
    packSize: '250g Pack',
    servings: 83,
    flavor: 'Unflavoured',
    keyMetric: '83 Servings · 200 Mesh Purity',
    description:
      'High-value 250g unflavoured micronised creatine monohydrate tested for heavy metals and label accuracy under ₹500.',
    highlights: [
      'Nearly 3 months of daily 3g saturation per pack',
      'Mixes seamlessly into whey shakes or intra-workout water',
      'Trustified third-party lab verified purity'
    ],
    imageUrl: '/images/nakpro-micronised-creatine-250g.webp',
    imageAlt: 'Nakpro Micronised Creatine Monohydrate 250g 83-serving pack under ₹500',
    imageFileName: 'nakpro-micronised-creatine-250g.webp',
    imageCaption: 'Nakpro Creatine 250g · 83 servings · Lab-verified purity at ₹499.',
    availability: 'In Stock'
  },

  // WHEY PROTEIN
  {
    id: 'supp-mb-biozyme-whey',
    name: 'MuscleBlaze Biozyme Performance Whey',
    brand: 'MuscleBlaze',
    category: 'WHEY PROTEIN',
    priceInr: 849,
    mrpInr: 999,
    packSize: '5 Sachets (180g)',
    servings: 5,
    flavor: 'Rich Chocolate',
    keyMetric: '25g Protein · 5.51g BCAA / Sachet',
    description:
      'Convenient 5-sachet gym bag pack featuring clinically tested Enhanced Absorption Formula (EAF) for effortless protein digestion.',
    highlights: [
      '50% higher protein absorption compared to standard whey',
      'Single-serve sachets ideal for locker room or travel',
      'Informed Choice UK certified for clean athletic use'
    ],
    imageUrl: '/images/whey-protein-sachets-travel-pack.webp',
    imageAlt: 'MuscleBlaze Biozyme Performance Whey 5-sachet Rich Chocolate pack with shaker under ₹1,000',
    imageFileName: 'whey-protein-sachets-travel-pack.webp',
    imageCaption: 'MuscleBlaze Biozyme Whey · 25g protein per sachet · 5-pack at ₹849.',
    availability: 'In Stock'
  },
  {
    id: 'supp-nakpro-perform-whey',
    name: 'Nakpro Perform Whey Protein Concentrate',
    brand: 'Nakpro',
    category: 'WHEY PROTEIN',
    priceInr: 899,
    mrpInr: 1199,
    packSize: '500g Pouch',
    servings: 15,
    flavor: 'Double Rich Chocolate',
    keyMetric: '24g Protein · 5.3g BCAA / Scoop',
    description:
      'Imported ultra-filtered whey protein concentrate delivering 24g of complete protein per 33g serving without exceeding your ₹1,000 budget.',
    highlights: [
      'No amino spiking, soy protein, or added table sugar',
      'Digestive enzyme blend for smooth post-training uptake',
      'Full 500g half-kilo pouch priced under ₹900'
    ],
    imageUrl: '/images/whey-protein-sachets-travel-pack.webp',
    imageAlt: 'Nakpro Perform Whey Protein Concentrate 500g pouch Double Rich Chocolate under ₹1,000',
    imageFileName: 'whey-protein-sachets-travel-pack.webp',
    imageCaption: 'Nakpro Perform Whey 500g · 24g protein/scoop · 15 servings at ₹899.',
    availability: 'In Stock'
  },
  {
    id: 'supp-wellcore-whey-pack',
    name: 'Wellcore Whey Performance Trial Box',
    brand: 'Wellcore',
    category: 'WHEY PROTEIN',
    priceInr: 799,
    mrpInr: 949,
    packSize: '5 Sachets (175g)',
    servings: 5,
    flavor: 'Belgian Cocoa',
    keyMetric: '24g Protein · Zero Added Sugar',
    description:
      'Clean whey isolate and concentrate travel sachets engineered for busy professionals hitting daily protein intake targets on the go.',
    highlights: [
      'Fast-digesting whey blend for post-barbell recovery',
      'Zero artificial preservatives or thickener gums',
      'Pre-portioned 35g sachets ready for club shaker bottles'
    ],
    imageUrl: '/images/whey-protein-sachets-travel-pack.webp',
    imageAlt: 'Wellcore Whey Performance 5-sachet Belgian Cocoa box with shaker under ₹1,000',
    imageFileName: 'whey-protein-sachets-travel-pack.webp',
    imageCaption: 'Wellcore Whey Trial Box · 24g clean protein/sachet · Zero sugar at ₹799.',
    availability: 'In Stock'
  },

  // PRE-WORKOUT
  {
    id: 'supp-mb-pre-200',
    name: 'MuscleBlaze Pre-Workout 200 Xtreme',
    brand: 'MuscleBlaze',
    category: 'PRE-WORKOUT',
    priceInr: 579,
    mrpInr: 749,
    packSize: '100g Jar',
    servings: 20,
    flavor: 'Fruit Punch',
    keyMetric: '200mg Caffeine + L-Theanine',
    description:
      'Focused training ignition pairing 200mg caffeine with L-Theanine and Beta-Alanine for locked-in intensity without post-session jitters.',
    highlights: [
      '20 full training sessions under ₹600',
      'Balanced caffeine-to-theanine ratio for mental clarity',
      'Beta-Alanine buffers lactic fatigue on heavy sets'
    ],
    imageUrl: '/images/muscleblaze-pre-workout-200-xtreme.webp',
    imageAlt: 'MuscleBlaze Pre-Workout 200 Xtreme 100g Fruit Punch jar with steel shaker under ₹1,000',
    imageFileName: 'muscleblaze-pre-workout-200-xtreme.webp',
    imageCaption: 'MuscleBlaze 200 Xtreme · 20 servings · 200mg caffeine focus at ₹579.',
    availability: 'In Stock'
  },
  {
    id: 'supp-wellcore-dynamite',
    name: 'Wellcore Dynamite Pre-Workout',
    brand: 'Wellcore',
    category: 'PRE-WORKOUT',
    priceInr: 799,
    mrpInr: 999,
    packSize: '150g Jar',
    servings: 15,
    flavor: 'Blue Raspberry',
    keyMetric: 'L-Citrulline + Clean Energy Matrix',
    description:
      'High-clarity pre-workout formulated with Citrulline Malate, Beta-Alanine, and clean stimulants for sustained MetCon and barbell output.',
    highlights: [
      'Promotes nitric oxide blood flow and muscular endurance',
      'Zero crash formula ideal for early-morning sessions',
      'Electrolyte support for heavy sweat classes'
    ],
    imageUrl: '/images/wellcore-dynamite-pre-workout-150g.webp',
    imageAlt: 'Wellcore Dynamite Pre-Workout 150g Blue Raspberry jar beside frosted shaker under ₹1,000',
    imageFileName: 'wellcore-dynamite-pre-workout-150g.webp',
    imageCaption: 'Wellcore Dynamite 150g · Blue Raspberry · Citrulline pump at ₹799.',
    availability: 'In Stock'
  },
  {
    id: 'supp-nakpro-preworkout',
    name: 'Nakpro Pre-Workout Energizing Formula',
    brand: 'Nakpro',
    category: 'PRE-WORKOUT',
    priceInr: 599,
    mrpInr: 849,
    packSize: '200g Jar',
    servings: 20,
    flavor: 'Green Apple',
    keyMetric: 'L-Arginine + Beta-Alanine + B-Vitamins',
    description:
      'Everyday budget-friendly pre-workout delivering sustained training drive, vascular pump, and crisp hydration under ₹600.',
    highlights: [
      '2000mg Beta-Alanine and L-Citrulline support per scoop',
      'Enriched with Vitamin B3, B6, and B12 for energy metabolism',
      'Clean green apple taste with zero chalky aftertaste'
    ],
    imageUrl: '/images/wellcore-dynamite-pre-workout-150g.webp',
    imageAlt: 'Nakpro Pre-Workout Energizing Formula 200g Green Apple jar under ₹600',
    imageFileName: 'wellcore-dynamite-pre-workout-150g.webp',
    imageCaption: 'Nakpro Pre-Workout 200g · 20 servings · Green Apple drive at ₹599.',
    availability: 'In Stock'
  }
];
