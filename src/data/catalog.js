import premiumMattress from '../assets/premium.jpg';
import fabric from '../assets/fabric.jpeg';
import pillow from '../assets/pillow.jpeg';
import curtains from '../assets/curtains.jpeg';
import wooden from '../assets/wooden.webp';
import pufoam from '../assets/pufoam.jpeg';
import latex from '../assets/latex.png';
import spring from '../assets/spring.png';
import coir from '../assets/coir.png';
import bonded from '../assets/bonded.png';
import memory from '../assets/memory.png';
import latexo from '../assets/latexo.png';
import velvet from '../assets/velvet.png';
import linen from '../assets/linen.png';
import weave from '../assets/weave.png';
import easy from '../assets/easy.png';
import memorypillow from '../assets/memorypillow.png';
import microfibre from '../assets/microfibre.png';
import cushionset from '../assets/cushionset.png';
import sheer from '../assets/sheer.png';
import blackout from '../assets/blackout.png';
import hd from '../assets/hd.png';
import soft from '../assets/soft.png';
import custom from '../assets/custom.png';
import classicoak from '../assets/classicoak.jpg';
import walnut from '../assets/walnut.jpg';
import moisture from '../assets/moisture.jpg';
export const CATEGORIES = [
  {
    slug: 'premium-mattresses',
    title: 'Premium Mattresses',
    description: 'Latex, spring, coir and advanced foam options for deeper sleep and proper support.',
    image:
      premiumMattress
    },
  { 
    slug: 'sofa-fabrics',
    title: 'Sofa Fabrics',
    description: 'Elegant upholstery fabrics in soft textures and premium finishes for modern living rooms.',
    image:
      fabric
  },
  {
    slug: 'pillows-cushions',
    title: 'Pillows & Cushions',
    description: 'Supportive pillows and refined cushions to complete bedroom and seating comfort.',
    image:
      pillow
  },
  {
    slug: 'curtains',
    title: 'Curtains',
    description: 'Sheers, blackout and tailored fabrics that elevate windows while controlling light.',
    image:
      curtains
  },
  {
    slug: 'pu-foam',
    title: 'PU Foam',
    description: 'Cut-to-size foam in different densities for sofas, chairs and custom upholstery work.',
    image:
      pufoam
  },
  {
    slug: 'wooden-flooring',
    title: 'Wooden Flooring',
    description: 'Warm, premium flooring options that upgrade bedrooms and living areas instantly.',
    image:
      wooden
    },
];

export const PRODUCTS_BY_CATEGORY = {
  'premium-mattresses': [
    {
      name: 'Latex Mattress',
      description: 'Naturally responsive comfort with cool sleep and long-lasting elasticity.',
      image:
        latexo
    },
    {
      name: 'Spring Mattress',
      description: 'Bouncy, well-ventilated support with balanced comfort for daily use.',
      image:
        spring
    },
    {
      name: 'Coir Mattress',
      description: 'Firm, breathable structure ideal for those who prefer a traditional feel.',
      image:
        coir
    },
    {
      name: 'Memory Foam Mattress',
      description: 'Pressure-relieving comfort that gently adapts to your body’s shape.',
      image:
        memory 
    },
    {
      name: 'Bonded Foam Mattress',
      description: 'High-density stability with consistent support across the surface.',
      image:
        bonded
    },
    {
      name: 'Orthopedic Mattress',
      description: 'Designed for spinal alignment with supportive comfort for restful sleep.',
      image:
        'https://images.pexels.com/photos/6585750/pexels-photo-6585750.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
      name: 'Natural Latex Mattress',
      description: 'Premium natural latex feel with breathable comfort and resilient support.',
      image:
        latex
    }
  ],
  'sofa-fabrics': [
    {
      name: 'Velvet Touch Fabric',
      description: 'Soft luxury texture with rich look—perfect for premium sofa upholstery.',
      image:
        velvet
    },
    {
      name: 'Linen Blend Fabric',
      description: 'Breathable, elegant weave that suits minimal and modern interior styles.',
      image:
        linen
    },
    {
      name: 'Textured Weave Fabric',
      description: 'Adds depth and character while staying subtle in neutral color palettes.',
      image:
        weave
    },
    {
      name: 'Easy-Care Upholstery',
      description: 'Designed for everyday homes—practical comfort with a clean premium finish.',
      image:
        easy 
    }
  ],
  'pillows-cushions': [
    {
      name: 'Memory Foam Pillow',
      description: 'Neck-supporting comfort that helps maintain proper alignment through the night.',
      image:
        memorypillow
    },
    {
      name: 'Microfiber Pillow',
      description: 'Soft, plush feel with balanced support—ideal for everyday sleeping comfort.',
      image:
        microfibre
    },
    {
      name: 'Decor Cushion Set',
      description: 'Elegant cushions that add warmth and comfort to sofas and beds.',
      image:
        cushionset
    }
  ],
  curtains: [
    {
      name: 'Sheer Curtains',
      description: 'Soft daylight diffusion with airy elegance for living spaces.',
      image:
        sheer
    },
    {
      name: 'Blackout Curtains',
      description: 'Light control and privacy with a premium drape and clean finish.',
      image:
        blackout
    },
    {
      name: 'Curtain Hardware',
      description: 'Rods, tracks and accessories selected to match your interior theme.',
      image:
        'https://images.pexels.com/photos/6444262/pexels-photo-6444262.jpeg?auto=compress&cs=tinysrgb&w=1200'
    }
  ],
  'pu-foam': [
    {
      name: 'High Density PU Foam',
      description: 'Firm support and durability for sofa seats and high-usage furniture.',
      image:
        hd
    },
    {
      name: 'Soft Comfort Foam',
      description: 'Softer feel for back cushions and comfort layers.',
      image:
        soft
    },
    {
      name: 'Custom Cut Foam',
      description: 'Made-to-measure foam for custom projects and upholstery work.',
      image:
        custom
    }
  ],
  'wooden-flooring': [
    {
      name: 'Classic Oak Laminate',
      description: 'Warm oak tones with a clean premium finish for bedrooms and living rooms.',
      image:
        classicoak
    },
    {
      name: 'Walnut Texture Flooring',
      description: 'Rich walnut look that adds depth while keeping a minimal luxury style.',
      image:
        walnut
    },
    {
      name: 'Moisture-Resistant Flooring',
      description: 'Practical options designed for long-lasting performance in Indian homes.',
      image:
        moisture
    }
  ]
};

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug);
}

