export const RESTAURANT_INFO = {
  name: 'ENGINEERING RESTAURANT',
  tagline: 'Good Food. Great Taste. Unforgettable Moments.',
  category: 'Multi-Cuisine Restaurant',
  address:
    'Dishari Club, Near Cooch Behar Government Engineering College, Cooch Behar, West Bengal, India.',
  shortAddress: 'Dishari Club, Near CGEC, Cooch Behar, WB',
  phone: '+91 7477824896',
  phoneRaw: '917477824896',
  whatsapp: '+91 7477824896',
  whatsappRaw: '917477824896',
  email: 'ankur222@gmail.com',
  hours: [
    { days: 'Monday – Friday', time: '11:00 AM – 10:30 PM' },
    { days: 'Saturday – Sunday', time: '11:00 AM – 11:00 PM' },
  ],
  hoursSummary: 'Open Daily: 11:00 AM – 10:30 PM (Sample Timings)',
  deliveryFee: 30,
  freeDeliveryThreshold: 499,
  mapEmbedUrl:
    'https://www.google.com/maps?q=Cooch+Behar+Government+Engineering+College,+Cooch+Behar,+West+Bengal&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dishari+Club+Cooch+Behar+Government+Engineering+College+Cooch+Behar+West+Bengal',
};

export const OWNERS = [
  {
    id: 'ankur-shit',
    name: 'Ankur Shit',
    initials: 'AS',
    image: '/images/owners/01-ankur-shit.webp',
    objectPosition: 'object-[50%_65%]',
  },
  {
    id: 'anupam-das',
    name: 'Anupam Das',
    initials: 'AD',
    image: '/images/owners/02-anupam-das.webp',
    objectPosition: 'object-top',
  },
  {
    id: 'rohit-majhi',
    name: 'Rohit Majhi',
    initials: 'RM',
    image: '/images/owners/03-rohit-majhi.webp',
    objectPosition: 'object-top',
  },
  {
    id: 'arghajit-biswas',
    name: 'Arghajit Biswas',
    initials: 'AB',
    image: '/images/owners/04-arghajit-biswas.webp',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'koustav-ghosh',
    name: 'Koustav Ghosh',
    initials: 'KG',
    image: '/images/owners/05-koustav-ghosh.webp',
    objectPosition: 'object-top',
  },
];

export const TEAM_GROUP_PHOTO = {
  image: '/images/owners/06-team-group-photo.webp',
  alt: 'All five founding owners of Engineering Restaurant together',
  caption: 'Together behind Engineering Restaurant — Cooch Behar, West Bengal',
};

export const SPECIAL_OFFERS = [
  {
    id: 'offer-campus-feast',
    badge: 'Sample Offer',
    title: 'CGEC Student & Group Combo',
    description:
      'Enjoy a hearty Chicken Dum Biryani or Veg Dum Biryani paired with Chicken Tikka / Paneer Tikka and a chilled beverage at a special group value.',
    highlight: '10% Off on Group Orders Above ₹799',
    code: 'DINE10 (Sample)',
    image: '/images/biryani.jpg',
  },
  {
    id: 'offer-tandoor-evening',
    badge: 'Weekend Special',
    title: 'Tandoor & Kebab Platter Night',
    description:
      'Freshly clay-oven roasted Paneer Tikka, Chicken Seekh Kebab, and Tandoori Chicken served sizzling with mint-coriander chutney.',
    highlight: 'Complimentary Masala Papad with Platter Orders',
    code: 'TANDOOR (Sample)',
    image: '/images/starters-tandoori.jpg',
  },
  {
    id: 'offer-free-delivery',
    badge: 'Local Delivery',
    title: 'Zero Delivery Fee Near Dishari Club',
    description:
      'Order your favorite Indian curries, Chinese bowls, or fast-food classics directly on WhatsApp and get free delivery on orders above ₹499.',
    highlight: 'Free Delivery Over ₹499',
    code: 'No Code Needed',
    image: '/images/nonveg-curry.jpg',
  },
];

