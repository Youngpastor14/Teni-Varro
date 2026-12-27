export type PageRoute = 'home' | 'work' | 'about' | 'services' | 'contact';

export type ProjectSlug = 'living-room' | 'bedroom' | 'studio';

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_living_room_1798362128262.jpg',
  livingDetail: '/src/assets/images/living_room_detail_1798362128400.jpg',
  bedroomMain: '/src/assets/images/bedroom_main_1798362129723.jpg',
  bedroomCorner: '/src/assets/images/bedroom_corner_1798362130137.jpg',
  studioMain: '/src/assets/images/studio_main_1798362131073.jpg',
  designerPortrait: '/src/assets/images/designer_portrait_1798362130224.jpg',
} as const;

export interface RoomHotspot {
  id: string;
  index: string;
  title: string;
  area: string;
  x: number;
  y: number;
  decision: string;
  materialNote: string;
}

export const ROOM_HOTSPOTS: RoomHotspot[] = [
  {
    id: 'sheer-drapery',
    index: '01',
    title: 'Ceiling-height sheer linen',
    area: 'Daylight control',
    x: 47,
    y: 29,
    decision:
      'Drapery hangs directly from the ceiling beam line to soften bright afternoon glare while pulling the eye upward, making a modest wall height feel poised and calm.',
    materialNote: 'Unbleached open-weave linen on a concealed track',
  },
  {
    id: 'arched-niche',
    index: '02',
    title: 'Recessed arched oak niche',
    area: 'Built-in display',
    x: 66.5,
    y: 38,
    decision:
      'Instead of placing a protruding bookcase into the walking path, storage is carved flush inside the wall cavity. The gentle arch breaks the rectilinear rhythm of the room.',
    materialNote: 'Oiled pale oak lining over limewash plaster',
  },
  {
    id: 'linen-sofa',
    index: '03',
    title: 'Low-slung oatmeal sofa',
    area: 'Proportion',
    x: 24,
    y: 70,
    decision:
      'A low backrest keeps the garden window unobstructed from edge to edge. Terracotta and olive cushions bring grounded warmth against the cool pale terrazzo floor.',
    materialNote: 'Removable heavy linen slipcover and dyed cotton pillows',
  },
  {
    id: 'oak-coffee-table',
    index: '04',
    title: 'Rounded oak coffee table',
    area: 'Circulation',
    x: 51,
    y: 76,
    decision:
      'Soft radiused edges prevent sharp bumps in a tight seating zone. A single matte terracotta vessel keeps the tabletop purposeful and easy to clear for daily living.',
    materialNote: 'Solid quarter-sawn oak with hand-thrown clay vessel',
  },
  {
    id: 'potted-fig',
    index: '05',
    title: 'Living greenery at the corner',
    area: 'Transition',
    x: 75.5,
    y: 52,
    decision:
      'Positioning a tall potted fig between the recessed niche and the cane chair softens the inner plaster corner and echoes the tropical foliage visible beyond the left glazing.',
    materialNote: 'Raw unglazed terracotta planter with textured patina',
  },
  {
    id: 'cane-chair',
    index: '06',
    title: 'Open-weave cane armchair',
    area: 'Visual weight',
    x: 81.5,
    y: 71,
    decision:
      'Natural cane lets light travel directly through the backrest and open legs. The chair adds a generous guest seat without crowding the floor plane around the jute rug.',
    materialNote: 'Hand-woven rattan cane over solid oak framing',
  },
];

export interface GalleryPlate {
  src: string;
  alt: string;
  caption: string;
  aspect: 'wide' | 'standard' | 'portrait';
  objectPosition?: string;
  zoom?: boolean;
}

export interface ProjectDecision {
  index: string;
  title: string;
  description: string;
}

