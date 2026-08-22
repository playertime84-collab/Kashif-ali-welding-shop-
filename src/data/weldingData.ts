import { Project, ServiceItem, WhyUsItem } from '../types';

export const BUSINESS_INFO = {
  name: 'Kashif Ali Welding',
  fullName: 'Kashif Ali Welding Works',
  tagline: 'STRONG WELDS. BUILT TO LAST.',
  subtitle: 'Custom Fabrication & Welding Services in Lahore',
  phone: '+92 321 4095786',
  rawPhone: '923214095786',
  address: 'FFRG+2X3, Bhangali Rd, Lahore, Pakistan',
  plusCode: 'FFRG+2X3 Lahore',
  googleMapsUrl: 'https://maps.google.com/?q=FFRG%2B2X3+Bhangali+Rd+Lahore',
  establishedYear: 2005,
  experienceYears: 21,
  hours: 'Monday - Saturday: 8:00 AM - 8:30 PM',
  email: 'info@kashifaliwelding.com',
  aboutText:
    'Kashif Ali Welding Works is a family-run shop in Bhangali, Lahore, delivering quality custom fabrication and welding services since 2005. Our experienced team guarantees durability, precision craftsmanship, and heavy-duty structural strength on every job.',
};

export const HERO_SERVICES: ServiceItem[] = [
  {
    id: 'gate-grill',
    title: 'Gate & Grill Fabrication',
    shortDesc: 'Gate & Grill Fabrication & services in Lahore.',
    fullDesc:
      'Custom main entrance gates, ornamental window grills, safety railings, folding collapsible gates, and boundary wall grill fences tailored to your exact architectural specifications.',
    iconName: 'Fence',
    image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=800&q=80',
    features: [
      'Heavy-gauge wrought iron & mild steel',
      'Anti-rust primer & powder coating options',
      'Custom traditional & contemporary laser-cut patterns',
      'High-security lock integration',
    ],
  },
  {
    id: 'staircase',
    title: 'Structural & Staircase Welding',
    shortDesc: 'Custom Fabrication & Welding services in Lahore & surrounding region.',
    fullDesc:
      'Engineered metal stairs, spiral staircases, industrial mezzanine steel structures, warehouse I-beam trusses, and heavy load-bearing structural frameworks.',
    iconName: 'Building2',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    features: [
      'Precision load-bearing beam fabrication',
      'Floating single & double stringer stairs',
      'Industrial warehouse trusses & columns',
      'Full MIG / TIG structural code welding',
    ],
  },
  {
    id: 'vehicle-repair',
    title: 'Vehicle Body & Chassis Repair',
    shortDesc: 'Vehicle Body & Chassis Repair as a custom modern service.',
    fullDesc:
      'Heavy-duty truck body fabrication, pickup flatbed extensions, rickshaw & loader chassis reinforcements, commercial fleet frame straightening, and dump trailer repairs.',
    iconName: 'Truck',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
    features: [
      'Commercial truck bed custom builds',
      'Chassis rust remediation & reinforcement',
      'Heavy vehicle suspension bracket welding',
      'Drop-side cargo container fabrication',
    ],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'custom-gate-1',
    title: 'Custom Gate',
    category: 'gate',
    thumbnail: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=1200&q=80',
    summary: 'Double-leaf heavy wrought iron main entrance security gate for a residential villa in Lahore.',
    description:
      'Handcrafted heavy-gauge steel main entrance gate featuring ornate spear tops, reinforced hinges, decorative scrollwork, and double-coat anti-corrosion primer with matte black finish.',
    location: 'Bhangali / DHA Phase 6, Lahore',
    material: 'High-Tensile Mild Steel (14-Gauge) & Forged Iron',
    completionTime: '6 Days',
    warranty: '5 Years Structural Warranty',
    additionalImages: [
      'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 'steel-staircase-1',
    title: 'Steel Staircase',
    category: 'staircase',
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    summary: 'Architectural industrial open-riser steel staircase with solid wooden tread mounts and modern stringers.',
    description:
      'Designed and welded for a multi-level commercial office building. Features laser-cut steel channel stringers, concealed weld joints, pre-drilled hardwood tread plates, and safety handrail brackets.',
    location: 'Gulberg III, Lahore',
    material: 'C-Channel Structural Steel & 40mm Solid Plate',
    completionTime: '9 Days',
    warranty: '10 Years Structural Guarantee',
    additionalImages: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 'truck-body-repair-1',
    title: 'Truck Body Repair',
    category: 'vehicle',
    thumbnail: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    summary: 'Reinforced commercial utility truck bed, drop-side cargo container fabrication & frame alignment.',
    description:
      'Complete restoration and custom box fabrication for a light commercial carrier. Included sub-frame chassis rust replacement, heavy checkered-plate flooring, and reinforced locking latch pins.',
    location: 'Bhangali Workshop, Lahore',
    material: 'Diamond Tread Steel Plate & Rectangular Hollow Section (RHS)',
    completionTime: '4 Days',
    warranty: '2 Years Tough-Duty Warranty',
    additionalImages: [
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
    ],
  },
  {
    id: 'security-grills-2',
    title: 'Modern Window Grills & Balcony Railings',
    category: 'gate',
    thumbnail: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    summary: 'Minimalist geometric safety grills and outdoor terrace steel railings with electrostatic paint.',
    description:
      'Seamless welded square-pipe safety grills for residential windows. Smooth ground seams and rust-proof primer guarantee longevity against Lahore monsoon seasons.',
    location: 'Johar Town, Lahore',
    material: 'Cold-Rolled Square Steel Tubing (16-Gauge)',
    completionTime: '5 Days',
    warranty: '5 Years Warranty',
  },
  {
    id: 'warehouse-truss-3',
    title: 'Industrial Roof Trusses & Shed Fabrication',
    category: 'structural',
    thumbnail: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    summary: 'Heavy span industrial warehouse roof trusses and gantry crane support brackets.',
    description:
      'Engineered metal framework for a manufacturing workshop. Designed for rapid assembly, wind-load compliance, and long-span column-free open space.',
    location: 'Ferozepur Road Industrial Area, Lahore',
    material: 'Hot-Rolled Structural Steel Angles & Channels',
    completionTime: '14 Days',
    warranty: '15 Years Structural Guarantee',
  },
  {
    id: 'custom-tanker-4',
    title: 'Stainless Steel Liquid Tank & Chassis Mount',
    category: 'custom',
    thumbnail: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    summary: 'Custom TIG welded 304 food-grade stainless steel storage tank and reinforced cradle.',
    description:
      'Precision purge TIG welding ensuring sanitary welds and zero leakage under hydraulic pressure testing.',
    location: 'Kot Lakhpat, Lahore',
    material: 'Grade 304 Stainless Steel (SS304)',
    completionTime: '7 Days',
    warranty: '3 Years Guarantee',
  },
];

export const WHY_CHOOSE_US: WhyUsItem[] = [
  {
    id: 'experienced-welders',
    title: 'Experienced Welders',
    description: 'Certified masters in MIG, TIG, and ARC welding with over two decades of hands-on metal fabrication experience.',
    iconName: 'Wrench',
  },
  {
    id: 'quality-materials',
    title: 'Quality Materials',
    description: 'We only source certified heavy-gauge prime steel, anti-rust zinc primers, and high-tensile welding consumables.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'fair-pricing',
    title: 'Fair Pricing',
    description: 'Honest, itemized quotes with no hidden charges. Transparent rate per square foot or metric ton with budget flexibility.',
    iconName: 'BadgePercent',
  },
  {
    id: 'on-time-delivery',
    title: 'On-Time Delivery',
    description: 'Strict milestone commitments with fast workshop turnaround, prompt site delivery, and swift on-location installation.',
    iconName: 'Clock',
  },
];

export const ESTIMATOR_PRESETS = [
  {
    id: 'main-gate',
    name: 'Main Entrance Gate (Double Leaf)',
    category: 'Gates',
    unit: 'sq ft',
    avgRatePkr: 850,
    minSize: 40,
    defaultSize: 80,
    description: 'Heavy gauge steel, primer, hinges & standard latch system',
  },
  {
    id: 'window-grills',
    name: 'Window Safety Grills (Square Pipe)',
    category: 'Grills',
    unit: 'sq ft',
    avgRatePkr: 450,
    minSize: 12,
    defaultSize: 24,
    description: 'Solid square bar or hollow section with rust-proof coating',
  },
  {
    id: 'steel-stairs',
    name: 'Internal / External Steel Staircase',
    category: 'Stairs',
    unit: 'steps',
    avgRatePkr: 4200,
    minSize: 8,
    defaultSize: 15,
    description: 'Heavy C-channel stringers, brackets & railing framework',
  },
  {
    id: 'truck-bed',
    name: 'Truck / Loader Bed Reinforcement',
    category: 'Vehicle',
    unit: 'body repair job',
    avgRatePkr: 35000,
    minSize: 1,
    defaultSize: 1,
    description: 'Checkered floor sheet, side walls & chassis welding',
  },
  {
    id: 'industrial-shed',
    name: 'Steel Roof Shed / Trusses',
    category: 'Structural',
    unit: 'sq ft',
    avgRatePkr: 550,
    minSize: 100,
    defaultSize: 300,
    description: 'Truss framework, purlins & anchor base plates',
  },
];
