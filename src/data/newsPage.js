const IMG = "/images/news/";

export const newsPage = {
  hero: {
    title: "Driving what's next",
    text: "A look at our innovations, research milestones, and events that keep us ahead in a changing world.",
  },
  categories: ["All Categories", "New products", "Exhibitions"],
  /* iso = sort ke liye asli date, date = card par dikhne wali */
  items: [
    { id: "n1", tag: "Exhibitions", title: "European coating show 2025", date: "10 Dec", iso: "2025-12-10", read: "1 min read", image: IMG + "1.webp", },
    { id: "n2", tag: "Exhibitions", title: "Paint India Exhibition 19 – 21 Feb' 26", date: "3 Dec", iso: "2025-12-03", read: "1 min read", image: IMG + "2.webp", },
    { id: "n3", tag: "New products", title: "Polyester Resin", date: "20 Nov", iso: "2025-11-20", read: "1 min read", image: IMG + "3.png", },
    { id: "n4", tag: "New products", title: "Cycloaliphatic Amine Hardener", date: "20 Nov", iso: "2025-11-20", read: "1 min read", image: IMG + "4.webp", },
    { id: "n5", tag: "New products", title: "Reactive Diluent", date: "18 Nov", iso: "2025-11-18", read: "1 min read", image: IMG + "5.png", },
  ],
};