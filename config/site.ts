/**
 * The canonical origin for the whole site, with no trailing slash.
 *
 * Hard-won: robots.txt and sitemap.xml previously hard-coded
 * "https://lerdotravelplaza.com", which does not resolve. Search engines were
 * being handed a dead host for months. Every absolute URL — metadata, sitemap,
 * robots, JSON-LD — must come from this constant so one wrong string cannot
 * desync them again.
 */
export const SITE_URL = "https://lerdotravelcenter.com";

export const siteConfig = {
  // Brand Information
  name: "Lerdo Travel Center Sinclair",
  alternativeName: "Lerdo Travel Center",
  truckBrand: "Lerdo Truck Center",
  tagline: "Clean fuel stop for professional drivers",

  // Contact Information
  phone: "(661) 594-8090",
  email: "lerdotc@gmail.com",

  // Location
  address: {
    street: "24574 West Lerdo Hwy",
    city: "Buttonwillow",
    state: "CA",
    zip: "93206",
    // Previously Westside Parkway, Bakersfield — ~43km east of the site, and
    // wired straight into the LocalBusiness JSON-LD. Taken from the Google
    // Maps listing; reverse-geocodes to 24574 Lerdo Highway.
    coordinates: {
      lat: 35.5003599,
      lng: -119.5390587,
    },
  },

  // Hours
  hours: "24/7", // EDIT: Update if different
  hoursDetailed: [
    { day: "Monday - Sunday", hours: "Open 24 Hours" },
  ],

  // Google Maps — turn-by-turn directions straight to the travel center
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=24574+W+Lerdo+Hwy%2C+Buttonwillow%2C+CA+93206",

  // Fuel grades offered. Prices are deliberately not listed here — they move too
  // often to keep accurate, and a stale number on the site costs more than it helps.
  // E85 is called out because drivers phone in asking for it constantly.
  fuelTypes: {
    car: [
      { name: "Regular Unleaded", grade: "87" },
      { name: "Premium Unleaded", grade: "91+" },
      { name: "E85 Flex Fuel", grade: "E85", highlight: true },
    ],
    truck: [
      { name: "Ultra Low Sulfur Diesel", grade: "ULSD" },
      { name: "Diesel Exhaust Fluid", grade: "DEF" },
    ],
  },

  // Social Media
  social: {
    facebook: "", // EDIT: Add your Facebook URL
    instagram: "", // EDIT: Add your Instagram URL
    twitter: "", // EDIT: Add your Twitter URL
  },

  // Amenities (Important ones only)
  amenities: [
    {
      name: "24/7 Access",
      available: true,
      icon: "clock",
    },
    {
      name: "High-Flow Diesel",
      available: true,
      icon: "fuel",
    },
    {
      name: "Truck Parking",
      available: true,
      icon: "truck",
    },
    {
      name: "E85 Flex Fuel",
      available: true,
      icon: "fuel",
    },
    {
      name: "Showers Coming Soon",
      available: false,
      icon: "shower",
    },
    {
      name: "Tandoori Nights Indian",
      available: true,
      icon: "utensils",
    },
    {
      name: "Chester's Chicken",
      available: true,
      icon: "utensils",
    },
    {
      name: "Hot Food Daily",
      available: true,
      icon: "utensils",
    },
    {
      name: "DEF at Pump",
      available: true,
      icon: "droplet",
    },
    {
      name: "EBT Accepted",
      available: true,
      icon: "credit-card",
    },
  ],

  // Truck Parking
  parking: {
    capacity: "20+ spaces",
    policy: "First come, first served. No reservation required.",
    features: [
      "Well-lit parking area",
      "24/7 security monitoring",
      "Easy in and out access",
      "Level parking spots",
    ],
  },

  // Restaurant hours — the travel center itself is 24/7, the kitchens are not
  restaurantHours: "11:00 AM – 9:00 PM Daily",
  chestersHours: "5:00 AM – 10:00 PM Daily",

  // Payment
  acceptsEBT: true,

  // Food & Store
  store: {
    name: "Tandoori Nights & Chester's Chicken",
    description: "Authentic Indian cuisine from Tandoori Nights plus famous Chester's Chicken — all under one roof.",
    features: [
      "Tandoori Nights — authentic Indian dishes",
      "Chester's Chicken — fresh fried chicken",
      "Hot meals, snacks & cold drinks",
      "Grab-and-go options 24/7",
    ],
  },

  // FAQs
  faqs: [
    {
      question: "What are your hours?",
      answer: "We're open 24 hours a day, 7 days a week, 365 days a year.",
    },
    {
      question: "Do you have truck parking?",
      answer: "Yes! We have 20+ truck parking spaces available on a first-come, first-served basis. No reservation needed.",
    },
    {
      question: "Do you have E85?",
      answer: "Yes — we carry E85 flex fuel at the pump, along with 87 octane regular unleaded and 91 octane premium.",
    },
    {
      question: "What fuel do you offer?",
      answer: "87 octane regular unleaded, 91 octane premium, E85 flex fuel, ultra low sulfur diesel, and DEF (Diesel Exhaust Fluid) at the pump. Call us for today's prices.",
    },
    {
      question: "Do you accept EBT?",
      answer: "Yes — we accept EBT / CalFresh on eligible items in the store, along with all major credit and debit cards and cash.",
    },
    {
      question: "Do you have showers?",
      answer: "Showers are coming soon to Lerdo Travel Center Sinclair. Check back for updates.",
    },
    {
      question: "What food do you have on-site?",
      answer: "We're proud to host Tandoori Nights for authentic Indian cuisine and Chester's Chicken for fresh fried chicken — both serving daily.",
    },
    {
      question: "What time does the restaurant close?",
      answer: "Tandoori Nights serves daily from 11:00 AM to 9:00 PM. The store, fuel, and parking stay open 24 hours.",
    },
  ],
};

export type SiteConfig = typeof siteConfig;
