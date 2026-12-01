const QUOTE_SMS_BODY = 'Hi, I need a quote for your services.'

export const COMPANY = {
  name: 'AirWays Home Cleaning',
  phone: '(414) 284-9820',
  phoneDigits: '+14142849820',
  /** Opens SMS app with a prefilled quote request (not a phone call). */
  smsHref: `sms:+14142849820?body=${encodeURIComponent(QUOTE_SMS_BODY)}`,
  phoneHref: `sms:+14142849820?body=${encodeURIComponent(QUOTE_SMS_BODY)}`,
  email: 'airwayshomecleaning@gmail.com',
  emailHref: 'mailto:airwayshomecleaning@gmail.com',
  facebook: 'https://www.facebook.com/profile.php?id=100081966180199',
  whatsapp: '+1 (262) 873-7564',
  whatsappDigits: '12628737564',
  whatsappHref: `https://wa.me/12628737564?text=${encodeURIComponent(QUOTE_SMS_BODY)}`,
  tagline: 'Professional home air quality services you can trust.',
  hours: 'Mon–Sun: 8:00 AM – 8:00 PM',
  location: 'Serving Your Local Area',
}

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services', hasDropdown: true },
  { label: 'About Us', path: '/about' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact Us', path: '/contact' },
]

export const SERVICES = [
  {
    id: 'air-duct',
    slug: 'air-duct-cleaning',
    title: 'Air Duct Cleaning',
    shortTitle: 'Air Duct Cleaning',
    badge: 'MOST POPULAR',
    badgeColor: 'bg-teal-500',
    icon: 'leaf',
    description:
      'Remove 99% of allergens, dust, and mold for hospital-grade indoor air quality. NADCA-certified cleaning process.',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'dryer-vent',
    slug: 'dryer-vent-cleaning',
    title: 'Dryer Vent Cleaning',
    shortTitle: 'Dryer Vent',
    badge: 'FIRE PREVENTION',
    badgeColor: 'bg-red-500',
    icon: 'shield',
    description:
      'Prevent fire hazards and reduce energy costs with professional lint removal. Protect your family today.',
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'chimney',
    slug: 'chimney-cleaning',
    title: 'Chimney Cleaning',
    shortTitle: 'Chimney Sweep',
    badge: 'CERTIFIED',
    badgeColor: 'bg-violet-600',
    icon: 'star',
    description:
      'Certified creosote removal and safety inspections for fireplace peace of mind. Expert service guaranteed.',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  },
]

