import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../config/whatsapp';

export const BRAND = {
  name: 'WED STORIES EVENTS',
  tagline: 'Imagination Meets Reality',
  instagramUrl: 'https://www.instagram.com/wed_stories_events/',
  instagramHandle: '@wed_stories_events',
  phoneDisplay: WHATSAPP_DISPLAY,
  whatsappNumber: WHATSAPP_NUMBER,
  logo: '/images/logo.jpg',
};

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Stories', href: '#stories' },
  { label: 'Philosophy', href: '#why-us' },
  { label: 'Enquire', href: '#enquiry' },
];

export const HERO_IMAGE = {
  src: '/images/story-04-illuminated-arch.jpg',
  alt: 'Illuminated arched wedding stage with pastel florals and warm overhead canopy by Wed Stories Events',
};

export const SERVICES = [
  {
    id: 'wedding-planning',
    number: '01',
    title: 'Wedding Planning',
    description:
      'End-to-end orchestration of your wedding day—from concept and timeline curation to seamless on-ground coordination so you can be fully present in every moment.',
    image: '/images/story-05-floral-am.jpg',
    alt: 'Lush floral arch centerpiece with monogram and stage seating by Wed Stories Events',
  },
  {
    id: 'wedding-decorations',
    number: '02',
    title: 'Wedding Decorations',
    description:
      'Bespoke floral architecture, sculptural backdrops, ambient lighting, and curated stage styling tailored to your venue and aesthetic vision.',
    image: '/images/story-13-ornate-rs.jpg',
    alt: 'Ornate arched wedding stage with monogram, red and pastel floral pillars, and crystal chandeliers',
  },
  {
    id: 'destination-weddings',
    number: '03',
    title: 'Destination Weddings',
    description:
      'Thoughtfully designed outdoor and destination celebrations that harmonize natural landscapes with refined floral and architectural decor.',
    image: '/images/story-06-palm-stage.jpg',
    alt: 'Outdoor wedding stage framed by palm trees with translucent acrylic panels and red roses',
  },
  {
    id: 'engagement-ceremonies',
    number: '04',
    title: 'Engagement Ceremonies',
    description:
      'Intimate, romantic settings crafted for the beginning of your journey—combining soft palettes, tailored monograms, and warm hospitality.',
    image: '/images/story-03-outdoor-se.jpg',
    alt: 'White fluted arch backdrop with monogram, deep red roses, and blush velvet sofas',
  },
  {
    id: 'reception-events',
    number: '05',
    title: 'Reception Events',
    description:
      'Grand evening receptions designed with dramatic lighting, cascading botanicals, and an atmosphere built for dining, celebration, and lasting memories.',
    image: '/images/story-01-reception-nb.jpg',
    alt: 'Cream and blush fluted reception backdrop with cascading baby breath and floral garlands',
  },
  {
    id: 'birthday-celebrations',
    number: '06',
    title: 'Birthday & Special Celebrations',
    description:
      'Custom-themed milestone birthdays, family gatherings, and private celebrations styled with warmth, charm, and meticulous attention to detail.',
    image: '/images/story-02-birthday.jpg',
    alt: 'Warm beige and gold birthday stage with balloon arches, neon sign, and string lights',
  },
];

export const STORY_CATEGORIES = [
  'All',
  'Weddings',
  'Decorations',
  'Ceremonies',
  'Celebrations',
];

export const STORIES = [
  {
    id: 'candle-wall',
    title: 'Candlelit Gold Grid & Crimson Roses',
    category: 'Decorations',
    subtitle: 'Evening Reception Backdrop',
    image: '/images/story-07-candle-wall.jpg',
    alt: 'Dark paneled reception backdrop with illuminated gold grid wall of pillar candles and red roses',
    span: 'md:col-span-7',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'ceremony-garlands',
    title: 'Floral Halo & Traditional Garlands',
    category: 'Ceremonies',
    subtitle: 'Palakkad Wedding Ceremony',
    image: '/images/story-11-ceremony-garlands.jpg',
    alt: 'Overhead circular floral chandelier with greenery, white blooms, and traditional wedding garlands',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'crimson-ceiling',
    title: 'Starry Canopy & Crystal Chandeliers',
    category: 'Decorations',
    subtitle: 'Ceiling & Lighting Architecture',
    image: '/images/story-08-crimson-ceiling.jpg',
    alt: 'Dark starry ceiling with draped crimson fabric swags and crystal chandeliers above a stage',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'convention-hall',
    title: 'Golden Arch & Floral Curtain',
    category: 'Weddings',
    subtitle: 'Kalarikkal Convention Centre',
    image: '/images/story-14-convention-hall.jpg',
    alt: 'Convention hall wedding stage with gold arch frame, pastel floral header, and floral curtain backdrop',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'floral-chandelier',
    title: 'Tiered Botanical Chandelier',
    category: 'Decorations',
    subtitle: 'Overhead Floral Installation',
    image: '/images/story-09-floral-chandelier.jpg',
    alt: 'Tiered white circular ceiling structure filled with red flowers and hanging crystal strands',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'wave-halo',
    title: 'Sculpted Wave & Dual Floral Halos',
    category: 'Weddings',
    subtitle: 'Contemporary Wedding Stage',
    image: '/images/story-10-wave-halo.jpg',
    alt: 'Blue-lit sculpted wave backdrop with dual circular floral ceiling halos and stage seating',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'bts-setup',
    title: 'Crafted Behind the Scenes',
    category: 'Celebrations',
    subtitle: 'On-Site Stage Preparation',
    image: '/images/story-12-bts-setup.jpg',
    alt: 'Wed Stories Events crew installing indoor stage decor with tall candle tubes and floral borders',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
];

export const PILLARS = [
  {
    number: '01',
    title: 'Bespoke Creativity',
    description:
      'Every celebration begins with a blank canvas. We design original stage concepts, floral compositions, and lighting moods rather than repeating templates.',
  },
  {
    number: '02',
    title: 'Attention to Detail',
    description:
      'From the placement of a single candle to the drape of overhead fabric, we obsess over the subtle finishes that guests feel the moment they walk in.',
  },
  {
    number: '03',
    title: 'Deep Personalization',
    description:
      'Your monograms, your color story, your family traditions—woven thoughtfully into every corner of the venue so the event feels unmistakably yours.',
  },
  {
    number: '04',
    title: 'Seamless Planning',
    description:
      'Behind every effortless celebration is calm, disciplined execution. We manage timelines, setups, and transitions so you can simply celebrate.',
  },
];

export const EVENT_TYPES = [
  'Wedding Planning',
  'Wedding Decorations',
  'Destination Wedding',
  'Engagement Ceremony',
  'Reception Event',
  'Birthday & Special Celebration',
];
