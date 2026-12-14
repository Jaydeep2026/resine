export const aboutPage = {
  hero: {
    title: "Innovation that delivers impact",
    text: "Founded in 1971, Resins & Plastics Ltd. (RPL) is a leading manufacturer and exporter of synthetic resins. With facilities in Maharashtra and Gujarat and a strong distribution network, we deliver sustainable, quality-driven solutions worldwide.",
    image: "/images/about-us/hero.webp",
  },

  stats: [
    { value: "55", suffix: "+", label: "years of industry expertise" },
    { value: "125", suffix: "+", label: "unique formulations" },
    { value: "1000", suffix: "+", label: "satisfied customers" },
    { value: "150", suffix: "+", label: "active SKUs" },
    { value: "03", suffix: "", label: "manufacturing plants" },
  ],

  milestones: {
    title: "Milestones that define us",
    text: "Over 55+ years, RPL’s journey has been defined by pioneering milestones—each chapter reflects advancing technologies, scaling operations, and redefining standards to stay ahead of industry needs.",
    items: [
      { year: "1971", text: "Started first production at Taloja, Maharashtra", image: "/images/about-us/milestone/Subtract-8.webp" },
      { year: "1985", text: "2nd Manufacturing Facility at Ankleshwar, Gujarat", image: "/images/about-us/milestone/Subtract-13.webp" },
      { year: "1995", text: "3rd Manufacturing Facility at Ankleshwar, Gujarat", image: "/images/about-us/milestone/Subtract-9.webp" },
      { year: "2002", text: "Certified with ISO 9001", image: "/images/about-us/milestone/Subtract-10.webp" },
      { year: "2016", text: "Taloja Expansion (15000 MT in annual capacity)", image: "/images/about-us/milestone/Subtract-1.png" },
      { year: "2019", text: "Ankleshwar Unit-1 Expansion (3600 MT in annual capacity)", image: "/images/about-us/milestone/Ankleswar.webp" },
      { year: "2022", text: "Trusted with IMS certification", image: "/images/about-us/milestone/Frame-1707481695.webp" },
    ],
  },

  certifications: {
    title: "Recognised excellence",
    text: "Certifications that reflect our commitment to quality, pursuit of excellence, trust and industry standards.",
    items: [
      {
        id: "iso-9001",
        title: "ISO 9001:2015",
        date: "24 August 2015",
        badge: "public/images/about-us/Rectangle-34625421.svg",
        certificate: "/images/about-us/cert1.webp",
      },
      {
        id: "iso-14001",
        title: "ISO 14001:2015",
        date: "24 August 2015",
        badge: "/images/about-us/Frame-1707481568-1.webp",
        certificate: "/images/about-us/c2.webp",
      },
      {
        id: "iso-45001",
        title: "ISO 45001:2018",
        date: "24 August 2015",
        badge: "public/images/about-us/Frame-1707481570.svg",
        certificate: "/images/about-us/c3.webp",
      },
    ],
  },

  reach: {
    title: "Strategic reach, seamless supply",
    text: "RPL’s distribution network spans India and South Asia, with offices in key states and reach into Bangladesh, Nepal, and Sri Lanka. This ensures quick delivery, seamless service, and trusted access to advanced resin solutions across industries.",
    tabs: [
      {
        id: "international",
        label: "International",
        map: "/images/International.png",
        legend: [{ label: "Distributors", type: "distributor" }],
        pins: [
          { id: "south-america", label: "South America", type: "distributor", x: 17.7, y: 72.2 },
          { id: "western-europe", label: "Western Europe", type: "distributor", x: 39.9, y: 18.9 },
          { id: "west-africa", label: "West Africa", type: "distributor", x: 48.1, y: 58.6 },
          { id: "middle-east", label: "Middle East", type: "distributor", x: 57.6, y: 43.8 },
          { id: "india-west", label: "India (West)", type: "distributor", x: 63.0, y: 44.3 },
          { id: "india-east", label: "India (East)", type: "distributor", x: 70.3, y: 40.7 },
          
        ],
      },
      {
        id: "india",
        label: "India",
        map: "/images/india.png",
        legend: [
          { label: "Distributors", type: "distributor" },
          { label: "Sales Team", type: "sales" },
        ],
        pins: [
          { id: "distributor-1", label: "Distributor", type: "distributor", x: 15.8, y: 53.3 },
          { id: "distributor-2", label: "Distributor", type: "distributor", x: 41.7, y: 57.5 },
          { id: "distributor-3", label: "Distributor", type: "distributor", x: 39.8, y: 73.5 },
          { id: "distributor-4", label: "Distributor", type: "distributor", x: 35.6, y: 95.2 },
          { id: "sales-1", label: "Sales team", type: "sales", x: 33.7, y: 23.2 },
          { id: "sales-2", label: "Sales team", type: "sales", x: 34.1, y: 29.0 },
          { id: "sales-3", label: "Sales team", type: "sales", x: 69.9, y: 52.2 },
          { id: "sales-4", label: "Sales team", type: "sales", x: 16.6, y: 65.5 },
          { id: "sales-5", label: "Sales team", type: "sales", x: 22.5, y: 68.6 },
          { id: "sales-6", label: "Sales team", type: "sales", x: 33.7, y: 84.8 },
          { id: "sales-7", label: "Sales team", type: "sales", x: 42.7, y: 84.8 },
        ],
      },
    ],
  },
};