export const SERVICE_DETAILS = {
  'air-duct-cleaning': {
    slug: 'air-duct-cleaning',
    title: 'Air Duct Cleaning',
    heroTitle: 'Professional Air Duct Cleaning with Sanitization & Mold Treatment',
    heroSubtitle:
      'EPA-registered antimicrobial treatment kills 99.9% of bacteria, viruses, and mold spores. NADCA-certified technicians.',
    heroImage:
      'https://images.unsplash.com/photo-1504328345608-1c27f42d8751?auto=format&fit=crop&w=1600&q=80',
    beforeAfterImage:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=80',
    beforeAfterHeading: 'See the Difference We Make',
    aboutImage:
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80',
    aboutHeading: 'What Is Air Duct Cleaning?',
    aboutParagraphs: [
      'Air duct cleaning is a comprehensive process that removes dust, debris, allergens, and contaminants from your home’s HVAC system — including supply and return ducts, vents, registers, and the air handler.',
      'Our technicians use industrial HEPA vacuums, rotating brushes, and compressed air to dislodge buildup from duct walls, then finish with professional EPA-registered sanitization and antimicrobial mold treatment for cleaner, healthier air.',
      'Homes with pets, allergies, recent renovations, or visible dust around vents typically see the biggest improvement after a full system cleaning.',
    ],
    whyChoose: [
      {
        title: 'NADCA Certified',
        text: 'Industry-leading certification with ongoing professional education and quality standards.',
        icon: 'award',
      },
      {
        title: 'EPA-Approved Products',
        text: 'Eco-friendly, non-toxic antimicrobials safe for children and pets. Zero harsh chemicals.',
        icon: 'leaf',
      },
      {
        title: 'Fully Insured',
        text: '$2M liability coverage and workers’ comp protection for complete peace of mind.',
        icon: 'shield',
      },
      {
        title: '100% Satisfaction',
        text: 'If you’re not completely satisfied, we’ll make it right — guaranteed, no questions asked.',
        icon: 'heart',
      },
    ],
    benefitsHeading: 'Benefits of Professional Air Duct Cleaning',
    benefits: [
      {
        title: '99.9% Pathogen Elimination',
        text: 'Professional antimicrobial treatment kills bacteria (E. coli, Staph), viruses (influenza, coronavirus), and mold spores that cause illness.',
        icon: 'shield',
      },
      {
        title: 'Improved Respiratory Health',
        text: 'Removes allergens (dust mites, pollen, pet dander), reducing asthma attacks, allergic reactions, and respiratory infections.',
        icon: 'lungs',
      },
      {
        title: 'Long-Term Mold Prevention',
        text: 'Antimicrobial barrier helps prevent future mold growth for months, protecting family members from mycotoxins.',
        icon: 'leaf',
      },
      {
        title: '15–25% Energy Savings',
        text: 'Clean systems deliver conditioned air more efficiently, reducing utility bills and extending equipment lifespan.',
        icon: 'zap',
      },
      {
        title: 'Odor Elimination',
        text: 'Removes musty smells from mold, pet odors, tobacco residue, and cooking smells trapped in ductwork.',
        icon: 'wind',
      },
      {
        title: 'Cleaner Living Environment',
        text: 'Reduces dust settling on furniture, electronics, and floors so your home stays cleaner longer.',
        icon: 'home',
      },
    ],
    processHeading: 'Our Air Duct Cleaning Process',
    process: [
      {
        title: 'Inspection & Assessment',
        text: 'Camera inspection identifies contamination levels, mold growth, structural issues, and system condition before we begin.',
      },
      {
        title: 'Home Protection',
        text: 'We protect your furniture and floors with drop cloths, seal vents strategically, and set up HEPA filtration to contain dust.',
      },
      {
        title: 'Deep Physical Cleaning',
        text: 'Industrial HEPA-filtered vacuums create negative pressure while rotating brushes and compressed air tools dislodge debris.',
      },
      {
        title: 'Antimicrobial Mold Treatment',
        text: 'EPA-registered antimicrobial fogger eliminates 99.9% of mold spores, bacteria, viruses, and allergens throughout the system.',
      },
      {
        title: 'Hospital-Grade Disinfection',
        text: 'Medical-grade disinfectant spray targets high-contamination areas like coils, plenums, and air handlers.',
      },
      {
        title: 'Verification & Report',
        text: 'Post-cleaning camera inspection confirms complete debris removal with before/after photos for your records.',
      },
    ],
    faqs: [
      {
        q: 'How often should air ducts be professionally cleaned?',
        a: 'NADCA recommends every 3–5 years for typical homes, or every 1–3 years for homes with pets, smokers, allergies, recent renovations, or visible mold/dust issues.',
      },
      {
        q: 'What’s included in your antimicrobial treatment?',
        a: 'We use EPA-registered antimicrobial foggers and disinfectant sprays that kill 99.9% of bacteria, viruses, and mold spores — safe for households with children and pets when applied by professionals.',
      },
      {
        q: 'Will cleaning create dust or mess in my home?',
        a: 'No. We use industrial-grade HEPA filtration to create negative pressure, containing contaminants inside the duct system so dust does not enter your living spaces.',
      },
    ],
  },

  'dryer-vent-cleaning': {
    slug: 'dryer-vent-cleaning',
    title: 'Dryer Vent Cleaning',
    heroTitle: 'Professional Dryer Vent Cleaning for Fire Prevention & Efficiency',
    heroSubtitle:
      'Remove dangerous lint buildup that causes dryer fires, longer dry times, and wasted energy. Fast, thorough, and fully insured service.',
    heroImage:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=80',
    beforeAfterImage:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80',
    beforeAfterHeading: 'See the Difference We Make',
    aboutImage:
      'https://images.unsplash.com/photo-1581578021450-cb5d8f0b8c7f?auto=format&fit=crop&w=900&q=80',
    aboutHeading: 'What Is Dryer Vent Cleaning?',
    aboutParagraphs: [
      'Dryer vent cleaning removes lint, debris, and blockages from the flexible duct and exterior exhaust that carries hot air out of your home.',
      'Lint is highly flammable. When vents clog, heat and moisture build up inside the dryer — raising fire risk, stressing the appliance, and driving up energy bills.',
      'Our technicians inspect the full vent run, clear the line with specialized brushes and vacuums, and verify strong airflow so your dryer runs safer and faster.',
    ],
    whyChoose: [
      {
        title: 'Fire Prevention Focus',
        text: 'Lint buildup is a leading cause of dryer fires. We clear the full vent path for safer operation.',
        icon: 'shield',
      },
      {
        title: 'Faster Dry Times',
        text: 'Restricted airflow makes clothes take longer to dry. Cleaning restores proper exhaust performance.',
        icon: 'zap',
      },
      {
        title: 'Fully Insured',
        text: '$2M liability coverage and trained technicians who protect your laundry room and exterior walls.',
        icon: 'award',
      },
      {
        title: '100% Satisfaction',
        text: 'If you’re not completely satisfied, we’ll make it right — guaranteed, no questions asked.',
        icon: 'heart',
      },
    ],
    benefitsHeading: 'Benefits of Professional Dryer Vent Cleaning',
    benefits: [
      {
        title: 'Reduced Fire Risk',
        text: 'Clearing lint from the vent run dramatically lowers the chance of dryer-related house fires.',
        icon: 'shield',
      },
      {
        title: 'Lower Energy Bills',
        text: 'A clean vent lets hot air escape freely so the dryer doesn’t overwork and waste electricity or gas.',
        icon: 'zap',
      },
      {
        title: 'Longer Appliance Life',
        text: 'Less heat stress on motors and heating elements helps your dryer last years longer.',
        icon: 'home',
      },
      {
        title: 'Better Air Quality',
        text: 'Blocked vents can push moist, lint-filled air back into the home. Cleaning keeps exhaust going outside.',
        icon: 'wind',
      },
      {
        title: 'Shorter Dry Cycles',
        text: 'Clothes finish faster when airflow is unrestricted — saving time on every load.',
        icon: 'leaf',
      },
      {
        title: 'Moisture Control',
        text: 'Proper exhaust prevents humidity buildup that can lead to mildew near the laundry area.',
        icon: 'lungs',
      },
    ],
    processHeading: 'Our Dryer Vent Cleaning Process',
    process: [
      {
        title: 'Visual & Airflow Check',
        text: 'We inspect the dryer connection, vent path, and exterior termination for crush points and heavy lint.',
      },
      {
        title: 'Disconnect & Protect',
        text: 'The dryer is carefully moved as needed and floors are protected before we open the vent line.',
      },
      {
        title: 'Full-Line Brushing',
        text: 'Specialized rotary brushes and vacuum extraction remove lint through the entire duct run.',
      },
      {
        title: 'Exterior Exhaust Clear',
        text: 'We clean the outdoor hood or wall cap so flaps open freely and animals or debris can’t block flow.',
      },
      {
        title: 'Reconnect & Test',
        text: 'Everything is resecured and we verify strong, hot exhaust at the exterior during a test cycle.',
      },
      {
        title: 'Findings & Tips',
        text: 'You get a quick report on vent condition plus simple habits to keep lint from rebuilding fast.',
      },
    ],
    faqs: [
      {
        q: 'How often should dryer vents be cleaned?',
        a: 'Most households should clean dryer vents at least once a year. High-usage homes, long vent runs, or multi-level exhaust paths may need service every 6–12 months.',
      },
      {
        q: 'What are warning signs of a clogged dryer vent?',
        a: 'Clothes take multiple cycles to dry, the dryer or laundry room feels very hot, a burning smell appears, or little airflow comes from the outdoor vent.',
      },
      {
        q: 'Do you clean both electric and gas dryers?',
        a: 'Yes. We service electric and gas dryer vents and always prioritize safe disconnect, cleaning, and reconnect procedures for your appliance type.',
      },
    ],
  },

  'chimney-cleaning': {
    slug: 'chimney-cleaning',
    title: 'Chimney Cleaning',
    heroTitle: 'Certified Chimney Sweep & Safety Inspection Services',
    heroSubtitle:
      'Remove dangerous creosote buildup, improve draft, and keep your fireplace safe for the season. Thorough cleaning with before/after documentation.',
    heroImage:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80',
    beforeAfterImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    beforeAfterHeading: 'See the Difference We Make',
    aboutImage:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80',
    aboutHeading: 'What Is Chimney Cleaning?',
    aboutParagraphs: [
      'Chimney cleaning (chimney sweeping) removes soot, creosote, and debris from the firebox, smoke chamber, flue, and cap so smoke can exit safely.',
      'Creosote is highly combustible. Left unchecked, it raises chimney fire risk and can block proper draft, sending smoke and carbon monoxide back into your home.',
      'Our certified sweep process includes a safety inspection, thorough mechanical cleaning, and clear recommendations so you can burn with confidence.',
    ],
    whyChoose: [
      {
        title: 'Certified Sweep Process',
        text: 'Trained technicians follow industry best practices for fireplace and chimney safety.',
        icon: 'award',
      },
      {
        title: 'Creosote Removal',
        text: 'We target the sticky, flammable residue that builds up after repeated wood-burning seasons.',
        icon: 'shield',
      },
      {
        title: 'Fully Insured',
        text: 'Licensed and insured service that protects your home inside and on the rooftop.',
        icon: 'home',
      },
      {
        title: '100% Satisfaction',
        text: 'If you’re not completely satisfied, we’ll make it right — guaranteed, no questions asked.',
        icon: 'heart',
      },
    ],
    benefitsHeading: 'Benefits of Professional Chimney Cleaning',
    benefits: [
      {
        title: 'Chimney Fire Prevention',
        text: 'Removing creosote and debris greatly reduces the chance of a dangerous flue fire.',
        icon: 'shield',
      },
      {
        title: 'Better Draft & Burn',
        text: 'A clean flue helps smoke rise properly so fires burn cleaner with less indoor smoke.',
        icon: 'wind',
      },
      {
        title: 'Healthier Indoor Air',
        text: 'Reduces smoke spillage and particulate that can irritate lungs during fireplace use.',
        icon: 'lungs',
      },
      {
        title: 'Spot Hidden Damage',
        text: 'Inspection can reveal cracked tiles, loose caps, animal nests, or water entry points early.',
        icon: 'award',
      },
      {
        title: 'Season-Ready Fireplace',
        text: 'Start cold-weather burning knowing the system is clear, safer, and performing well.',
        icon: 'home',
      },
      {
        title: 'Longer System Life',
        text: 'Routine sweeping helps protect masonry and metal components from corrosive buildup.',
        icon: 'leaf',
      },
    ],
    processHeading: 'Our Chimney Cleaning Process',
    process: [
      {
        title: 'Safety Inspection',
        text: 'We evaluate the firebox, damper, flue, and chimney exterior for creosote level and hazards.',
      },
      {
        title: 'Home Protection Setup',
        text: 'Drop cloths and containment keep soot from spreading into living areas during the sweep.',
      },
      {
        title: 'Flue Brushing',
        text: 'Specialty brushes and rods remove soot and creosote from the smoke path top to bottom.',
      },
      {
        title: 'Firebox & Smoke Chamber',
        text: 'We clean the firebox and smoke chamber where heavy residue often hides from normal use.',
      },
      {
        title: 'Cap & Spark Arrestor',
        text: 'Caps and screens are cleared of leaves, nests, and debris that restrict exhaust.',
      },
      {
        title: 'Final Check & Report',
        text: 'We verify draft conditions, share findings, and recommend next steps if repairs are needed.',
      },
    ],
    faqs: [
      {
        q: 'How often should a chimney be swept?',
        a: 'The Chimney Safety Institute of America recommends inspection at least once a year. Heavy wood burners often need sweeping annually or more.',
      },
      {
        q: 'Can I use my fireplace if I smell smoke indoors?',
        a: 'Stop using it and schedule an inspection. Smoke in the room can mean a blockage, poor draft, or a closed/damaged damper.',
      },
      {
        q: 'Do you clean gas fireplaces too?',
        a: 'Yes. Gas units still collect dust, debris, and soot. We clean and inspect according to the appliance type and manufacturer guidance.',
      },
    ],
  },
}

