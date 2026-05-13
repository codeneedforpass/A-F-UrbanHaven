export type Haven = {
  id: number;
  title: string;
  airbnbTitle: string;
  location: string;
  image: string;
  description: string;
  longDescription: string;
  gallery: { src: string; label: string }[];
  specs: {
    bedrooms: number;
    bathrooms: number;
    beds: number;
    sleeps: number;
    area: string;
    parking: string;
  };
  features: string[];
};

export const NAV_LINKS: { name: string; href: string }[] = [
  { name: "The Stay", href: "#collection" },
  { name: "Amenities", href: "#amenities" },
  { name: "Hosts", href: "#about" },
  { name: "Reviews", href: "#reviews" },
  { name: "Location", href: "#location" },
  { name: "Contact", href: "#contact" },
];

export const CONTACT = {
  brand: "A&F Urban Haven",
  region: "Pasig, Philippines",
  hosts: ["Fatima", "Albert"],
  superhost: true,
  monthsHosting: 11,
  guestAssistants: ["Fred", "Alita"],
  phonePrimary: { name: "Albert", number: "+63 915 595 2969", viber: true },
  phoneSecondary: {
    name: "Fatima (parking)",
    number: "+63 936 273 3759",
    viber: true,
  },
  email: "afurbanhaven@gmail.com",
  airbnbUrl:
    "https://www.airbnb.com/rooms/1437946089986787084",
  airbnbShortUrl: "https://airbnb.com/h/aandfurbanhaven",
  facebookUrl: "https://www.facebook.com/aandfurbanhaven",
  address: "Ortigas Ext., Brgy. Rosario, Pasig City, Philippines",
} as const;

export const RATING = {
  overall: 5.0,
  count: 35,
  superhost: true,
  categories: [
    { label: "Cleanliness", value: 5.0 },
    { label: "Accuracy", value: 5.0 },
    { label: "Check-in", value: 5.0 },
    { label: "Communication", value: 5.0 },
    { label: "Location", value: 4.9 },
    { label: "Value", value: 5.0 },
  ],
} as const;

export type Review = {
  name: string;
  when: string;
  tenure: string;
  text: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Mondy",
    when: "March 2026",
    tenure: "4 years on Airbnb",
    text: "We had a wonderful stay! The place was very clean, comfortable, and exactly as described. The location is very convenient and close to everything we needed.",
  },
  {
    name: "Sarah Jane",
    when: "January 2026",
    tenure: "2 years on Airbnb",
    text: "We had a great stay and our family was very comfortable throughout our visit. The place was clean, cozy, and well-prepared for guests. The hosts were friendly, responsive, and made everything easy.",
  },
  {
    name: "Sharmaine",
    when: "February 2026",
    tenure: "3 years on Airbnb",
    text: "Great room! Our family enjoyed the place a lot. The space was maximized because of the design \u2014 maaliwalas. You can play PS4, do karaoke, play card games, cook with good quality cookware.",
  },
  {
    name: "Claudetle May",
    when: "3 weeks ago",
    tenure: "2 years on Airbnb",
    text: "We had such a wonderful stay at this Airbnb! From the moment we arrived, my family felt so comfortable and at home. The place was clean, cozy, and had everything we needed.",
  },
  {
    name: "Ni\u00F1o Boy Genesis",
    when: "1 week ago",
    tenure: "4 years on Airbnb",
    text: "It\u2019s not the best and most beautiful ABNB that I have booked, but the fact that Fatima and her team addressed all of our concerns as swiftly as possible made our whole stay more pleasant.",
  },
  {
    name: "Marcus",
    when: "February 2026",
    tenure: "8 years on Airbnb",
    text: "Great place to stay. Clean. Cozy.",
  },
];

