const GITHUB_IMG_BASE =
  'https://raw.githubusercontent.com/drkrishaai-cyber/aarunya-aesthetics-3d/main/public/images';

export const imgUrl = (filename) => {
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost')
  ) {
    return `/images/${filename}`;
  }
  return `${GITHUB_IMG_BASE}/${filename}`;
};

export const CLINIC_INFO = {
  name: 'Aarunya Aesthetics',
  marathiName: 'आरुण्य एस्थेटिक्स',
  tagline: 'Smile • Shine • Glow',
  subTagline: 'Dental • Skin • Hair & Laser Clinic',
  philosophy: 'Enhance naturally. Treat ethically. Care completely.',
  since: '2010',
  rating: '4.9',
  reviewCount: 32,
  fiveStarCount: 31,
  address:
    'B-002, Vrajnidhi, Hemu Kalani Road, Irani Wadi Road No. 2, Kandivali West, Mumbai 400067',
  shortAddress: 'Irani Wadi Rd No. 2, Kandivali West, Mumbai',
  plusCode: '6R2R+WQ Mumbai, Maharashtra',
  coords: { lat: 19.202258, lng: 72.8419194 },
  phonePrimary: '+91 98219 92521',
  phonePrimaryRaw: '919821992521',
  phoneGbp: '+91 77381 26588',
  phoneGbpDisplay: '077381 26588',
  landline: '022 3190 1319',
  email: 'rishipundekar@yahoo.in',
  hoursWeekday: 'Mon – Sat: 10:00 AM – 9:00 PM',
  hoursSunday: 'Sun: By Prior Appointment',
  bookingWidgetUrl: 'https://widgets.mydigitalclinic.net/appointment?orgID=6204',
  googleMapsUrl:
    'https://www.google.com/maps/place/Aarunya+Aesthetics/@19.202258,72.8419194,17z/data=!4m8!3m7!1s0x3be7b718bd41d55d:0x54cb1ac9ffd98ac5!8m2!3d19.202258!4d72.8419194!9m1!1b1!16s%2Fg%2F11myqndd1m?entry=ttu',
  shareGoogleUrl: 'https://share.google/P2vXmZeeAdJ4Vw9Wr',
  sisterBranch: {
    name: "Dr. Rashmika's Dental Clinic",
    address:
      'Shop No. 28, C2, Omkar SRA, Janubhoaye Nagar, Kurar Village, Malad East, Mumbai 400097',
  },
};

export const CLINIC_PHOTOS = [
  {
    id: 'reception-lounge',
    title: 'Signature Sage & Gold Lounge',
    category: 'Reception',
    src: imgUrl('reception-lounge.jpg'),
    caption: 'Fluted eucalyptus reception desk with metallic gold crown-tooth emblem & warm wood floor.',
  },
  {
    id: 'skin-suite',
    title: 'Aesthetic & Laser Glow Suite',
    category: 'Skin & Laser',
    src: imgUrl('skin-suite.jpg'),
    caption: 'Dedicated skin, HydraFacial & Q-Switch laser suite with illuminated floral arches.',
  },
  {
    id: 'dental-suite',
    title: 'Precision Dental Operatory',
    category: 'Dental Suite',
    src: imgUrl('dental-suite.jpg'),
    caption: 'Modern dental chair with digital monitor, LED operatory light & calm sterile design.',
  },
  {
    id: 'dental-whitening',
    title: 'LED Teeth Whitening Bay',
    category: 'Dental Suite',
    src: imgUrl('dental-whitening.jpg'),
    caption: 'In-clinic LED teeth whitening accelerator setup for single-visit smile brightening.',
  },
  {
    id: 'skin-chair',
    title: 'Medi-Facial & PRP Station',
    category: 'Skin & Laser',
    src: imgUrl('skin-chair.jpg'),
    caption: 'Ergonomic motorized aesthetic bed for HydraFacials, chemical peels, and hair PRP.',
  },
  {
    id: 'reception-desk',
    title: 'Boutique Welcome Counter',
    category: 'Reception',
    src: imgUrl('reception-desk.jpg'),
    caption: 'Calm, welcoming patient check-in lounge designed to melt away clinic anxiety.',
  },
  {
    id: 'doctor-cabin',
    title: 'Consultation & Smile Design Studio',
    category: 'Cabin & Care',
    src: imgUrl('doctor-cabin.jpg'),
    caption: 'Private treatment-planning cabin where doctors walk you through clear, ethical options.',
  },
  {
    id: 'sterilization-prep',
    title: 'Sterilization & Prep Bay',
    category: 'Cabin & Care',
    src: imgUrl('sterilization-prep.jpg'),
    caption: 'Spotless hygiene prep station praised across 6+ five-star Google reviews.',
  },
  {
    id: 'skin-arches',
    title: 'Laser & Serum Cart Studio',
    category: 'Skin & Laser',
    src: imgUrl('skin-arches.jpg'),
    caption: 'Curated medical-grade skincare & microneedling setup inside the aesthetics suite.',
  },
  {
    id: 'dental-consult',
    title: 'Integrated Dental + Consult Zone',
    category: 'Dental Suite',
    src: imgUrl('dental-consult.jpg'),
    caption: 'Seamless flow from diagnosis to painless procedure in one modern suite.',
  },
  {
    id: 'exterior-garland',
    title: 'Kandivali West Clinic Front',
    category: 'Exterior',
    src: imgUrl('exterior-garland.jpg'),
    caption: 'Ground-floor access on Irani Wadi Road No. 2 with free street & on-site parking.',
  },
  {
    id: 'exterior-day',
    title: 'Storefront & Doctor Signage',
    category: 'Exterior',
    src: imgUrl('exterior-day.jpg'),
    caption: 'Easy-to-spot signage featuring Dr. Rushikesh & Dr. Rashmika Pundekar.',
  },
  {
    id: 'offer-whitening',
    title: 'Teeth Whitening Drop (₹3,000)',
    category: 'Offers',
    src: imgUrl('offer-whitening.jpg'),
    caption: 'Inaugural Teeth Whitening special: ₹3,000/- instead of ₹5,000/-.',
  },
  {
    id: 'promo-microneedling',
    title: 'Microneedling Benefits Guide',
    category: 'Offers',
    src: imgUrl('promo-microneedling.jpg'),
    caption: 'Doctor-led microneedling with serums for texture, acne scars & collagen boost.',
  },
];