export const SERVICE_OPTIONS = [
  'Air Duct Cleaning',
  'Dryer Vent Cleaning',
  'Chimney Sweep',
  'Multiple Services',
]

export const REVIEWS = [
  {
    quote:
      "The difference in our home's air quality after the duct cleaning was immediate. My son's allergies improved dramatically within days!",
    name: 'Sarah M.',
    initials: 'SM',
    color: 'bg-brand',
    service: 'Air Duct Cleaning',
  },
  {
    quote:
      'Professional, on-time, and thorough. They showed me pictures of the lint buildup in my dryer vent—scary stuff! So glad I called them.',
    name: 'James R.',
    initials: 'JR',
    color: 'bg-teal-600',
    service: 'Dryer Vent Cleaning',
  },
  {
    quote:
      "Best chimney sweep service I've used. They explained everything, showed me the before/after, and cleaned up perfectly. Highly recommend!",
    name: 'Linda T.',
    initials: 'LT',
    color: 'bg-indigo-600',
    service: 'Chimney Cleaning',
  },
]

export const BLOG_POSTS = [
  {
    id: 1,
    title: '5 Signs Your Air Ducts Need Professional Cleaning',
    excerpt:
      'Dusty vents, rising energy bills, and allergy flare-ups are common clues your ducts need attention.',
    date: 'Jul 10, 2026',
    category: 'Air Quality',
  },
  {
    id: 2,
    title: 'Why Dryer Vent Cleaning Prevents House Fires',
    excerpt:
      'Lint buildup is a leading cause of dryer fires. Learn how annual cleaning keeps your home safer.',
    date: 'Jun 28, 2026',
    category: 'Safety',
  },
  {
    id: 3,
    title: 'Chimney Sweep Season: What Homeowners Should Know',
    excerpt:
      'Before you light the first fire of the season, a certified sweep can spot hazards you cannot see.',
    date: 'Jun 12, 2026',
    category: 'Maintenance',
  },
]