export const HAVENS: Haven[] = [
  {
    id: 1,
    title: "Haven No. 01",
    airbnbTitle: "Condo in Ortigas Near Bridgetowne & Access to BGC",
    location: "Urban Deca Homes Ortigas, Pasig",
    image: "/listing.png",
    description:
      "A budget-friendly 2-bedroom condo at Urban Deca Homes Ortigas \u2014 30.60 sqm, sleeps six, walking distance to Mission Hospital and a short ride from Bridgetowne, Eastwood, and BGC.",
    longDescription:
      "A&F Urban Haven is a budget-friendly 2BR condo in Ortigas (30.60 sqm), built for the way families, barkadas, remote workers, and student nurses actually stay. The community is secure, set within parks and 24/7 security, and walking distance to Mission Hospital \u2014 with quick access to Bridgetowne, Eastwood, BGC, and the major malls and supermarkets in the city.\n\nNo pool here \u2014 but guests come back for the cozy space, fast WiFi, easy access to everything you need day-to-day, and entertainment that makes it ideal for work-from-home stretches or chill staycations.\n\nThe unit sleeps six across three beds: a double bed in BR1 with a full closet, a bunk bed in BR2 (double + single Uratex) with a semi closet, and a three-seater sofa bed in the living area. Both bedrooms are air-conditioned and have dedicated work desks. The kitchen is fully equipped with an induction cooker, refrigerator, microwave, rice cooker, water heater, complete kitchenware, and basic condiments. Round it out with a 50\u201D Smart TV (Netflix & Disney+), 300 Mbps WiFi, PS4 & arcade, karaoke, board games, and a clean bathroom with hot shower & bidet.",
    gallery: [
      {
        src: "/exterior.png",
        label: "Exterior",
      },
      {
        src: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQzNzk0NjA4OTk4Njc4NzA4NA==/original/80fcd498-c032-4b09-bec6-e1f694d4f272.png?im_w=1440",
        label: "Living Area",
      },
      {
        src: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQzNzk0NjA4OTk4Njc4NzA4NA==/original/393d87d8-c02d-4f89-a656-96682f6ab56c.png?im_w=1440",
        label: "Dining Area",
      },
      {
        src: "/kitchen.png",
        label: "Kitchen",
      },
      {
        src: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQzNzk0NjA4OTk4Njc4NzA4NA==/original/321d986b-5e57-499c-9be5-9f8651bf5166.png?im_w=1440",
        label: "Bedroom 1",
      },
      {
        src: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQzNzk0NjA4OTk4Njc4NzA4NA==/original/01fbe517-24ac-45a0-9049-3e43689eed41.png?im_w=1440",
        label: "Bedroom 2",
      },
      {
        src: "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQzNzk0NjA4OTk4Njc4NzA4NA==/original/543b1e30-c2a6-4e8f-aa93-6bba585649ef.png?im_w=1440",
        label: "Bathroom",
      },
    ],
    specs: {
      bedrooms: 2,
      bathrooms: 1,
      beds: 3,
      sleeps: 6,
      area: "30.60 sqm",
      parking: "On request",
    },
    features: [
      "300 Mbps fiber WiFi",
      "50\u201D Smart TV \u00B7 Netflix & Disney+",
      "PS4 console & arcade",
      "Karaoke setup",
      "Bingo, board games & books",
      "Induction cooker & rice cooker",
      "Refrigerator, microwave, water heater",
      "Complete kitchenware & basic condiments",
      "4-seater dining + 2-stool wine bar",
      "3-seater sofa bed in living area",
      "Window AC in both bedrooms",
      "Dedicated work desks in both rooms",
      "Hot shower & bidet",
      "Hair dryer & basics included",
      "24/7 building security",
      "Park view from the unit",
    ],
  },
];

export const SERVICES = [
  {
    title: "Personal Concierge",
    desc: "Available 24/7 for every urban need.",
  },
  {
    title: "Smart Integration",
    desc: "State-of-the-art home automation.",
  },
  {
    title: "Private Security",
    desc: "Advanced systems for peace of mind.",
  },
  {
    title: "Wellness Spaces",
    desc: "In-home spas and meditation sanctuaries.",
  },
] as const;

export const LOCATION = {
  name: "Ortigas Extension",
  city: "Pasig, Philippines",
  address: "Brgy. Rosario, Ortigas Extension, Pasig City",
  coordinates: "14.5925\u00B0 N, 121.1016\u00B0 E",
  lat: 14.5924903,
  lng: 121.101586,
  intro:
    "An address along the C5 corridor in Pasig \u2014 a secure community of parks and 24/7 security, walking distance to Mission Hospital and a short ride from Bridgetowne, Eastwood, and BGC.",
  highlights: [
    { label: "Mission Hospital", detail: "Walking distance" },
    { label: "Tiendesitas", detail: "5 min drive" },
    { label: "Bridgetowne", detail: "5 min drive" },
    { label: "Eastwood City", detail: "10 min drive" },
    { label: "SM Megamall \u00B7 Ortigas Center", detail: "12 min drive" },
    { label: "Bonifacio Global City", detail: "15 min drive" },
  ],
} as const;

export type NeighborhoodView = {
  label: string;
  caption: string;
  image: string;
};

export const NEIGHBORHOOD: {
  name: string;
  city: string;
  intro: string;
  views: NeighborhoodView[];
} = {
  name: "Ortigas Extension",
  city: "Pasig City",
  intro:
    "A closer look at the courtyard, the towers, and the everyday details that surround our home at Urban Deca Homes Ortigas.",
  views: [
    {
      label: "The Court",
      caption:
        "Basketball games between the towers, every afternoon.",
      image: "/community/court.png",
    },
    {
      label: "The Open-Air Gym",
      caption:
        "Outdoor fitness gear in colorful rubber flooring, free for every resident.",
      image: "/community/gym.png",
    },
    {
      label: "Golden Hour",
      caption:
        "A quiet moment at the fitness corner as the sky turns gold.",
      image: "/community/sunset.png",
    },
    {
      label: "The Active Deck",
      caption:
        "Pull-up rigs, monkey bars, and circuit equipment under open sky.",
      image: "/community/active.png",
    },
  ],
};
