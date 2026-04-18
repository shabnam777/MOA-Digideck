// src/data/deckData.js — ALL slide content

export const slides = [
  { id: 'intro',          label: 'Home',          icon: '◈' },
  { id: 'videos',         label: 'Videos',        icon: '◈' },
  { id: 'why',            label: 'Why MoA',       icon: '◉' },
  { id: 'retail',         label: 'Retail',        icon: '◈' },
  { id: 'entertainment',  label: 'Entertainment', icon: '◉' },
  { id: 'dining',         label: 'Dining',        icon: '◈' },
  { id: 'events',         label: 'Events',        icon: '◉' },
  { id: 'sponsorship',    label: 'Sponsorship',   icon: '◈' },
  { id: 'leasing',        label: 'Leasing',       icon: '◉' },
  { id: 'contact',        label: 'Partner',       icon: '◈' },
];

export const stats = [
  { value: '40M+',  label: 'Annual Visitors'     },
  { value: '520+',  label: 'Stores'              },
  { value: '5.6M',  label: 'Square Feet'         },
  { value: '$2B+',  label: 'Economic Impact'     },
];

export const whyData = {
  headline: 'Not just a mall. A destination that outperforms countries.',
  body: 'Mall of America draws more annual visitors than Walt Disney World, Graceland, and the Grand Canyon — combined. It is the commercial, cultural, and entertainment capital of the American Midwest.',
  stats: [
    { val: '#1',  lbl: 'Most-visited US destination' },
    { val: '12M+',lbl: 'Out-of-state visitors yearly' },
    { val: '80+', lbl: 'Countries in visitor base'    },
    { val: '17M', lbl: 'People within 1-day drive'    },
  ],
  demo: [
    { pct: 62, lbl: 'Female visitors',      color: '#C9A84C' },
    { pct: 48, lbl: 'Millennials & Gen Z',  color: '#6B9ED9' },
    { pct: 35, lbl: 'Income $100K+',        color: '#82C46C' },
    { pct: 30, lbl: 'Destination travelers',color: '#C47A5A' },
  ],
};

export const retailData = {
  headline: 'The most coveted retail real estate in America.',
  body: '520+ stores across four distinct retail environments — from heritage luxury to next-generation pop-up activations. Every brand category. Every customer profile.',
  tabs: [
    {
      label: 'Luxury',
      title: 'The Pinnacle of Retail',
      desc: 'Our luxury wing commands premium positioning with aspirational brands. Average basket size runs 3.2× the mall average — customers arrive to buy.',
      points: ['Co-tenancy with top global luxury houses', 'Dedicated VIP concierge services', 'Private event & launch space', 'Highest dwell time in the property'],
      img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=85',
    },
    {
      label: 'Flagship',
      title: "Your Brand's Biggest Statement",
      desc: 'A MoA flagship is a cultural moment. Spaces from 5,000 to 50,000+ sq ft. Brands use flagships to test concepts and dominate national media coverage.',
      points: ['Corner and anchor positions available', 'High-visibility street-level frontage', 'National PR amplification support', 'Custom build-out flexibility'],
      img: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=900&q=85',
    },
    {
      label: 'Mid-Tier',
      title: 'Scale at the Right Volume',
      desc: 'With 40 million annual visitors, even moderate conversion rates drive extraordinary results. Proven traffic at every price point.',
      points: ['Flexible lease terms from 6 months', 'Multi-level positioning options', 'Strong co-tenancy synergies', 'Built-in foot traffic — no acquisition cost'],
      img: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=900&q=85',
    },
    {
      label: 'Pop-Up',
      title: 'Test. Launch. Create Buzz.',
      desc: "MoA's pop-up program is America's most sought-after activation platform. From 1 week to 6 months — your concept in front of 40 million people.",
      points: ['Turn-key build-out options available', 'Ideal for DTC brand market entry', 'Built-in social media amplification', 'Same-week availability on select spaces'],
      img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900&q=85',
    },
  ],
  tenants: ['Nordstrom','Bloomingdale\'s','Macy\'s','Nike','Apple','Coach','Michael Kors','Zara','H&M','Sephora','Levi\'s','American Eagle'],
};

