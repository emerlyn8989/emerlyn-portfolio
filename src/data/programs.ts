export interface SubCourseItem {
  name: string;
  detail: string;
}

export interface CourseOption {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  duration: string;
  depthLimit: string;
  ratio?: string;
  level: string;
  highlights: string[];
  subCourses?: SubCourseItem[];
  overview: string;
}

export const COURSE_OPTIONS: CourseOption[] = [
  {
    id: 'discover-scuba',
    title: 'Discover Scuba Diving',
    shortDescription: 'Try diving for the first time with a professional guide.',
    image: '/assets/aistudio/discover-scuba-dive-manta__FocusFillWyIwLjAwIiwiMC4wMCIsMTkyMCwxMDgwXQ.jpeg_83bf8fd1.webp',
    duration: 'Half Day',
    depthLimit: 'Max 12m (40ft)',
    ratio: 'Private 1-on-1 Only',
    level: 'Complete Beginners · No License Needed',
    highlights: [
      'Calm, patient shallow-water briefing before entering the ocean',
      'Full rental equipment & dedicated 1-on-1 private instructor supervision',
      'Explore vibrant Bali coral reefs at your own comfortable pace',
    ],
    overview:
      'Designed exclusively as a private 1-on-1 session for first-time divers who want a gentle, unhurried introduction to breathing underwater. We take our time mastering mask clearing and buoyancy so you feel completely safe and relaxed.',
  },
  {
    id: 'padi-certification',
    title: 'PADI Certification Courses',
    shortDescription: 'Get certified and explore the underwater world.',
    image: '/assets/aistudio/images_2_bc9d3c49.jpeg',
    duration: 'Flexible · Course Dependent',
    depthLimit: '18m to 40m+',
    ratio: 'Small Group · 1-on-1 up to Max 1-on-3',
    level: 'Open Water · Advanced · Rescue & EFR · DM · Specialties',
    subCourses: [
      {
        name: 'Open Water Diver',
        detail: 'Entry-level certification (max 18m) covering essential diving theory, confined-water skills, and open-water dives.',
      },
      {
        name: 'Advanced Open Water Diver',
        detail: 'Build confidence to 30m with Deep Diving, Underwater Navigation, and Adventure Dives tailored to your interests.',
      },
      {
        name: 'Rescue Diver & EFR',
        detail: 'Emergency First Response (First Aid & CPR) paired with real-world underwater rescue, prevention, and diver-assist skills.',
      },
      {
        name: 'Divemaster (DM)',
        detail: 'Your first PADI professional rating — master leadership, dive guiding, mapping, and assisting instructor-led courses.',
      },
      {
        name: 'PADI Specialty Courses',
        detail: 'Peak Performance Buoyancy, Enriched Air Nitrox, Deep Diver, Drift, Night, Underwater Photography & more.',
      },
    ],
    highlights: [
      'Small-class teaching: 1-on-1, 1-on-2, or maximum 1-on-3 per instructor',
      'Internationally recognized PADI eLearning & open-water ocean training',
      'Safety-first pacing with complimentary underwater milestone photos',
    ],
    overview:
      'All PADI certification courses are taught in strict small groups (1-on-1 up to a maximum of 1-on-3) so you receive attentive coaching, comfortable pacing, and strong underwater fundamentals at every level.',
  },
  {
    id: 'private-coaching',
    title: 'Private VIP Coaching',
    shortDescription: 'Personalized training to achieve your goals.',
    image: '/assets/aistudio/images_f3b23a20.jpeg',
    duration: 'Custom VIP Schedule',
    depthLimit: '18m to 40m (Specialty Dependent)',
    ratio: 'Private VIP · 1-on-1 or 1-on-2',
    level: 'PADI Specialty Courses & Custom Coaching',
    subCourses: [
      {
        name: 'Wreck Diver Specialty',
        detail: 'Safely plan, navigate, and explore iconic shipwrecks like Bali’s USAT Liberty with proper buoyancy and line techniques.',
      },
      {
        name: 'Deep Diver Specialty (Up to 40m)',
        detail: 'Extend your recreational depth limits safely with gas management, narcosis awareness, and deep-water procedures.',
      },
      {
        name: 'Peak Performance Buoyancy (PPB)',
        detail: 'Fine-tune trim, weight distribution, and breathing control for effortless hovering and lower air consumption.',
      },
      {
        name: 'Enriched Air (Nitrox) Diver',
        detail: 'Dive longer with shorter surface intervals by learning how to plan and safely dive with Enriched Air Nitrox.',
      },
      {
        name: 'Drift, Night & Underwater Photography',
        detail: 'Master current diving, night reef exploration, or underwater camera stability tailored to your personal goals.',
      },
    ],
    highlights: [
      'Dedicated 1-on-1 (or private 1-on-2) VIP instruction tailored entirely to your pace',
      'Official PADI Specialty certifications counted toward Master Scuba Diver',
      'Ideal for wreck exploration, buoyancy mastery, and returning diver refreshers',
    ],
    overview:
      'Private VIP coaching focused on PADI Specialty certifications and personalized skill refinement—from shipwreck diving and deep exploration to neutral buoyancy and underwater photography.',
  },
  {
    id: 'dive-trips',
    title: 'Dive Trips & Ocean Experiences',
    shortDescription: 'Join amazing dive trips around the world.',
    image: '/assets/aistudio/images_3_c197cb93.jpeg',
    duration: 'Day Trips & Multi-Day Expeditions',
    depthLimit: 'Site Dependent (12m–30m)',
    ratio: 'Small Group · Guided Ocean Trips',
    level: 'Bali · Malaysia (Aur & Tioman) · Okinawa · Bohol · Weh',
    subCourses: [
      {
        name: 'Bali Diving (Indonesia)',
        detail: 'Explore Nusa Penida (Manta Point & Crystal Bay), Tulamben USAT Liberty Wreck, Amed, and Menjangan Island.',
      },
      {
        name: 'Malaysia — Pulau Aur',
        detail: 'Crystal-clear offshore waters, vibrant coral walls, pelagic marine life, and relaxing island dive escapes.',
      },
      {
        name: 'Malaysia — Tioman Island',
        detail: 'Protected marine parks, colorful coral gardens, turtles, reef sharks, and welcoming dive sites for all certification levels.',
      },
      {
        name: 'Okinawa (Japan)',
        detail: 'Dive the Kerama Islands and Blue Cave with high-visibility turquoise waters, vibrant reefs, manta rays, and sea turtles.',
      },
      {
        name: 'Bohol (Philippines)',
        detail: 'Explore Panglao and Balicasag Island’s dramatic coral walls, turtle sanctuaries, jackfish schools, and macro treasures.',
      },
      {
        name: 'Pulau Weh (Indonesia)',
        detail: 'Uncrowded volcanic reefs in Aceh featuring crisp visibility, reef sharks, eagle rays, and rich underwater biodiversity.',
      },
    ],
    highlights: [
      'Guided trips across Bali, Pulau Aur, Tioman, Okinawa, Bohol & Pulau Weh',
      'Small curated groups focused on safety, comfort, and unhurried dives',
      'Marine-life encounters with mantas, sea turtles, reef sharks & whale sharks',
    ],
    overview:
      'Join Emerlyn for unforgettable guided dive trips across Bali, Pulau Weh, Malaysia (Pulau Aur & Tioman), Okinawa, and Bohol—always organized in small, attentive groups with safety and marine conservation at heart.',
  },
];

export const DIVE_TIPS = [
  {
    title: '01. Slow, Deep Breathing',
    summary:
      'Long, relaxed exhales lower your heart rate underwater, improve air consumption, and naturally help you settle into neutral buoyancy.',
  },
  {
    title: '02. Equalize Early & Often',
    summary:
      'Equalize gently before you feel ear pressure—every meter during the first 10 meters of descent makes the rest of your dive effortless.',
  },
  {
    title: '03. Look With Your Eyes, Not Your Hands',
    summary:
      'Keeping hands tucked calmly in front preserves delicate coral reefs and keeps your trim balanced horizontally in the water.',
  },
  {
    title: '04. Never Rush Your First Dive',
    summary:
      'Feeling nervous is completely normal. Tell your instructor how you feel on the surface so you can take extra time at shallow depth.',
  },
];
