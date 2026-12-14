/* Saare image / svg paths yahin ek jagah hain - apni files rakh kar path badal dein */
const ASSET = {
  download: "/images/icons/download.svg",
  ecovadis: "/images/initiative/s2.webp",
  unGlobalCompact: "/images/initiative/s1.png",
  esgImage: "/images/initiative/esg.png",
  csrImage: "/images/initiative/csr.webp",
};

export const initiativesPage = {
  hero: {
    title: "Our commitment to ESG & CSR",
    text: "Initiatives focus on sustainable growth, with responsibility to environment, communities, and governance, aligned with UN SDGs and integrated ESG, CSR, and sustainability practices.",
  },

  slides: [
    {
      id: "esg-quote",
      type: "quote",
      quote:
        "For Resins & Plastics, ESG and CSR represent a continuous journey — where every milestone strengthens our commitment to responsible growth.",
      name: "Rupen Choksi",
      role: "Managing Director",
      badge: { src: ASSET.ecovadis, alt: "EcoVadis Silver | Top 15% - Sustainability Rating APR 2026" },
      link: { label: "RPL GRI Report", href: "/images/initiative/s2-pd.pdf", icon: ASSET.download, download: true },
    },
    {
      id: "un-global-compact",
      type: "partner",
      eyebrow: "We are proudly part of the",
      title: "UN Global Compact Network, India",
      text: "Through this partnership, we align our goals with the UN's Sustainable Development Goals (SDGs), reinforcing our vision for a more inclusive and resilient future.",
      badge: { src: ASSET.unGlobalCompact, alt: "UN Global Compact – Network India" },
      link: { label: "Read More", href: "https://www.linkedin.com/", icon: ASSET.linkedin, external: true },
    },
  ],

  impact: {
    title: "Building impactful futures",
    text: "Each initiative reflects RPL's commitment to sustainability, ESG, and social responsibility. From green financing to community development, these efforts embody long-term value creation for people, society, and the environment.",
    tabs: [
      {
        id: "esg",
        label: "ESG",
        image: ASSET.esgImage,
        stats: [
          { value: "40%", label: "decrease in Water Consumption" },
          { value: "10.8%", label: "cleaner fuel, +1,000 tonnes output" },
          { value: "LCA", label: "We have Life Cycle Assessment for all of our products" },
          { value: "ZLD Plant", label: "We are a zero liquid discharge plant at Taloja" },
        ],
      },
      {
        id: "csr",
        label: "CSR",
        image: ASSET.csrImage,
        stats: [
          { value: "500+", label: "students benefited" },
          { value: "₹133.6L", label: "Amount spent on CSR in the last five years" },
          { value: "03+", label: "Schools renovated in Maharashtra" },
          { value: "100%", label: "Electrical repairs & sanitation facilities upgraded" },
        ],
      },
    ],
  },

 pillars: {
  title: "Our guiding pillars",
  text: "At RPL, our values drive innovation, responsibility, and long-term impact—shaping how we do business, engage with communities, and create value for stakeholders.",
  decor: "/images/shape/shape-4.png",
  items: [
    {
      title: "Sustainability & Environmental Stewardship",
      text: "We minimize our carbon and water footprint through recycling, green energy, and responsible resource use.",
      icon: "/images/icons/recycling.svg",
    },
    {
      title: "Innovation & Operational Excellence",
      text: "We embrace advanced technologies and continuous improvement to drive efficiency and industry leadership.",
      icon: "/images/icons/world-creativity-and-innovation-day.svg",
    },
    {
      title: "Governance & Ethical Practices",
      text: "We uphold transparency, integrity, and compliance through a robust governance framework.",
      icon: "/images/icons/handshake.svg",
    },
    {
      title: "People & Community Well-being",
      text: "We ensure safety for our people and support communities through health and education.",
      icon: "/images/icons/best-customer-experience.svg",
    },
    {
      title: "Customer-Centric Growth",
      text: "We deliver trusted, sustainable products while building lasting relationships with our customers.",
      icon: "/images/icons/review.svg",
    },
  ],
},
};