export const entertainmentData = {
  headline: 'America\'s largest indoor entertainment complex.',
  body: 'Attractions that no standalone retailer can replicate — driving 3+ hour dwell times and bringing guests back month after month.',
  items: [
    { name: 'Nickelodeon Universe', cat: 'Theme Park',  stat: '27 rides · 7 acres', desc: "America's largest indoor theme park with iconic Nickelodeon IP.",     img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1000&q=85', color: '#FF6B35' },
    { name: 'SEA LIFE Aquarium',    cat: 'Attraction',  stat: '10,000+ sea creatures',desc: '1.3 million gallon aquatic experience with walk-through ocean tunnels.',img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1000&q=85', color: '#1B6CA8' },
    { name: 'FlyOver America',      cat: 'Immersive',   stat: '100% sensory',         desc: 'Breathtaking 4K flight simulation across America\'s iconic landscapes.',  img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1000&q=85', color: '#4A90D9' },
    { name: 'CMX Cinemas',          cat: 'Cinema',      stat: '14 screens',           desc: 'Premium 14-screen cinema with luxury seating and private screenings.',    img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1000&q=85', color: '#8B5CF6' },
  ],
  stats: [
    { val: '7',    lbl: 'Acres of indoor theme park' },
    { val: '27',   lbl: 'Rides & attractions'        },
    { val: '14',   lbl: 'Premium movie screens'      },
    { val: '3.5h', lbl: 'Average dwell time'         },
  ],
};

export const diningData = {
  headline: '50+ restaurants. One destination.',
  body: 'From Michelin-adjacent concepts to beloved fast-casual — MoA\'s dining district is a destination within a destination. Food is not an afterthought. It is a primary draw.',
  features: [
    { icon: '🍽', title: '50+ dining concepts',  desc: 'Full-service restaurants, bars, and experiential dining' },
    { icon: '⏱', title: '3.5hr avg dwell time', desc: 'Longest in the US — dining extends every single visit'  },
    { icon: '🎯', title: '4 dining districts',   desc: 'Curated by experience, price point, and audience type'  },
    { icon: '📈', title: '$180M+ F&B revenue',  desc: 'Annual in-property dining spend from 40M visitors'       },
  ],
  imgs: [
    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85', lbl: 'Fine Dining' },
    { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&q=85',   lbl: 'Craft Bar'   },
    { src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=500&q=85',   lbl: 'Food Hall'   },
  ],
};

export const eventsData = {
  headline: 'A global platform for live events.',
  body: '300+ events per year. 400M+ annual media impressions. MoA\'s rotunda and event spaces are the most-watched activation stages in American retail.',
  types: [
    { icon: '🎤', title: 'Concerts & Live Music',     cap: 'Up to 12,000 guests',   desc: '300+ live performances annually — from emerging artists to chart-topping headliners.',    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=85' },
    { icon: '🚀', title: 'Brand Activations',         cap: '40M annual impressions', desc: "Multi-day immersive brand experiences. MoA's rotunda is America's most-watched activation.", img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900&q=85' },
    { icon: '🏢', title: 'Corporate & Private Events', cap: '10 to 5,000 guests',    desc: 'Fully-equipped suites, conference facilities, and private dining for corporate events.',    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=900&q=85' },
    { icon: '⭐', title: 'Celebrity Appearances',      cap: '2,000 – 8,000 managed', desc: 'Cultural moments — meet & greets, signings, influencer activations with national press.',   img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900&q=85' },
  ],
  stats: [
    { val: '300+',  lbl: 'Events per year'         },
    { val: '400M+', lbl: 'Annual media impressions' },
    { val: '12,000',lbl: 'Max event capacity'       },
    { val: '$5M+',  lbl: 'Event revenue annually'   },
  ],
};

export const sponsorData = {
  headline: 'Align your brand with America.',
  body: 'MoA sponsorships are cultural affiliations — not ad placements. Reach 40 million people annually with a brand presence that feels native to the destination.',
  tiers: [
    {
      name: 'Presenting Partner', price: '$2M+', color: '#C9A84C', badge: 'EXCLUSIVE',
      perks: ['Category exclusivity across entire property','Naming rights on select venues','Year-round digital + physical presence','Co-branded national campaign inclusion','Executive hospitality suite access','Priority event activation rights'],
    },
    {
      name: 'Premier Sponsor', price: '$500K–$2M', color: '#9CA3AF', badge: 'POPULAR',
      perks: ['Section or category sponsorship','Dedicated brand activation zone','Seasonal campaign integration','Digital signage & social inclusion','VIP event invitations','Annual performance reporting'],
    },
    {
      name: 'Associate Partner', price: '$100K–$500K', color: '#CD7F32', badge: 'ENTRY',
      perks: ['Targeted audience activation','Event co-sponsorship rights','Social media feature inclusion','Logo placement in key zones','Quarterly business reviews'],
    },
  ],
  audience: [
    { val: '40M+', lbl: 'Annual visitors'        },
    { val: '3.5h', lbl: 'Avg dwell time'          },
    { val: '15M+', lbl: 'Social media followers'  },
    { val: '$400M',lbl: 'Annual media value'       },
    { val: '68%',  lbl: 'Repeat visit rate'        },
    { val: '80+',  lbl: 'Countries represented'    },
  ],
};

export const leasingData = {
  headline: 'Three paths to a presence at MoA.',
  paths: [
    {
      type: 'Long-Term Lease',
      icon: '🏛',
      range: '1–10 years',
      best: 'Established brands seeking permanent flagship presence',
      features: ['Premium corner and anchor positions', 'Custom build-out with MoA support', 'Highest brand visibility and equity', 'Access to full tenant marketing programs'],
      img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=85',
    },
    {
      type: 'Short-Term Lease',
      icon: '⚡',
      range: '6–12 months',
      best: 'Growing brands testing the MoA market',
      features: ['Flexible terms and quick move-in', 'Proven foot traffic with no ramp-up', 'Ideal for seasonal and holiday concepts', 'Option to convert to long-term'],
      img: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=85',
    },
    {
      type: 'Pop-Up & Activation',
      icon: '🚀',
      range: '1 week – 6 months',
      best: 'DTC brands, product launches, and market testing',
      features: ['Turn-key spaces — move in immediately', 'America\'s highest-traffic pop-up platform', 'Built-in press and social amplification', 'Same-week availability on select spaces'],
      img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=85',
    },
  ],
};

export const contactData = {
  depts: [
    { dept: 'Retail Leasing',            email: 'leasing@mallofamerica.com',       phone: '+1 (952) 883-8800' },
    { dept: 'Events & Venue Booking',    email: 'events@mallofamerica.com',         phone: '+1 (952) 883-8600' },
    { dept: 'Sponsorship & Partnerships',email: 'partnerships@mallofamerica.com',   phone: '+1 (952) 883-8700' },
  ],
};
