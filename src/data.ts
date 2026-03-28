export interface Car {
  id: number;
  slug: string;
  title: string;
  category: string;
  url: string;
  spec: string;
  year: string;
  engine: string;
  power: string;
  drivetrain: string;
  weight: string;
  origin: string;
  description: string;
  gallery: string[];
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tag: string;
  image: string;
  body: string[]; // paragraphs
  relatedCarSlugs: string[];
  gallery: string[];
}

export const CARS: Car[] = [
  {
    id: 1,
    slug: 'r34',
    title: 'Midnight R34',
    category: 'Skyline GT-R BNR34',
    url: '/gallery_r34.png',
    spec: 'RB26DETT // AWD // Twin Turbo',
    year: '1999',
    engine: '2.6L RB26DETT Twin-Turbo I6',
    power: '280 PS (factory) / est. 330+ PS',
    drivetrain: 'ATTESA E-TS Pro AWD',
    weight: '1,560 kg',
    origin: 'Tokyo, Japan',
    description:
      'The BNR34 is the final and most celebrated chapter of the GT-R lineage — a car that rewrote the physics textbook and terrorised every supercar it encountered on the Nürburgring. This particular build wears its Midnight Purple paint like armour, a factory option so deep it shifts from blue to purple under different light. Shot on a rain-soaked stretch of the Shuto Expressway at 2 AM, with the city reflected perfectly in the asphalt beneath it.',
    gallery: [
      '/gallery_r34_midnight_1773488938560.png',
      'https://images.unsplash.com/photo-1555626906-fcf10d6852b5?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200'
    ],
  },
  {
    id: 2,
    slug: 'supra',
    title: 'Supra Spirit',
    category: 'A80 Supra JZA80',
    url: '/gallery_supra.png',
    spec: '2JZ-GTE // RWD // Sequential TT',
    year: '1997',
    engine: '3.0L 2JZ-GTE Twin-Turbo I6',
    power: '280 PS (factory) / est. 480+ PS',
    drivetrain: 'Rear-Wheel Drive',
    weight: '1,520 kg',
    origin: 'Kobe, Japan',
    description:
      'The A80 Supra is the car that turned the 2JZ engine into a legend. Virtually indestructible, capable of handling twice its factory power with minimal modification, it became the go-to platform for tuners from Osaka to Osaka. This white RZ-S was photographed in the industrial underbelly of Tokyo\'s port district at golden hour — the rusted overpasses and crumbling concrete forming a perfect contrast to the car\'s pristine lines.',
    gallery: [
      '/gallery_supra_spirit_1773488961206.png',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1626847037657-fd3622613ce3?auto=format&fit=crop&q=80&w=1200'
    ],
  },
  {
    id: 3,
    slug: 'rx7',
    title: 'Rotary Soul',
    category: 'RX-7 FD3S',
    url: '/gallery_rx7.png',
    spec: '13B-REW // RWD // Sequential TT',
    year: '1995',
    engine: '1.3L 13B-REW Twin-Rotor Sequential-TT',
    power: '255 PS (factory)',
    drivetrain: 'Rear-Wheel Drive',
    weight: '1,260 kg',
    origin: 'Hiroshima, Japan',
    description:
      'Mazda\'s rotary masterpiece — lighter than air, revving to 8,000 RPM with a high-pitched wail that sounds like nothing else on earth. The FD3S is sculpture as much as vehicle: every panel curve feeds air purposefully, every gram saved deliberately. This candy-red example, tracked and lived-in, was captured mid-drift on a closed stretch of Osaka\'s industrial waterfront. The tyre smoke rolled out under the orange glow of sodium street lamps like a painting.',
    gallery: [
      '/gallery_rx7_rotary_1773488989239.png',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1594976612316-cfc941ccbe69?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200'
    ],
  },
  {
    id: 4,
    slug: 'nsx',
    title: 'NSX Precision',
    category: 'NA1 NSX Type-R',
    url: '/gallery_nsx.png',
    spec: 'C32B // MR // NA VTEC',
    year: '1994',
    engine: '3.0L C30A VTEC V6 (NA)',
    power: '274 PS',
    drivetrain: 'Mid-Engine, Rear-Wheel Drive',
    weight: '1,230 kg',
    origin: 'Tochigi, Japan',
    description:
      'Honda asked Ayrton Senna to help develop a car. The result was the NSX — the first mass-produced all-aluminium monocoque sports car in the world. Where the Supra overpowers and the R34 intimidates, the NSX seduces. It asks more of its driver and rewards more in return. This championship white NA1 was found in a silent multi-storey in Shinjuku at midnight, looking as though it had just rolled off the Tochigi production line thirty years ago.',
    gallery: [
      '/gallery_nsx_precision_1773489033068.png',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200'
    ],
  },
  {
    id: 5,
    slug: 'silvia',
    title: 'Silvia Touge',
    category: 'S15 Silvia Spec-R',
    url: '/gallery_silvia.png',
    spec: 'SR20DET // RWD // Kouki',
    year: '2000',
    engine: '2.0L SR20DET Turbo I4',
    power: '250 PS (factory)',
    drivetrain: 'Rear-Wheel Drive',
    weight: '1,240 kg',
    origin: 'Gunma, Japan',
    description:
      'The S15 was Nissan\'s swan song for the Silvia nameplate — the sharpest, most refined of the lot. Its SR20DET engine pulls hard from low revs and the chassis communicates every nuance of the road through its wheel. This wide-body Spec-R was shot on the Akagi mountain pass in Gunma, the same roads immortalised in Initial D, exactly at dusk. The mountains dissolved into mist behind the car as the last light faded.',
    gallery: [
      '/gallery_silvia_drift_1773489047235.png',
      'https://images.unsplash.com/photo-1555626906-fcf10d6852b5?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200'
    ],
  },
  {
    id: 6,
    slug: 'ae86',
    title: 'Hachiroku Legend',
    category: 'AE86 Trueno GTV',
    url: '/gallery_ae86.png',
    spec: '4A-GE // RWD // Panda Livery',
    year: '1986',
    engine: '1.6L 4A-GE Twin-Cam I4',
    power: '128 PS (stock)',
    drivetrain: 'Rear-Wheel Drive',
    weight: '925 kg',
    origin: 'Gunma, Japan',
    description:
      'The AE86 should be a footnote in automotive history — underpowered by modern standards, ancient by any metric. Instead it became a cultural touchstone. Immortalised by the manga Initial D and subsequent anime, it is the car that taught a generation about tofu, mountain passes, and the purity of driving with nothing between you and the road. This Fujiwara Tofu Shop liveried example was found on the hairpins of Akagi mountain, where the original legend was born.',
    gallery: [
      '/gallery_ae86_hachiroku_1773489101273.png',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1555626906-fcf10d6852b5?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200'
    ],
  },
];