export interface Project {
  slug: ProjectSlug;
  number: string;
  title: string;
  typology: string;
  setting: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  aspect: 'wide' | 'standard' | 'portrait';
  brief: string;
  constraint: string;
  decisions: ProjectDecision[];
  materials: string[];
  gallery: GalleryPlate[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'living-room',
    number: '01',
    title: 'Living Room',
    typology: 'Compact apartment living space',
    setting: 'Ikoyi, Lagos',
    summary:
      'A calm social room shaped around diffused daylight, recessed oak joinery, and low seating that protects sightlines to the garden.',
    heroImage: IMAGES.heroLiving,
    heroAlt:
      'Warm minimal Nigerian living room with oatmeal linen sofa, oak coffee table, recessed arched shelving, woven cane chair, and sheer curtains',
    aspect: 'wide',
    brief:
      'Create a quiet living room for everyday rest and unhurried hosting, where warmth comes from tactile natural finishes rather than crowded decor.',
    constraint:
      'A narrow floor plate with bright side glazing left limited wall length for seating and almost no clearance for freestanding storage cabinets.',
    decisions: [
      {
        index: '01',
        title: 'Recess every storage surface',
        description:
          'Floor-to-ceiling oak shelving along the adjoining wall and an arched display niche keep objects framed inside the architecture rather than jutting into the room.',
      },
      {
        index: '02',
        title: 'Anchor with low horizontal lines',
        description:
          'Pairing a low linen sofa with a sculpted oak table keeps the middle of the room open so daylight washes across the limewash walls from morning until dusk.',
      },
      {
        index: '03',
        title: 'Balance mass with woven seating',
        description:
          'An open-frame cane chair completes the conversation circle while letting light and floor texture remain visible underneath.',
      },
      {
        index: '04',
        title: 'Layer quiet tonal warmth',
        description:
          'Off-white plaster and pale terrazzo cool the room during warm afternoons, while terracotta clay and olive foliage hold the space together.',
      },
    ],
    materials: ['Limewash plaster', 'Quarter-sawn oak', 'Washed oatmeal linen', 'Raw terracotta clay', 'Flatwoven jute', 'Honed pale terrazzo'],
    gallery: [
      {
        src: IMAGES.heroLiving,
        alt: 'Wide architectural view of the living room with linen sofa, oak coffee table, arched niche, and sheer daylight curtains',
        caption: 'Primary elevation looking toward the sheer window wall and recessed oak arch.',
        aspect: 'wide',
      },
      {
        src: IMAGES.livingDetail,
        alt: 'Built-in floor-to-ceiling oak shelving holding matte terracotta vessels and woven basket storage beside the sofa edge',
        caption: 'Flush oak shelving with closed lower doors and warm clay objects along the side wall.',
        aspect: 'standard',
      },
      {
        src: IMAGES.heroLiving,
        alt: 'Close framing of the recessed arched oak wall niche and potted ficus in a raw terracotta planter',
        caption: 'Detail study of the carved wall niche, handmade pottery, and textured clay planter.',
        aspect: 'standard',
        objectPosition: '70% 42%',
        zoom: true,
      },
    ],
  },
  {
    slug: 'bedroom',
    number: '02',
    title: 'Bedroom',
    typology: 'Rest and dressing room',
    setting: 'Yaba, Lagos',
    summary:
      'Replacing protruding bedside tables and bulky wardrobes with recessed plaster niches, flush oak doors, and a floating vanity ledge.',
    heroImage: IMAGES.bedroomMain,
    heroAlt:
      'Compact minimal Nigerian bedroom with low oak platform bed, terracotta linen throw, recessed headboard niche, and flush oak wardrobe',
    aspect: 'standard',
    brief:
      'Turn a compact bedroom into a restorative retreat with generous concealed clothing storage and a calm corner for morning routines.',
    constraint:
      'Once the bed frame was placed, there was no room left on either side for conventional nightstands or a deep dressing chest.',
    decisions: [
      {
        index: '01',
        title: 'Build the headboard shelf into the wall',
        description:
          'A deep horizontal limewash niche replaces bedside tables completely, housing a brass swing-arm reading lamp and clay vessel cleanly above pillow height.',
      },
      {
        index: '02',
        title: 'Run the wardrobe flush to the ceiling',
        description:
          'Handleless pale oak panels conceal hanging and folded storage behind a single calm plane that reads like timber architecture rather than furniture.',
      },
      {
        index: '03',
        title: 'Float the dressing corner',
        description:
          'A narrow wall-hung oak ledge with a leaning arched mirror leaves the floor fully visible underneath so a carved stool tucks completely out of sight.',
      },
    ],
    materials: ['Limewash plaster', 'Pale oak veneer', 'Washed white and terracotta linen', 'Woven raffia', 'Brushed brass', 'Matte terrazzo'],
    gallery: [
      {
        src: IMAGES.bedroomMain,
        alt: 'Low oak platform bed dressed in white and terracotta linen with a recessed wall niche and handleless oak wardrobe',
        caption: 'Sleeping elevation framed by sheer morning drapery on the left and flush joinery on the right.',
        aspect: 'wide',
      },
      {
        src: IMAGES.bedroomCorner,
        alt: 'Floating narrow pale oak vanity ledge with frameless arched mirror, wooden stool, and clay vase holding an olive branch',
        caption: 'Compact corner vanity mounted beside the curtain edge to capture soft angled daylight.',
        aspect: 'portrait',
      },
      {
        src: IMAGES.bedroomMain,
        alt: 'Detail view of the recessed plaster headboard niche with handmade ceramic vessel and warm brass reading sconce',
        caption: 'Headboard cavity detail replacing freestanding nightstands on both sides of the bed.',
        aspect: 'standard',
        objectPosition: '50% 45%',
        zoom: true,
      },
    ],
  },
  {
    slug: 'studio',
    number: '03',
    title: 'Studio',
    typology: 'Compact live-work studio',
    setting: 'Lekki, Lagos',
    summary:
      'One serene alcove divided cleanly into a sunlit oak work surface and a calm wall of open display over concealed daily storage.',
    heroImage: IMAGES.studioMain,
    heroAlt:
      'Minimal Nigerian home studio featuring a wall-to-wall built-in pale oak desk under a tall window with terracotta lamp and flush oak shelving',
    aspect: 'standard',
    brief:
      'Design a small live-work room that supports focused desk hours by day and quiets down effortlessly into a restful domestic room each evening.',
    constraint:
      'A single narrow window wall had to accommodate natural light, full-width work surface area, reference binders, and closed equipment storage without visual noise.',
    decisions: [
      {
        index: '01',
        title: 'Span the desk wall to wall',
        description:
          'Fitting the pale oak desk tightly between plaster walls captures every inch beneath the window sill and turns wasted corner space into usable legroom.',
      },
      {
        index: '02',
        title: 'Separate open calm from closed clutter',
        description:
          'A low flush cupboard holds cables, printers, and everyday supplies out of sight, leaving the upper oak shelves free for linen binders, clay bowls, and textiles.',
      },
      {
        index: '03',
        title: 'Sculpt with a single warm light source',
        description:
          'A matte terracotta dome lamp anchors the desk corner at dusk, pairing gentle task illumination with the quiet texture of limewash plaster.',
      },
    ],
    materials: ['Solid pale oak', 'Matte terracotta ceramic', 'Linen upholstery', 'Limewash plaster', 'Sheer cotton voile', 'Terrazzo flooring'],
    gallery: [
      {
        src: IMAGES.studioMain,
        alt: 'Full view of the studio alcove showing the wall-to-wall oak desk, tall sheer curtain window, chair, and adjacent oak shelving bay',
        caption: 'Balanced dual bay composition separating daylight desk work from calm vertical storage.',
        aspect: 'wide',
      },
      {
        src: IMAGES.studioMain,
        alt: 'Close framing of the terracotta dome table lamp beside the window-lit pale oak desk surface and linen chair',
        caption: 'Task zone framed directly beside sheer drapery for glare-free screen and drawing light.',
        aspect: 'standard',
        objectPosition: '28% 58%',
        zoom: true,
      },
      {
        src: IMAGES.studioMain,
        alt: 'Close framing of the built-in oak shelving holding linen binders, carved bowls, folded textiles, and a closed storage cupboard below',
        caption: 'Lower doors hide working tools while open timber shelves keep only quiet daily objects in view.',
        aspect: 'standard',
        objectPosition: '73% 46%',
        zoom: true,
      },
    ],
  },
];