export const TREATMENTS = {
  dental: {
    label: 'Dental & Smile',
    badge: 'Painless First',
    accent: '#DFBD69',
    items: [
      {
        name: 'Single-Visit Root Canal (RCT)',
        tag: 'Most Reviewed • 8× 5★',
        desc: 'Gentle, painless endodontic therapy with clear step-by-step explanation and zero rush.',
        duration: '45–60 min',
      },
      {
        name: 'LED Teeth Whitening Drop',
        tag: 'Offer: ₹3,000 (was ₹5,000)',
        desc: 'Clinical-grade LED whitening for visibly brighter teeth in one comfortable session.',
        duration: '45 min',
        highlight: true,
      },
      {
        name: 'Zirconia Crowns & Bridges',
        tag: 'Metal-Free Natural Look',
        desc: 'Custom shade-matched Zirconia crowns and full-mouth rehab built for strength and aesthetics.',
        duration: 'Custom Plan',
      },
      {
        name: 'Dental Implants & Oral Surgery',
        tag: 'Implantologist-Led',
        desc: 'Precision implants, painless surgical wisdom tooth extractions & sedation dentistry options.',
        duration: 'Specialist Care',
      },
      {
        name: 'Aligners, Braces & Veneers',
        tag: 'Smile Transformation',
        desc: 'Invisible aligners, ceramic braces, porcelain veneers & cosmetic bonding tailored to your face.',
        duration: 'Smile Design',
      },
      {
        name: 'Kids Dentistry & Preventive Care',
        tag: 'Family & Pediatric',
        desc: 'Ultrasonic scaling & polishing, sealants, fluoride & anxiety-free pediatric dental visits.',
        duration: '30 min',
      },
    ],
  },
  skin: {
    label: 'Skin & Glow',
    badge: 'Glass Skin Lab',
    accent: '#E83E8C',
    items: [
      {
        name: 'Signature HydraFacial & Medifacials',
        tag: 'Gen-Z Favorite',
        desc: 'Deep pore vortex cleanse, exfoliation, and medical serum infusion for instant camera-ready glow.',
        duration: '45 min',
        highlight: true,
      },
      {
        name: 'Carbon Laser & Q-Switch Toning',
        tag: 'Hollywood Peel',
        desc: 'Targets dullness, open pores, stubborn pigmentation, and uneven skin tone with zero downtime.',
        duration: '35 min',
      },
      {
        name: 'Chemical Peels & Acne Reset',
        tag: 'Dermatologist Formulated',
        desc: 'Targeted salicylic, glycolic & brightening peels to clear active acne and post-acne marks.',
        duration: '30 min',
      },
      {
        name: 'Microneedling + Skin Boosters',
        tag: 'Collagen Remodeling',
        desc: 'Serum-infused microneedling & mesotherapy to smooth acne scars, fine lines, and texture.',
        duration: '45 min',
      },
      {
        name: 'PRP Vampire Facial',
        tag: 'Natural Regeneration',
        desc: 'Uses your body’s own growth factors for deep luminosity and youthful skin bounce.',
        duration: '50 min',
      },
      {
        name: 'Botox, Fillers & Contouring',
        tag: 'Ethical Subtle Results',
        desc: 'Doctor-administered anti-aging neurotoxins, dermal fillers & non-surgical lifting.',
        duration: '30–45 min',
      },
    ],
  },
  hair: {
    label: 'Hair Regrowth',
    badge: 'Root Revival',
    accent: '#8FA89B',
    items: [
      {
        name: 'PRP Hair Restoration',
        tag: 'High Density Boost',
        desc: 'Platelet-rich plasma micro-injections to awaken dormant follicles and curb hair fall.',
        duration: '45 min',
        highlight: true,
      },
      {
        name: 'Hair Mesotherapy',
        tag: 'Nutrient Infusion',
        desc: 'Targeted cocktail of peptides, biotin, and growth vitamins delivered right to the scalp.',
        duration: '30 min',
      },
      {
        name: 'Hair Transplant & Loss Planning',
        tag: 'Doctor Consultation',
        desc: 'Root-cause scalp analysis with custom medical & procedural hair restoration plans.',
        duration: 'Consult + Plan',
      },
    ],
  },
  laser: {
    label: 'Laser Studio',
    badge: 'Smooth & Precision',
    accent: '#38BDF8',
    items: [
      {
        name: 'Full Body Laser Hair Removal',
        tag: 'Face • Underarms • Bikini • Full',
        desc: 'Safe, comfortable laser hair reduction tailored to Indian skin tones with lasting smoothness.',
        duration: 'Session Based',
        highlight: true,
      },
      {
        name: 'Laser Tattoo & Pigment Removal',
        tag: 'Q-Switch Precision',
        desc: 'Selective wavelength laser clearance for unwanted tattoos and deep dermal pigmentation.',
        duration: '20–40 min',
      },
    ],
  },
};

