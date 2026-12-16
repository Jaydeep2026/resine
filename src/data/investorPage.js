
const PDF = "/images/ir/";

const createReports = (prefix, folder, files) =>
  files.map((file, index) => ({
    id: `${prefix}-${index + 1}`,
    title: file.replace(/\.pdf$/i, "").replace(/[-_]/g, " "),
    file: `${PDF}${folder}/${file}`,
  }));

// ==========================================
// 1. ANNUAL REPORTS
// ==========================================

const annual = [
  {
    id: "ar-2025-2026",
    title: "Annual Report 2025-2026",
    year: "2025-2026",
    file: `${PDF}annual-report/RPL-ANNUAL-REPORT-2025-2026.pdf`,
  },
  {
    id: "ar-2024-2025",
    title: "Annual Report 2024-2025",
    year: "2024-2025",
    file: `${PDF}annual-report/ANNUAL-REPORT-2024-2025.pdf`,
  },
  {
    id: "ar-2023-2024",
    title: "Annual Report 2023-2024",
    year: "2023-2024",
    file: `${PDF}annual-report/resins-plastics-ltd-annual-report-2023-24.pdf`,
  },
  {
    id: "ar-2022-2023",
    title: "Annual Report 2022-2023",
    year: "2022-2023",
    file: `${PDF}annual-report/AnnualReport2023-Final-1.pdf`,
  },
  {
    id: "ar-2021-2022",
    title: "Annual Report 2021-2022",
    year: "2021-2022",
    file: `${PDF}annual-report/resins-plastics-ltd-annual-report-2021-22.pdf`,
  },
  {
    id: "ar-2020-2021",
    title: "Annual Report 2020-2021",
    year: "2020-2021",
    file: `${PDF}annual-report/resins-plastics-ltd-annual-report-2020-21.pdf`,
  },
  {
    id: "ar-2019-2020",
    title: "Annual Report 2019-2020",
    year: "2019-2020",
    file: `${PDF}annual-report/resins-plastics-ltd-annual-report-2019-20.pdf`,
  },
  {
    id: "ar-2018-2019",
    title: "Annual Report 2018-2019",
    year: "2018-2019",
    file: `${PDF}annual-report/resins-plastics-ltd-annual-report-2018-19.pdf`,
  },
  {
    id: "ar-2017-2018",
    title: "Annual Report 2017-2018",
    year: "2017-2018",
    file: `${PDF}annual-report/resins-plastics-ltd-annual-report-2017-18.pdf`,
  },
  {
    id: "ar-2016-2017",
    title: "Annual Report 2016-2017",
    year: "2016-2017",
    file: `${PDF}annual-report/resins-plastics-ltd-annual-report-2016-17.pdf`,
  },
  {
    id: "ar-2015-2016",
    title: "Annual Report 2015-2016",
    year: "2015-2016",
    file: `${PDF}annual-report/resins-plastics-ltd-annual-report-2015-16.pdf`,
  },
];

// ==========================================
// 2. AGM TRANSCRIPTS & BOARD MEETING
// ==========================================

