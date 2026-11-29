export const COMPANY = {
  name: 'AirWays Home Cleaning',
  phone: '(877) 748-9186',
  phoneHref: 'tel:+18777489186',
  email: 'info@airwayshomecleaning.com',
  emailHref: 'mailto:info@airwayshomecleaning.com',
  facebook: 'https://www.facebook.com/',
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
      "Remove 99% of allergens, dust, and mold for hospital-grade indoor air quality. NADCA-certified cleaning process.",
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
    shortTitle: 'Chimney',
    badge: 'CERTIFIED',
    badgeColor: 'bg-violet-600',
    icon: 'star',
    description:
      'Certified creosote removal and safety inspections for fireplace peace of mind. Expert service guaranteed.',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  },
]

export const SERVICE_OPTIONS = [
  'Air Duct Cleaning',
  'Dryer Vent Cleaning',
  'Chimney Sweep',
  'Air Vent Cleaning',
  'Bundle Package',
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
    service: 'Chimney Sweep',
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
