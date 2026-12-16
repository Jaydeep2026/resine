/*
  ============ DATA KAISE ADD KAREN (How to add) ============

  1) NAYI REPORT (kisi bhi category me):
       items me ek line jodo:
       { id: "unique-id", title: "Jo naam card par dikhna chahiye", file: PDF + "file-name.pdf" }
     - id har report ka alag hona chahiye (category ke andar)
     - PDF file public/pdfs/ folder me rakho, yahan sirf uska naam likho
     - Naya report sabse upar dikhana ho to line list ke shuru me daalo

  2) ANNUAL REPORT me Financial Year filter:
       `annual` list me ek aur ["2026-2027"] jodo, bas.
       (title, year aur file apne aap ban jate hain; file ka naam: annual-report-2026-2027.pdf)

  3) NAYI CATEGORY (left sidebar me):
       categories me ek line jodo:
       { id: "policies", label: "Policies", items: [ ...reports... ] }
     Agar us category me bhi Financial Year filter chahiye to `yearFilter: true`
     likho aur har report me `year: "2025-2026"` do.

  4) LOAD MORE: pageSize = pehli baar kitne, step = har click par kitne aur.

  5) LAST SECTION (RTA): rows me line jodo { icon: "phone" | "mail" | "pin" | "building", text: "..." }
     actions me naya button jodna ho to { title, text, label, href } ka ek block jodo.
  ===========================================================
*/

const PDF = "/pdfs/";

/* har report: { id, title, year (sirf Annual Reports me filter ke liye), file } */
const annual = [
  ["2025-2026"], ["2024-2025"], ["2015-2016"], ["2023-2024"], ["2017-2018"], ["2016-2017"],
  ["2018-2019"], ["2019-2020"], ["2020-2021"], ["2021-2022"], ["2022-2023"],
].map(([fy]) => ({
  id: `ar-${fy}`,
  title: `Annual Report ${fy}`,
  year: fy,
  file: `${PDF}annual-report-${fy}.pdf`,
}));

const agm = [
  "Transcript of 65th AGM 25-26",
  "Board Meeting & AGM Dates FY 2025-26",
  "Transcript of 64th AGM 2024-2025",
  "Board Meeting & AGM 2024-2025",
  "Board Meeting & AGM Dates FY 2021-22",
  "Board Meeting & AGM Dates FY 2020-21",
  /* TODO: niche ke 9 titles placeholder hain, asli titles se badlo */
  "Transcript of 63rd AGM 2023-2024",
  "Board Meeting & AGM Dates FY 2023-24",
  "Transcript of 62nd AGM 2022-2023",
  "Board Meeting & AGM Dates FY 2022-23",
  "Board Meeting & AGM Dates FY 2019-20",
  "Board Meeting & AGM Dates FY 2018-19",
  "Board Meeting & AGM Dates FY 2017-18",
  "Board Meeting & AGM Dates FY 2016-17",
  "Board Meeting & AGM Dates FY 2015-16",
].map((title, i) => ({ id: `agm-${i + 1}`, title, file: `${PDF}agm-${i + 1}.pdf` }));

export const investorPage = {
  hero: {
    title: "Investor information hub",
    text: "Your gateway to RPL's performance, corporate strategy, and market outlook. Built on trust, progress, and lasting investor partnerships.",
    image: "/images/ir/hero.png",
  },

  reports: {
    title: "Reports & investor updates",
    text: "Access annual reports, notices, policies, and disclosures that reflect RPL's commitment to transparency and accountability.",
    pageSize: 6, // pehli baar kitne dikhen
    step: 6, // "Load more" par kitne aur aayen (5 chahiye to 5 kar do)
    categories: [
      /* category = { id, label, items } ; yearFilter: true = Financial Year dropdown dikhega */
      { id: "agm", label: "AGM Transcripts & Board Meeting", items: agm },
      { id: "annual", label: "Annual Reports", yearFilter: true, items: annual },
      /* neeche ki categories me example reports rakhi hain, unhe apni asli reports se badlo */
      {
        id: "return",
        label: "Annual Return",
        items: [
          /* EXAMPLE: isse apni asli report se badlo, aur aise hi aur lines jodte jao */
          { id: "return-1", title: "Annual Return FY 2024-25 (EXAMPLE)", file: PDF + "annual-return-1.pdf" },
          { id: "return-2", title: "Annual Return FY 2024-25 (EXAMPLE 2)", file: PDF + "annual-return-2.pdf" },
        ],
      },
      {
        id: "board",
        label: "Composition of Board & Committees",
        items: [
          /* EXAMPLE: isse apni asli report se badlo, aur aise hi aur lines jodte jao */
          { id: "board-1", title: "Composition of Board & Committees (EXAMPLE)", file: PDF + "board-composition-1.pdf" },
          { id: "board-2", title: "Composition of Board & Committees (EXAMPLE 2)", file: PDF + "board-composition-2.pdf" },
        ],
      },
      {
        id: "green",
        label: "Initiatives (Green Initiative & CSR)",
        items: [
          /* EXAMPLE: isse apni asli report se badlo, aur aise hi aur lines jodte jao */
          { id: "green-1", title: "Green Initiative Notice (EXAMPLE)", file: PDF + "green-initiative-1.pdf" },
          { id: "green-2", title: "Green Initiative Notice (EXAMPLE 2)", file: PDF + "green-initiative-2.pdf" },
        ],
      },
      {
        id: "grievances",
        label: "Investor Grievances",
        items: [
          /* EXAMPLE: isse apni asli report se badlo, aur aise hi aur lines jodte jao */
          { id: "grievances-1", title: "Investor Grievance Report Q1 FY 2025-26 (EXAMPLE)", file: PDF + "investor-grievances-1.pdf" },
          { id: "grievances-2", title: "Investor Grievance Report Q1 FY 2025-26 (EXAMPLE 2)", file: PDF + "investor-grievances-2.pdf" },
        ],
      },
      {
        id: "notice",
        label: "Notice Announcements",
        items: [
          /* EXAMPLE: isse apni asli report se badlo, aur aise hi aur lines jodte jao */
          { id: "notice-1", title: "Notice of Board Meeting (EXAMPLE)", file: PDF + "notice-1.pdf" },
          { id: "notice-2", title: "Notice of Board Meeting (EXAMPLE 2)", file: PDF + "notice-2.pdf" },
        ],
      },
    ],
  },

  connect: {
    title: "Seamless connect for investors",
    text: "We offer seamless support for shareholders and investors through our Registrar & Transfer Agent and digital portals, ensuring transparency, efficiency, and timely assistance.",
    rta: {
      title: "Registrar & Transfer Agent (RTA) details",
      rows: [
        { icon: "building", text: "MUFG Intime India Private Limited" },
        { icon: "phone", text: "1800 1020 878  (Toll-free)" },
        { icon: "pin", text: "C-101, 247 Park, L.B.S Marg, Vikhroli (West) Mumbai - 400 083" },
        { icon: "mail", text: "rnt.helpdesk@in.mpms.mufg.com" },
      ],
    },
    actions: [
      {
        title: "Investor Self-Service with SWAYAM",
        text: "Manage your investments and stay updated in one place.",
        label: "Go to SWAYAM Portal",
        href: "https://swayam.in.mpms.mufg.com/",
      },
      {
        title: "Seamless Support for Investors",
        text: "Submit and track your service requests with ease and transparency.",
        label: "Raise Service Request",
        href: "https://web.in.mpms.mufg.com/helpdesk/Service_Request.html",
      },
    ],
  },
};