const agm = [
  {
    id: "agm-1",
    title: "Transcript of 65th AGM 2025-26",
    file: `${PDF}agm-trans-bordmeeting/Transcript-of-65th-AGM-2025-26.pdf`,
  },
  {
    id: "agm-2",
    title: "Board Meeting & AGM Dates FY 2025-26",
    file: `${PDF}agm-trans-bordmeeting/Board-Meeting-AGM-Dates-FY-2025-26.pdf`,
  },
  {
    id: "agm-3",
    title: "Transcript of 64th AGM 2024-2025",
    file: `${PDF}agm-trans-bordmeeting/Transcript-of-64th-AGM-held-on-8th-August-2025.pdf`,
  },
  {
    id: "agm-4",
    title: "Board Meeting & AGM 2024-2025",
    file: `${PDF}agm-trans-bordmeeting/BOARD-MEETING-AGM-DATES-2024-25.pdf`,
  },
  {
    id: "agm-5",
    title: "Board Meeting & AGM Dates FY 2021-22",
    file: `${PDF}agm-trans-bordmeeting/Board-Meetings-AGM-Dates-FY-2021-22.pdf`,
  },
  {
    id: "agm-6",
    title: "Board Meeting & AGM Dates FY 2020-21",
    file: `${PDF}agm-trans-bordmeeting/Board-Meeting-AGM-dates-FY-2020-21.pdf`,
  },
  {
    id: "agm-7",
    title: "Transcript of 63rd AGM 2023-2024",
    file: `${PDF}agm-trans-bordmeeting/TRANSCRIPT-OF-63RD-AGM-HELD-ON-08.08.2024.pdf`,
  },
  {
    id: "agm-8",
    title: "Board Meeting & AGM Dates FY 2023-24",
    file: `${PDF}agm-trans-bordmeeting/Board-Meeting-AGM-dates-30-09-2023-2023-24.pdf`,
  },
  {
    id: "agm-9",
    title: "Board Meeting & AGM Dates FY 2022-23",
    file: `${PDF}agm-trans-bordmeeting/BoardMeetingAGMdates2022-23.pdf`,
  },
  {
    id: "agm-10",
    title: "Transcript of 61st AGM 2021-2022",
    file: `${PDF}agm-trans-bordmeeting/Transcriptof61stAGMheldon5thAugust2022.pdf`,
  },
  {
    id: "agm-11",
    title: "Transcript of 60th AGM 2020-2021",
    file: `${PDF}agm-trans-bordmeeting/Transcript-of-the-60th-AGM-held-on-7th-September-2021.pdf`,
  },
  {
    id: "agm-12",
    title: "Transcript of 60th AGM 2020-2021 Copy",
    file: `${PDF}agm-trans-bordmeeting/TranscriptOfThe60thAGM2021.pdf`,
  },
  {
    id: "agm-13",
    title: "Board Meeting & AGM Dates FY 2018-19",
    file: `${PDF}agm-trans-bordmeeting/Board-Meeting-AGM-dates-FY-2018-19.pdf`,
  },
  {
    id: "agm-14",
    title: "Board Meeting & AGM Dates May 2018",
    file: `${PDF}agm-trans-bordmeeting/Board-Meeting-AGM-dates-May-2018.pdf`,
  },
  {
    id: "agm-15",
    title: "Board Meeting & AGM Dates FY 2016-17",
    file: `${PDF}agm-trans-bordmeeting/Board-Meeting-AGM-dates-FY-2016-17.pdf`,
  },
];

// ==========================================
// 3. ANNUAL RETURN
// ==========================================

const annualReturn = createReports("return", "annual-return", [
  "Annual-Return-25-26.pdf",
  "FINAL-ANNUAL-RETURN-2024-25-1.pdf",
  "FINAL-ANNUAL-RETURN-2024-25-1 (1).pdf",
  "Annual-Return-23-24.pdf",
  "Final-Annual-Return-FY-2023-24.pdf",
  "Annual-Return-22-23.pdf",
  "Final-Annual-Return-2022-23.pdf",
  "AnnualReutrn2021-22.pdf",
  "FinalAnnualReturn2021-22.pdf",
  "FinalAnnualReturn2021-22 (1).pdf",
]);

// ==========================================
// 4. COMPOSITION OF BOARD & COMMITTEES
// ==========================================

const board = createReports(
  "board",
  "Composition of Board & Committees",
  [
    "BoardCommittees_02.05.2022.pdf",
    "COMPOSITION-OF-BOARD-AND-COMMITTEES-OF-BOARD-OF-DIRECTORS.pdf",
    "Composition-of-Board-and-Committees-of-Board-of-Directors-2025-26.pdf",
  ]
);

