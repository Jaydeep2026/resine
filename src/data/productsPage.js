const TDS = "/pdfs/products/";

export const productsPage = {
  hero: {
    title: "Discover the right solutions",
    text: "We offer one of the widest ranges of synthetic resins, serving adhesives, coatings, inks, and more. Alongside our portfolio, we develop custom formulations tailored to unique industry needs.",
    image: "/images/investor/hero.png",
  },
  brochure: {
    label: "Product Brochure",
    href: "/documents/product-brochure.pdf",
  },
catalog: {
    chemistry: [
      { id: "alkyd", label: "Alkyd Resins", items: ["Long Oil Alkyds", "Medium Oil Alkyds", "Short Oil Alkyds", "Rosinated Alkyds", "Specialized Alkyds"] },
      { id: "acrylic", label: "Acrylic Resins", items: ["Thermoplastic", "Thermosetting", "Two Pack Polyurethane based Systems"] },
      { id: "polyamide", label: "Polyamide Resins", items: ["Reactive Polyamide", "Non Reactive Polyamide"] },
      { id: "epoxies", label: "Epoxies", items: ["Epoxy Resins", "Epoxy Ester Resins", "Reactive Diluents", "Epoxy Accelerator", "Cycloaliphatic Hardeners"] },
      { id: "maleic", label: "Maleic Resins", items: ["Oil Soluble Maleic Resins", "Spirit Soluble Maleic Resins"] },
      /* TODO: Phenolic ke asli items daalein */
      { id: "phenolic", label: "Phenolic Resins", open: false, items: ["Pure Phenolic Resins", "Modified Phenolic Resins"] },
      /* TODO: in 5 items ki sahi group heading likhein */
      { id: "other", label: "Other Resins", items: ["Saturated Polyester Resin", "Urea Formaldehyde Resins", "Melamine Formaldehyde Resin", "Polyisocyanates Resins", "Ketonic Resin"] },
    ],
    brands: ["Replakyd", "Replakryl", "Replamide", "Replaster", "Replacol", "Reploxy", "Replamin", "Repleic", "Replonic", "Replacure"],

    /* EXAMPLE products: inko hata kar apne asli 149 products daalein */
    products: [
      {
        id: "r-5101", code: "R-5101", brand: "Replacure", chemistry: "Cycloaliphatic Hardeners",
        applications: "Self leveling top-coats, high gloss coating, Flooring and floor coating, Grouting",
        specs: [
          { label: "Appearance", value: "Clear light yellow liquid" },
          { label: "Colour", value: "1 Max" },
          { label: "Viscosity at 25oC (cPs)", value: "270-380" },
        ],
        tds: TDS + "R-5101.pdf",
      },
      {
        id: "r-5104", code: "R-5104", brand: "Replacure", chemistry: "Epoxy Accelerator",
        applications: "Accelerator for epoxy curing agents for the application in paints and coating, construction chemical and adhesives",
        specs: [
          { label: "Type", value: "Tertiary aromatic amine" },
          { label: "Colour", value: "4 max" },
          { label: "Viscosity at 25oC", value: "2 to 5 ps" },
        ],
        tds: TDS + "R-5104.pdf",
      },
      {
        id: "r-2210", code: "R-2210", brand: "Reploxy", chemistry: "Epoxy Resins",
        applications: "Primers, protective coatings, flooring, adhesives",
        specs: [
          { label: "Appearance", value: "Clear viscous liquid" },
          { label: "Epoxy equivalent (g/eq)", value: "182-192" },
          { label: "Viscosity at 25oC (cPs)", value: "11000-14000" },
        ],
        tds: TDS + "R-2210.pdf",
      },
      {
        id: "r-1105", code: "R-1105", brand: "Replakyd", chemistry: "Long Oil Alkyds",
        applications: "Decorative enamels, wood coatings, primers",
        specs: [
          { label: "Appearance", value: "Clear amber liquid" },
          { label: "Solid content (%)", value: "60 +/- 2" },
          { label: "Acid value (mg KOH/g)", value: "10 max" },
        ],
        tds: TDS + "R-1105.pdf",
      },
      {
        id: "r-1308", code: "R-1308", brand: "Replakyd", chemistry: "Medium Oil Alkyds",
        applications: "Industrial coatings, machinery enamels",
        specs: [
          { label: "Appearance", value: "Clear liquid" },
          { label: "Solid content (%)", value: "55 +/- 2" },
          { label: "Viscosity (Poise)", value: "4-8" },
        ],
        tds: TDS + "R-1308.pdf",
      },
      {
        id: "r-3402", code: "R-3402", brand: "Replakryl", chemistry: "Thermoplastic",
        applications: "Road marking, metal primers, concrete coatings",
        specs: [
          { label: "Appearance", value: "Clear liquid" },
          { label: "Solid content (%)", value: "50 +/- 1" },
          { label: "Colour (Gardner)", value: "1 max" },
        ],
        tds: TDS + "R-3402.pdf",
      },
      {
        id: "r-4120", code: "R-4120", brand: "Replamide", chemistry: "Reactive Polyamide",
        applications: "Epoxy hardener for marine and anti-corrosive coatings",
        specs: [
          { label: "Appearance", value: "Amber viscous liquid" },
          { label: "Amine value (mg KOH/g)", value: "230-260" },
          { label: "Viscosity at 25oC (cPs)", value: "6000-10000" },
        ],
        tds: TDS + "R-4120.pdf",
      },
      {
        id: "r-6015", code: "R-6015", brand: "Repleic", chemistry: "Oil Soluble Maleic Resins",
        applications: "Printing inks, overprint varnishes",
        specs: [
          { label: "Appearance", value: "Light yellow flakes" },
          { label: "Softening point (oC)", value: "130-140" },
          { label: "Acid value (mg KOH/g)", value: "25 max" },
        ],
        tds: "",
      },
    ],
  },
};