export const ARTICLES: Article[] = [
  {
    id: 1,
    slug: 'holy-trinity',
    title: 'The Holy Trinity of 90s JDM',
    excerpt:
      'R34, FD, A80 — why the Skyline, RX-7, and Supra remain the most coveted Japanese machines ever built.',
    date: 'Jan 18, 2026',
    tag: 'Editorial',
    image: '/gallery_r34.png',
    body: [
      'There is a phrase in Japanese — "ichigo ichie" — which translates roughly as "one time, one meeting." A reminder that every moment is singular, irreplaceable, and will never come again. The Nissan Skyline GT-R R34, the Mazda RX-7 FD3S, and the Toyota Supra A80 are the automotive embodiment of this idea. The regulations that created them — Japan\'s gentleman\'s agreement capping power at 280 PS, strict emissions targets, an export market hungry for heroes — aligned once, produced three legends, and closed forever.',
      'What makes the trinity mythological rather than merely historical is the sheer diversity of approach. Nissan bet on technology: the RB26DETT twin-turbo, the ATTESA AWD system, the electromagnetic torque vectoring. Toyota bet on engineering margin — a 2JZ block so overbuilt it practically begged tuners to double its power. Mazda bet on philosophy: the rotary engine, featherweight aluminium panels, a car that weighed less than a modern hot hatch and felt exactly like it.',
      'Today, original Supra RZ examples trade above ¥30 million at auction. R34 V-Spec IIs with documented history command more. The FD3S, long the underdog of the three, has caught up entirely. These are not bubble prices — they reflect a genuine, growing understanding that these cars represent a closed chapter. Japan\'s JDM era ended with emissions legislation, platform consolidation, and a shift toward global rather than domestic engineering. The trinity will not come again.',
      'At Old-Cool, we document the survivors. The cars that spent thirty years in garages in Saitama and Kanagawa, or were serviced at Nismo and Trust by technicians who still remember them new. Every photograph we take is a statement: this existed, this was real, and it was extraordinary.',
    ],
    relatedCarSlugs: ['r34', 'rx7', 'supra'],
    gallery: [
      '/gallery_r34_midnight_1773488938560.png',
      '/gallery_rx7_rotary_1773488989239.png',
      '/gallery_supra_spirit_1773488961206.png',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200'
    ],
  },
  {
    id: 2,
    slug: 'daikoku-nights',
    title: 'Daikoku Nights: A Photo Journal',
    excerpt:
      'The neon-soaked parking area that defines Tokyo\'s underground car culture. We went every Friday for three months.',
    date: 'Feb 04, 2026',
    tag: 'Journal',
    image: '/gallery_silvia.png',
    body: [
      'Daikoku Parking Area sits at the confluence of three expressways in Yokohama, a concrete island suspended above the city below. On any given Friday night from around eleven o\'clock, it becomes something closer to a pilgrimage site than a motorway service station. The cars come from across the Kanto region — modified Silvias and Chasers, preserved GT-Rs and Supras, the occasional Evo or STi — and their owners come with them, folding arms on bonnets and talking quietly about builds and upgrades and the old days.',
      'We shot Daikoku every Friday for twelve weeks. The first week we arrived too early, at 10 PM, and found an empty car park with the sodium lights humming over bare tarmac. By midnight the cars began arriving in convoys. By 1 AM the lot was full. By 3 AM it had mostly dissolved, the cars dispersing back onto the Shuto like a tide going out, taillights fading into the expressway.',
      'What struck us most was not the cars themselves — extraordinary as many were — but the atmosphere. There is a restraint to it, a seriousness. People don\'t rev engines aggressively or perform for the camera. They look at each other\'s cars the way you might look at art in a gallery: with close attention, occasionally crouching to inspect a detail, exchanging a few considered words. The noise is mostly human — conversation, the click of cameras, footsteps on wet asphalt.',
      'These photographs are our attempt to capture not just the machines but that atmosphere. The specific quality of light at Daikoku — sodium-orange overhead, neon from distant Yokohama on the horizon, headlights and tail lights crossing on the expressway beneath. The way steam rises from the coffee машины. The way a white S15 looks at 2 AM when the rain has just stopped and the tarmac is still wet.',
    ],
    relatedCarSlugs: ['silvia', 'r34', 'ae86'],
    gallery: [
      '/gallery_silvia_drift_1773489047235.png',
      'https://images.unsplash.com/photo-1555626906-fcf10d6852b5?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200'
    ],
  },
  {
    id: 3,
    slug: 'analog-soul',
    title: 'Analogue Soul, Vintage Glass',
    excerpt:
      'How we use 1970s Leica and Nikon anamorphic lenses to bring a cinematic, film-soaked quality to modern automotive photography.',
    date: 'Mar 01, 2026',
    tag: 'Technique',
    image: '/gallery_ae86_hachiroku_1773489101273.png',
    body: [
      'Every lens is a point of view. Modern automotive photography tends toward clinical precision — f/8, aperture priority, maximum resolution, corner-to-corner sharpness. The car rendered as a technical object. But a car is not a technical object. A car — particularly a thirty-year-old Japanese sports car that has been driven hard and loved fiercely — carries history inside it. Our approach to photographing these machines is to match the character of the optic to the character of the subject.',
      'We shoot primarily with three lenses: a Leica Noctilux-M 50mm f/1.0 from 1978, a Nikkor 58mm f/1.2 Noct from 1977, and a Canon FD 85mm f/1.2 L from 1981. Adapted to digital bodies via full-frame mirrorless systems. Each renders light differently — the Noctilux produces a signature swirl in the bokeh, a slight haze wide open that feels like memory rather than photograph. The Noct is more painterly, its out-of-focus transitions smooth and cinematic. The Canon renders colour with a warmth that sits naturally against the ambient lighting of Tokyo at night.',
      'The practical reality of shooting wide-open vintage glass in low light is that you lose a lot of frames to missed focus. We accept this. A session might produce 800 exposures and yield 12 images we consider strong. That ratio would horrify a commercial photographer but it keeps our selection honest — if an image made the cut, it is genuinely exceptional, not merely technically correct.',
      'The AE86 photographed for this issue was shot entirely on the Noctilux at f/1.0 or f/1.4, hand-held, in available light on the mountain pass. No flash, no reflectors, no assistants. Just the car, the mountain, the last forty minutes of blue-hour light, and a lens that was already ten years old when the AE86 rolled off the production line in 1986.',
    ],
    relatedCarSlugs: ['ae86', 'rx7', 'nsx'],
    gallery: [
      '/gallery_ae86_hachiroku_1773489101273.png',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1555626906-fcf10d6852b5?auto=format&fit=crop&q=80&w=1200'
    ],
  },
];