// ==========================================
// 5. INITIATIVES (GREEN INITIATIVE & CSR)
// ==========================================

const green = createReports(
  "green",
  "Initiatives (Green Initiative & CSR)",
  [
    "CSR-Project-approved-by-the-Board-of-Directors-2025-26.pdf",
    "CSRProjectapprovedbytheBoardofDirectorsforFY2022-23.pdf",
    "CSRProjectapprovedbytheBoardofDirectorsfortheFY2021-22.pdf",
    "CSR-PROJECT-APPROVED-BY-THE-BOARD-OF-DIRECTORS-FOR-THE-FY-2024-25.pdf",
    "CSR-projects-approved-by-the-Board-of-Directors-for-FY-26-27.pdf",
    "CSR-Projects-approved-by-the-Board-of-Directors-for-the-FY-2023-2024.pdf",
    "GreenInitiative.pdf",
  ]
);

// ==========================================
// 6. INVESTOR GRIEVANCES
// ==========================================

const grievances = createReports("grievances", "Investor Grievances", [
  "ContactInformation-investorGrievances.pdf",
]);

// ==========================================
// 7. NOTICE ANNOUNCEMENTS
// ==========================================

const notices = createReports("notice", "Notice Announcements", [
  "NoticetoShareholders.pdf",
  "Notice-to-Shareholders-to-transfer-the-Shares-to-IEPF-FY-18-19.pdf",
  "Notice-to-Shareholders-to-Transfer-the-Shares-to-IEPF-FY-2016-17.pdf",
  "NOTICE-TO-SHAREHOLDERS-TO-TRANSFER-THE-SHARES-TO-IEPF-FY-2017-18.pdf",
  "NoticetoShareholders-TransferofShares-FY-2015-16.pdf",
  "Notice-Transfershares2011-12.pdf",
  "Notice-Transfershares2012-13.pdf",
  "Notice-Transfershares2014-15.pdf",
]);

// ==========================================
// 8. POLICIES
// ==========================================

const policies = createReports("policy", "polices", [
  "CodeforIndependentDirectors (1).pdf",
  "CodeforIndependentDirectors.pdf",
  "CSRPolicy.pdf",
  "InsiderTradingPolicy.pdf",
  "ProhibitionOfSexualHarassmentPolicyandVigilMechanismPolicy.pdf",
  "TransactionPolicy.pdf",
]);

// ==========================================
// 9. UNCLAIMED DIVIDEND
// ==========================================