export const DOCTORS = [
  {
    name: 'Dr. Rashmika Pundekar',
    credentials: 'BDS (MUHS) • Implantologist • Cosmetologist',
    since: 'Practicing Since 2010',
    image: imgUrl('doctor-rashmika.png'),
    bio: 'Leads implantology, painless smile transformations, and clinical facial aesthetics—combining surgical precision with a calm, patient-first bedside manner.',
    specialties: ['Dental Implants', 'Cosmetology & Lasers', 'Smile Design', 'HydraFacial & PRP'],
  },
  {
    name: 'Dr. Rushikesh Pundekar',
    credentials: 'BDS (MUHS) • Dental & Aesthetic Surgeon',
    since: 'Practicing Since 2010',
    image: imgUrl('doctor-rushikesh.png'),
    bio: 'Known across Kandivali West for painless single-visit root canals, root-cause diagnostics, and clear, zero-jargon treatment plans.',
    specialties: ['Painless Root Canal', 'Zirconia Crowns', 'Oral Surgery', 'Full Mouth Rehab'],
  },
];

export const REVIEW_TOPICS = [
  { label: 'Painless Procedure', count: 10 },
  { label: 'Root Canal Treatment', count: 8 },
  { label: 'Clean Clinic', count: 6 },
  { label: 'Calm Doctor', count: 4 },
  { label: 'HydraFacial', count: 3 },
  { label: 'Clear Treatment Plan', count: 3 },
  { label: 'Zirconia Crown', count: 2 },
  { label: 'Natural-Looking Fillings', count: 2 },
];

export const REVIEWS = [
  {
    author: 'Dinesh Parmar',
    rating: 5,
    time: '3 months ago',
    tag: 'RCT + 4-Tooth Bridge',
    quote:
      'I had a very good experience at Aarunya Aesthetic Dental Skin Hair Clinic. I underwent an RCT followed by a 4-tooth bridge, and the entire treatment was completely painless and comfortable.',
  },
  {
    author: 'vidhya parmar',
    rating: 5,
    time: '5 months ago',
    tag: 'Root Canal & Cleaning',
    quote:
      'I recently came in for a root canal, teeth cleaning and filling and the entire experience was amazing. The doctor took the time to hear me patiently and explain the entire process. Surprisingly the treatment was completely pain-free.',
  },
  {
    author: 'Arth Gadhavi',
    rating: 5,
    time: '5 months ago',
    tag: 'Dental + Skin & Hair',
    quote:
      'I had an amazing experience here! The clinic offers exceptional dental care along with advanced skin, cosmetic, and hair treatments, making it a complete destination for self-care. The doctor is incredibly knowledgeable and patient.',
  },
  {
    author: 'Ramjibhai Mewada',
    rating: 5,
    time: 'Verified Google Review',
    tag: 'Root Canal Treatment',
    quote: 'Excellent experience with my root canal treatment.',
  },
  {
    author: 'dev mistry',
    rating: 5,
    time: 'Verified Google Review',
    tag: 'Root-Cause Care',
    quote: 'Thanks to doctor, who identified the root cause of problem and dealt with it.',
  },
  {
    author: 'Parth Gohil',
    rating: 5,
    time: 'Verified Google Review',
    tag: 'Friendly Team',
    quote: 'The doctors and staff were very friendly and professional.',
  },
];

export const CLINIC_HIGHLIGHTS = [
  'Painless & Sedation Dentistry',
  'Emergency Dental Care',
  'Pediatric Friendly',
  'LGBTQ+ Friendly Space',
  'Gender-Neutral Restroom',
  'Free Street & On-Site Parking',
  'Google Pay / UPI / Cards / NFC',
];