export interface Video {
  id: number;
  slug: string;
  title: string;
  thumbnail: string;
  duration: string;
  location: string;
  youtubeId: string;
}

export const VIDEOS: Video[] = [
  {
    id: 1,
    slug: 'tokyo-drift-reality',
    title: 'The Reality of Tokyo Drift',
    thumbnail: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200',
    duration: '12:45',
    location: 'Shinjuku // Tokyo',
    youtubeId: 'O_fB9v7A3Qc'
  },
  {
    id: 2,
    slug: 'daikoku-morning-meet',
    title: 'Daikoku Mornings',
    thumbnail: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200',
    duration: '08:20',
    location: 'Yokohama // PA',
    youtubeId: '2b3x6A_9Lp0'
  },
  {
    id: 3,
    slug: 'mountain-pass-runners',
    title: 'Mountain Pass Runners',
    thumbnail: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200',
    duration: '15:30',
    location: 'Mount Akagi // Gunma',
    youtubeId: 'qN_l_XvLz_I'
  },
  {
    id: 4,
    slug: 'osaka-kanjo-culture',
    title: 'Osaka Loop: Kanjozoku',
    thumbnail: 'https://images.unsplash.com/photo-1620067981541-1188dc82413a?auto=format&fit=crop&q=80&w=1200',
    duration: '10:15',
    location: 'Hanshin Expressway // Osaka',
    youtubeId: 'n7xH_8yLw_Y'
  }
];