export const HIGHLIGHTS = [
  {
    number: '85+',
    label: 'Curated Multi-Cuisine Dishes',
    detail: 'From Bengali Kosha classics to smoky Tandoor and Indo-Chinese favorites.',
  },
  {
    number: '100%',
    label: 'Fresh Daily Preparation',
    detail: 'Whole spices roasted in-house and farm-fresh produce sourced every morning.',
  },
  {
    number: '2 Min',
    label: 'Direct WhatsApp Ordering',
    detail: 'Fast cart checkout sent straight to our kitchen desk for manual confirmation.',
  },
  {
    number: '5',
    label: 'Dedicated Founding Partners',
    detail: 'Hands-on hospitality at Dishari Club near Cooch Behar Govt. Engineering College.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Authentic Multi-Cuisine Kitchen',
    description:
      'Separate preparation stations for rich North Indian gravies, traditional Bengali dishes, charcoal tandoor, and high-flame Indo-Chinese woks.',
  },
  {
    title: 'Uncompromising Hygiene & Freshness',
    description:
      'Spotless kitchen workflows, quality cooking oils, filtered water, and fresh ingredients prepared daily without shortcuts.',
  },
  {
    title: 'Right Beside CGEC & Dishari Club',
    description:
      'A welcoming neighborhood dining spot for students, faculty, and families across Cooch Behar seeking comfort and quality.',
  },
  {
    title: 'Transparent Pricing & Warm Service',
    description:
      'Generous portions crafted for sharing, clear rupee pricing, and attentive table service every day of the week.',
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Soumyadeep Roy',
    context: 'Sample Local Diner',
    rating: 5,
    quote:
      'The Chicken Dum Biryani and Chicken Kosha taste genuinely homemade yet restaurant-refined. Our favorite weekend hangout near Dishari Club.',
  },
  {
    id: 'rev-2',
    name: 'Ananya Sen',
    context: 'Sample Family Guest',
    rating: 5,
    quote:
      'Came with family for dinner — the Paneer Butter Masala, Garlic Naan, and Rasmalai were outstanding. Clean dining space and warm staff.',
  },
  {
    id: 'rev-3',
    name: 'Subhajit Paul',
    context: 'Sample Campus Diner',
    rating: 5,
    quote:
      'Super convenient WhatsApp ordering from near CGEC. Crispy Chilli Baby Corn and Chicken Hakka Noodles always arrive hot and flavorful.',
  },
  {
    id: 'rev-4',
    name: 'Rituparna Dasgupta',
    context: 'Sample Weekend Visitor',
    rating: 4,
    quote:
      'Love the variety on the menu — from Tandoori Chicken to Mango Lassi and Chocolate Brownie with Ice Cream. Great ambiance for celebrations.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-interior-1',
    title: 'Warm Evening Dining Hall',
    category: 'Restaurant Interior',
    image: '/images/interior-dining.jpg',
    caption: 'Deep burgundy booths, warm ambient lighting, and thoughtfully set tables for relaxed dining.',
  },
  {
    id: 'gal-exterior-1',
    title: 'Engineering Restaurant Entrance',
    category: 'Restaurant Exterior',
    image: '/images/exterior-dining.jpg',
    caption: 'Located at Dishari Club near Cooch Behar Government Engineering College.',
  },
  {
    id: 'gal-indian-1',
    title: 'Royal Paneer Butter Masala & Dal Makhani',
    category: 'Indian Cuisine',
    image: '/images/veg-curry.jpg',
    caption: 'Slow-simmered gravies finished with cream, butter, and aromatic spices.',
  },
  {
    id: 'gal-indian-2',
    title: 'Bengali Chicken Kosha & Mutton Rogan Josh',
    category: 'Indian Cuisine',
    image: '/images/nonveg-curry.jpg',
    caption: 'Rich, slow-cooked regional and classic non-vegetarian curries.',
  },
  {
    id: 'gal-biryani-1',
    title: 'Signature Handi Chicken Dum Biryani',
    category: 'Biryani',
    image: '/images/biryani.jpg',
    caption: 'Long-grain basmati rice layered with saffron, caramelized onions, and tender spiced meat.',
  },
  {
    id: 'gal-starters-1',
    title: 'Charcoal Tandoor & Kebab Platter',
    category: 'Starters',
    image: '/images/starters-tandoori.jpg',
    caption: 'Smoky Tandoori Chicken, Paneer Tikka, and Seekh Kebabs served with mint chutney.',
  },
  {
    id: 'gal-chinese-1',
    title: 'Wok-Tossed Hakka Noodles & Chilli Chicken',
    category: 'Chinese Dishes',
    image: '/images/chinese-fastfood.jpg',
    caption: 'High-flame Indo-Chinese favorites bursting with smoky wok flavor.',
  },
  {
    id: 'gal-indian-3',
    title: 'Fresh Clay-Oven Indian Breads',
    category: 'Indian Cuisine',
    image: '/images/breads.jpg',
    caption: 'Garlic Naan, Laccha Paratha, and Butter Tandoori Roti straight from the tandoor.',
  },
  {
    id: 'gal-desserts-1',
    title: 'Traditional Gulab Jamun & Rasmalai',
    category: 'Desserts',
    image: '/images/desserts.jpg',
    caption: 'Classic Indian sweets infused with cardamom and saffron.',
  },
  {
    id: 'gal-beverages-1',
    title: 'Mango Lassi, Virgin Mojito & Masala Chai',
    category: 'Beverages',
    image: '/images/beverages.jpg',
    caption: 'Refreshing coolers, creamy lassis, and freshly brewed spiced chai.',
  },
  {
    id: 'gal-starters-2',
    title: 'Artisan Soups & Crispy Starters',
    category: 'Starters',
    image: '/images/soups.jpg',
    caption: 'Steaming Sweet Corn and Hot & Sour soups crafted to open your appetite.',
  },
  {
    id: 'gal-interior-2',
    title: 'Craft & Spice Preparation',
    category: 'Restaurant Interior',
    image: '/images/kitchen-craft.jpg',
    caption: 'Fresh whole spices and meticulous plating inside our hygienic kitchen.',
  },
];