export const MATERIAL_PALETTE = [
  {
    name: 'Off-white limewash',
    hex: '#F4EFE8',
    role: 'Walls and light bounce',
    note: 'Soft matte mineral texture reflects daylight evenly without harsh clinical glare.',
    textDark: true,
  },
  {
    name: 'Quarter-sawn oak',
    hex: '#C4A57B',
    role: 'Built-in joinery and furniture',
    note: 'Straight vertical grain brings warmth, quiet durability, and calm geometry to tight rooms.',
    textDark: true,
  },
  {
    name: 'Raw terracotta',
    hex: '#B5603C',
    role: 'Clay vessels, lighting, textiles',
    note: 'Grounded earth pigment echoing local pottery and warm afternoon sun across plaster.',
    textDark: false,
  },
  {
    name: 'Muted olive',
    hex: '#6B6F4E',
    role: 'Foliage and woven accents',
    note: 'Bridges interior rooms with courtyard greenery for a composed, restorative balance.',
    textDark: false,
  },
];

export const PRINCIPLES = [
  {
    index: '01',
    title: 'Clear the floor plane first',
    body: 'Small rooms feel spacious when light travels continuously across the floor. Built-in niches, wall-hung ledges, and leggy woven chairs do more than shrinking every piece of furniture.',
  },
  {
    index: '02',
    title: 'Let daylight shape the layout',
    body: 'Before selecting paint or textiles, I trace where morning and afternoon light lands. Seating, desks, and sheer drapery are arranged to soften brightness rather than block it.',
  },
  {
    index: '03',
    title: 'Choose fewer, richer textures',
    body: 'Restraint prevents visual fatigue in compact homes. Repeating a tight palette of limewash, pale oak, washed linen, and clay lets every corner feel connected.',
  },
];