const unclaimedDividend = createReports(
  "unclaimed",
  "Unclaimed Dividend",
  [
    "Dividend-Unpaid-for-consecutive-7-years-base-year-2012-13.pdf",
    "List-of-Unpaid-dividend-for-consecutive-7-years-from-2014-15.pdf",
    "Unclaimed-dividend-as-on-31.03.2023-for-FY-2015-16.pdf",
    "Unclaimed-dividend-as-on-31.03.2023-for-FY-2016-17.pdf",
    "Unclaimed-dividend-as-on-31.03.2023-for-FY-2017-18.pdf",
    "Unclaimed-dividend-as-on-31.03.2023-for-FY-2018-19.pdf",
    "Unclaimed-dividend-as-on-31.03.2023-for-FY-2019-20.pdf",
    "Unclaimed-dividend-as-on-31.03.2023-for-FY-2020-21.pdf",
    "Unclaimed-dividend-as-on-31.03.2023-for-FY-2021-22.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2016-17-AS-ON-31.03.2024.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2017-18-AS-ON-31.03.2024.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2017-18-AS-ON-31.03.2025.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2018-19-AS-ON-31.03.2024.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2018-19-AS-ON-31.03.2025.pdf",
    "Unclaimed-dividend-for-FY-2018-19-as-on-31.03.2026.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2019-20-AS-ON-31.03.2024-1.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2019-20-AS-ON-31.03.2025.pdf",
    "Unclaimed-dividend-for-FY-2019-20-as-on-31.03.2026.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2020-21-AS-ON-31.03.2024.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2020-21-AS-ON-31.03.2025.pdf",
    "Unclaimed-dividend-for-FY-2020-21-as-on-31.03.2026.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2021-22-AS-ON-31.03.2024.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2021-22-AS-ON-31.03.2025.pdf",
    "Unclaimed-dividend-for-FY-2021-22-as-on-31.03.2026.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2022-23-AS-ON-31.03.2024.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2022-23-AS-ON-31.03.2025.pdf",
    "Unclaimed-dividend-for-FY-2022-23-as-on-31.03.2026.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2023-24-AS-ON-31.03.2025.pdf",
    "Unclaimed-dividend-for-FY-2023-24-as-on-31.03.2026.pdf",
    "Unclaimed-dividend-for-FY-2024-25-as-on-31.03.2026.pdf",
    "Unpaid-Dividend-as-on-1st-September-2023-for-FY-2022-23.pdf",
    "Unpaid-dividend-for-consecutive-7-years-from-2013-14.pdf",
    "Unpaid-Dividend-for-consecutive-7-years-from-2015-16.pdf",
    "UNPAID-DIVIDEND-FOR-CONSECUTIVE-7-YEARS-FROM-2016-17.pdf",
    "UNPAID-DIVIDEND-FOR-CONSECUTIVE-7-YEARS-FROM-2017-18.pdf",
    "UNPAID-DIVIDEND-FOR-FY-2024-25-AS-ON-10TH-SEPTEMBER-2025.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2018-19-AS-ON-31.03.2025.pdf",
    "UNCLAIMED-DIVIDEND-FOR-FY-2018-19-AS-ON-31.03.2024.pdf",
  ]
);

// ==========================================
// MAIN INVESTOR PAGE
// ==========================================

export const investorPage = {
  hero: {
    title: "Investor information hub",
    text: "Your gateway to RPL's performance, corporate strategy, and market outlook. Built on trust, progress, and lasting investor partnerships.",
    image: "/images/ir/hero.png",
  },

  reports: {
    title: "Reports & investor updates",
    text: "Access annual reports, notices, policies, and disclosures that reflect RPL's commitment to transparency and accountability.",

    pageSize: 6,
    step: 6,

    categories: [
      {
        id: "agm",
        label: "AGM Transcripts & Board Meeting",
        items: agm,
      },
      {
        id: "annual",
        label: "Annual Reports",
        yearFilter: true,
        items: annual,
      },
      {
        id: "return",
        label: "Annual Return",
        items: annualReturn,
      },
      {
        id: "board",
        label: "Composition of Board & Committees",
        items: board,
      },
      {
        id: "green",
        label: "Initiatives (Green Initiative & CSR)",
        items: green,
      },
      {
        id: "grievances",
        label: "Investor Grievances",
        items: grievances,
      },
      {
        id: "notice",
        label: "Notice Announcements",
        items: notices,
      },
      {
        id: "policies",
        label: "Policies",
        items: policies,
      },
      {
        id: "unclaimed",
        label: "Unclaimed Dividend",
        items: unclaimedDividend,
      },
    ],
  },

  connect: {
    title: "Seamless connect for investors",
    text: "We offer seamless support for shareholders and investors through our Registrar & Transfer Agent and digital portals, ensuring transparency, efficiency, and timely assistance.",

    rta: {
      title: "Registrar & Transfer Agent (RTA) details",
      rows: [
        {
          icon: "building",
          text: "MUFG Intime India Private Limited",
        },
        {
          icon: "phone",
          text: "1800 1020 878 (Toll-free)",
        },
        {
          icon: "pin",
          text: "C-101, 247 Park, L.B.S Marg, Vikhroli (West) Mumbai - 400 083",
        },
        {
          icon: "mail",
          text: "rnt.helpdesk@in.mpms.mufg.com",
        },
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
