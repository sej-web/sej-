export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  section?: string;
  articleSlug?: string;
}

export const ROUTE_SEO_MAP: Record<string, PageSeoMeta> = {
  '/': {
    title: 'Gym in Lower Parel – Train Harder at FORGE Athletic Club',
    description:
      'Visit our premier gym in Lower Parel for Olympic barbells, coach-led classes, recovery yoga, and supplements under ₹1,000. Claim your free 1-day trial now!',
    canonicalPath: '/'
  },
  '/training': {
    title: 'Strength & Athletic Training in Lower Parel | FORGE Club',
    description:
      'Explore structured strength training, MetCon conditioning, and athletic mobility paths tailored for beginners and pros in Mumbai. Find your training path today!',
    canonicalPath: '/training',
    section: 'training'
  },
  '/classes': {
    title: 'Group Fitness, HIIT & Yoga Classes in Lower Parel | FORGE',
    description:
      'Book live weekly strength training, HIIT intervals, and restorative yoga classes led by certified Mumbai coaches. Reserve your spot on the club floor today!',
    canonicalPath: '/classes',
    section: 'classes'
  },
  '/equipment': {
    title: 'Olympic Gym Equipment & Power Racks in Lower Parel | FORGE',
    description:
      'Train on calibrated Eleiko barbells, dual pulley trainers, and turf sled lanes at our Lower Parel fitness club. Book a private floor walkthrough today!',
    canonicalPath: '/equipment',
    section: 'equipment'
  },
  '/coaches': {
    title: 'Certified Personal Trainers in Lower Parel | FORGE Club',
    description:
      'Work with CSCS strength coaches, nutrition specialists, and yoga instructors at FORGE Lower Parel for measurable results. Book a 1-on-1 coaching consult now!',
    canonicalPath: '/coaches',
    section: 'coaches'
  },
  '/beginners': {
    title: 'Beginner Gym Onboarding in Lower Parel | FORGE Athletic',
    description:
      'New to lifting? Start safely at our gym in Lower Parel with a complimentary 45-minute movement screen and custom beginner plan. Claim your starter session!',
    canonicalPath: '/beginners',
    section: 'beginners'
  },
  '/journal': {
    title: 'Fitness Blog: Strength Training, Protein & Yoga | FORGE',
    description:
      'Read coach-written guides on progressive strength training, optimal daily protein intake, and restorative yoga recovery. Apply proven gym science tonight!',
    canonicalPath: '/journal',
    section: 'journal'
  },
  '/journal/strength-training': {
    title: 'Strength Training Guide: Build Power Without Burnout | FORGE',
    description:
      'Master progressive strength training with RIR pacing, tempo control, and a sustainable 4-day split that avoids burnout. Read the full coaching blueprint now!',
    canonicalPath: '/journal/strength-training',
    section: 'journal',
    articleSlug: 'strength-training'
  },
  '/journal/protein-intake': {
    title: 'Protein Intake Guide: Daily Targets & Meal Timing | FORGE',
    description:
      'Optimize daily protein intake (1.6–2.2g/kg), carb timing, and hydration math to build lean muscle without strict dieting. Explore your meal strategy today!',
    canonicalPath: '/journal/protein-intake',
    section: 'journal',
    articleSlug: 'protein-intake'
  },
  '/journal/yoga-recovery': {
    title: 'Yoga & 23-Hour Recovery: Sleep & Contrast Therapy | FORGE',
    description:
      'Combine restorative yoga, deep sleep habits, and sauna contrast therapy to speed recovery and cut stress load. Book your next studio yoga session today!',
    canonicalPath: '/journal/yoga-recovery',
    section: 'journal',
    articleSlug: 'yoga-recovery'
  },
  '/supplements': {
    title: 'Gym Supplements Under ₹1,000: Creatine, Whey & Pre-Workout',
    description:
      'Shop authentic creatine, whey protein, and pre-workouts from Wellcore, MuscleBlaze & Nakpro all under ₹1,000 in Mumbai. Reserve your pack for pickup now!',
    canonicalPath: '/supplements',
    section: 'supplements'
  },
  '/memberships': {
    title: 'Gym Memberships in Lower Parel – Flexible Plans | FORGE',
    description:
      'Compare transparent monthly and annual memberships at our gym in Lower Parel with zero lock-in contracts and 24/7 access. Join FORGE Athletic Club today!',
    canonicalPath: '/memberships',
    section: 'memberships'
  },
  '/corporate': {
    title: 'Corporate Wellness & Gym Plans in Lower Parel | FORGE',
    description:
      'Upgrade team energy with corporate gym memberships and private fitness workshops for Lower Parel offices in Mumbai. Request a custom corporate proposal now!',
    canonicalPath: '/corporate',
    section: 'corporate'
  },
  '/location': {
    title: 'Visit Our Gym in Lower Parel, Mumbai – Hours & Map | FORGE',
    description:
      'Find FORGE Athletic Club at Senapati Bapat Marg, Lower Parel with valet parking, cedar sauna, and daily hours 05:30–23:00. Get directions or call us today!',
    canonicalPath: '/location',
    section: 'location'
  }
};

export function applySeoMetaForPath(rawPath: string) {
  const cleanPath = rawPath === '' ? '/' : rawPath.replace(/\/+$/, '') || '/';
  const meta = ROUTE_SEO_MAP[cleanPath] || ROUTE_SEO_MAP['/'];

  document.title = meta.title;

  const setMetaTag = (selector: string, attrName: string, attrValue: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  const canonicalUrl = `${window.location.origin}${meta.canonicalPath}`;
  let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
}