export interface ServiceOffering {
  index: string;
  title: string;
  idealFor: string;
  description: string;
  includes: string[];
  formValue: string;
}

export const SERVICES: ServiceOffering[] = [
  {
    index: '01',
    title: 'Spatial Consultation',
    idealFor: 'Early clarity before spending',
    description:
      'A focused working session to untangle awkward layouts, storage bottlenecks, and material direction for one room or a compact apartment.',
    includes: [
      'Walkthrough review of your room photos or video',
      'Layout adjustments to improve flow and daylight',
      'Core palette direction across paint, timber, and textiles',
      'Written summary of clear next steps',
    ],
    formValue: 'Spatial Consultation',
  },
  {
    index: '02',
    title: 'Single Room Design',
    idealFor: 'Living rooms, bedrooms, or studios',
    description:
      'End-to-end creative direction for one hard-working room, balancing custom millwork drawings with thoughtful sourcing and styling.',
    includes: [
      'Measured floor plan and furniture proportion study',
      'Built-in storage and niche joinery elevations',
      'Material, lighting, and textile specification schedule',
      'Curated placement guide for final installation',
    ],
    formValue: 'Single Room Design',
  },
  {
    index: '03',
    title: 'Compact Home Direction',
    idealFor: 'Full apartments and live-work spaces',
    description:
      'Cohesive room-to-room design across an entire small home so lighting, materials, and concealed storage work seamlessly together.',
    includes: [
      'Whole-home circulation and storage strategy',
      'Unified finish schedule for plaster, floors, and oak millwork',
      'Window treatment and layered lighting plans',
      'On-site or remote styling guidance at handover',
    ],
    formValue: 'Compact Home Direction',
  },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Listen and observe',
    body: 'Every project starts with how you actually move through your space at morning and night, what feels cramped, and what needs to stay out of sight.',
  },
  {
    index: '02',
    title: 'Plan light and proportion',
    body: 'Rough zones become exact furniture footprints and wall elevations, testing clearance around doorways, windows, and daily routines.',
  },
  {
    index: '03',
    title: 'Edit the material palette',
    body: 'We assemble physical pairings of plaster, timber, linen, and terracotta under natural light so surfaces age warmly together.',
  },
  {
    index: '04',
    title: 'Build and quiet the room',
    body: 'Joinery is fitted flush, lighting is aimed carefully, and only objects with real daily use or emotional stillness remain.',
  },
];

export const FAQS = [
  {
    question: 'Do you work on rented apartments where walls cannot be altered?',
    answer:
      'Yes. For rentals we focus on reversible daylight solutions, freestanding low-profile furniture, tailored linen drapery, lighting layers, and cohesive textiles that transform flow without structural work.',
  },
  {
    question: 'Can we begin with a consultation before committing to a full room?',
    answer:
      'Always. Most conversations begin with a Spatial Consultation so we can assess your constraints honestly and decide whether light layout guidance or full room direction makes the most sense.',
  },
  {
    question: 'Do you take projects outside Lagos?',
    answer:
      'In-person visits are centered in Lagos, while layout planning, joinery drawings, and finish direction are available remotely for small homes and studios elsewhere.',
  },
  {
    question: 'What should I prepare before our first call?',
    answer:
      'A few daylight photographs from each corner of the room, rough wall measurements if you have them, and a short note on the one thing that currently frustrates you most about the space.',
  },
];
