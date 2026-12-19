/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";

// Summary And Greeting Section


const greeting = {
  username: "CHAILD",
  title: "Hi, Welcome to CHAILD",
  subTitle: emoji(
    "A UKRI research project defining and designing children's agency in the age of AI"
  ),
  resumeLink: true,
  displayGreeting: true // Set false to hide this section, defaults to true
};


// Skills Section

const skillsSection = {
  title: "What we do",
  subTitle: "Our missions",
  skills: [
    "Defining children’s critical agency in the digital context",
    "Establishing approaches to assess the impact on agency",
    "Developing design principles for agency",
    "Creating new guidelines for parental and educational support",
    "Formulating policy recommendations to prioritise children’s agency"
  ],
  display: true // Set false to hide this section, defaults to true
};


// People Section

const peopleSection = {
  title: "Who we are",
  subTitle: "A multidisciplinary team of researchers",
  // Each group renders as a sub-heading with a list of members.
  // The first group appears in the left column, the rest in the right.
  peopleGroups: [
    {
      title: "Co-investigators:",
      members: [
        "Professor Sir Nigel Shadbolt, University of Oxford",
        "Dr Jun Zhao, University of Oxford",
        "Professor Manolis Mavrikis, University College London",
        "Dr Carina Prunkl, University of Oxford",
        "Professor Kaśka Porayska-Pomsta, University College London",
        "Professor Wayne Holmes, University College London",
        "Baroness Beeban Kidron, 5Rights Foundation"
      ]
    },
    {
      title: "Postdoctoral researchers:",
      members: [
        "Dr Leslye Dias Duran, University of Oxford",
        "Dr Vidminas Vizgirda, University College London and University of Oxford",
        "Dr Isobel Voysey, University of Oxford",
        "Dr Zaki Pauzi, University College London",
        "Dr Kyrill Potapov, University College London",
        "Yildiz Uzun, University College London"
      ]
    },
    {
      title: "Associated researchers:",
      members: [
        "Dr Sarah Turner, University College London"
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

const blogSection = {
  title: "News",
  subtitle: "Read our latest updates",
  display: true, // Set false to hide this section, defaults to true
  // Blog slugs: metadata is loaded from markdown frontmatter in /public/content/blog/<slug>.md
  blogSlugs: [
    "ppel-global-south-2026",
    "aife-2026-singapore",
    "salzburg-workshop-2026",
    "learn-with-ai-study-2026",
    "youth-voices-showcase-recap-2026",
    "ucl-evaluation-team-2026",
    "youth-voices-showcase-2026",
    "cas-ai-webinar-2026",
    "hhai-friction-2026",
    "round-table-2026",
    "saints-cdt-2026",
    "chaild-at-idc-2026",
    "dis-2026",
    "vilnius-seminar-2026",
    "aha-benchmarks-report",
    "beyond-the-classroom-2026",
    "chaild-at-chi-2026",
    "sicsa-pre-chi-2026",
    "youth-advisory-group-2",
    "youth-prism-march-2026",
    "ijcci-special-issue-2026",
    "youth-prism-first",
    "agency-lit-review",
    "youth-advisory-group-kickoff",
    "royal-society-2026",
    "chi-workshop-2026",
    "cella-study-2026",
    "youth-prism-science-oxford",
    "study-genai",
    "digital-youth-work-2026",
    "funding-youth-advisory",
    "white-paper-2",
    "mpls-ai-ethics-conf",
    "zaki-joins-2026",
    "leslye-joins-2025",
    "edinburgh-cs-ed-2025",
    "ictmt17-workshop-2025",
    "aha-benchmarks-workshop",
    "vid-joins-ucl-2025",
    "internet-matters-2025",
    "kcl-teachers-conference",
    "festival-of-computing",
    "new-researchers-2025",
    "white-paper",
    "chaild-launch"
  ]
};


// Footer Section (partner logos live in Footer.js, next to their imports)
const footerSection = {
  // Must name the partners in the same order as the logo strip above it --
  // see the note in Footer.js.
  partnership:
    "A collaboration between the University of Oxford's Department of Computer Science and Institute for Ethics in AI, and the UCL Knowledge Lab, funded by UK Research and Innovation.",
  grantName:
    "CHAILD — Children's Agency In the age of AI: Leveraging InterDisciplinarity",
  grantRef: "UKRI ref. MR/Z505882/1",
  grantUrl: "https://gtr.ukri.org/projects?ref=MR%2FZ505882%2F1",
  disclaimer:
    "Institution and funder logos are the property of their respective owners; they are shown to acknowledge our partners and funding and do not imply endorsement.",
  copyrightName: "CHAILD project"
};


export {
  greeting,
  skillsSection,
  peopleSection,
  blogSection,
  footerSection,
};
