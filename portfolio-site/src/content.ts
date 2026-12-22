/**
 * ALL page content lives here.
 *
 * Images: put every file in `public/images/` using the file names below (e.g. public/images/portrait.jpg).
 * A photo that is missing is simply hidden, so the site looks complete before the images arrive.
 * Links starting with "#" go to another page of this site; everything else opens in a new tab.
 */

export type Img = { src: string; alt: string };
export type Link = { label: string; href: string };
export type Stat = { value: string; label: string; note?: string };

const I = (file: string, alt: string): Img => ({ src: `/images/${file}`, alt });

export const site = {
  name: "Nguyen Minh Tuan Anh",
  short: "Tuan Anh",
  id: "NMTA-2027",
  email: "teslagaming250@gmail.com",
  github: "https://github.com/chechoutanh",
  /** One-page CV, served from public/ */
  cv: "/NGUYEN_MINH_TUAN_ANH_CV.pdf",
  location: "Ho Chi Minh City",
  classOf: "2027",
  majors: "Mechanical Eng. · Applied Math",
  closing:
    "I like turning equations into things that move, focus and predict: robot arms, telescopes, observing plans.",
};

export const nav = [
  { id: "achievements", label: "Achievements" },
  { id: "leadership", label: "Leadership" },
  { id: "projects", label: "Projects" },
  { id: "internship", label: "Internship" },
  { id: "hobby", label: "Beyond the Lab" },
];

/* ------------------------------------------------------------------ Home */

export const home = {
  tag: "Mechanical Engineering · Applied Math",
  title: "Nguyen Minh Tuan Anh",
  lede: "A high school student from Ho Chi Minh City (Class of 2027) who uses applied math to model and build things: a robot-arm fault detector tested on a real industrial arm, a homemade telescope, an observing planner. I also teach STEM to students in rural Vietnam.",
  portrait: I("portrait.jpg", "Nguyen Minh Tuan Anh"),
  /** Project cards shown right under the hero, by slug. */
  work: {
    title: "Selected Projects",
    items: [
      { slug: "jointguard", cover: "/images/jg-2.jpg" },
      { slug: "scam-shield", cover: "/images/ss-web.jpg" },
      { slug: "telescope", cover: "/images/dtel-1.jpg" },
    ],
  },
  education: {
    title: "Education",
    items: [
      {
        school: "VNU-HCM High School for the Gifted",
        years: "2024 – 2027",
        major: "Specialized in Physics",
        city: "Ho Chi Minh City, Vietnam",
        logo: I("logo-vnu-hcm.webp", "VNU-HCM High School for the Gifted logo"),
      },
      {
        school: "Tran Dai Nghia High School for the Gifted",
        years: "2020 – 2024",
        major: "Specialized in Mathematics",
        city: "Ho Chi Minh City, Vietnam",
        logo: I("logo-tdn.webp", "Tran Dai Nghia High School for the Gifted logo"),
      },
    ],
  },
  journey: {
    title: "My Academic Journey",
    ref: "GPA · Vietnamese 10-point scale",
    items: [
      { value: "9.4", label: "Grade 9", note: "/10" },
      { value: "9.4", label: "Grade 10", note: "/10" },
      { value: "9.3", label: "Grade 11", note: "/10" },
    ] as Stat[],
  },
  scores: {
    title: "Scores & Certifications",
    items: [
      { value: "1520", label: "SAT", note: "Math 790 · Verbal 730" },
      { value: "7.5", label: "IELTS", note: "Overall band" },
      { value: "5", label: "AP Calculus BC", note: "AB subscore: 5/5" },
      { value: "4", label: "AP Physics C: Mech.", note: "Out of 5" },
    ] as Stat[],
    courses: [
      {
        title: "Machine Learning Specialization",
        note: "DeepLearning.AI & Stanford Online · Coursera 2026",
        href: "https://drive.google.com/file/d/1Jrw6N94LoESs9NlzOXSeYbeLjIE6bXIv/view?usp=drive_link",
      },
      {
        title: "Mathematics for Machine Learning Specialization",
        note: "Imperial College London · Coursera 2026",
        href: "https://drive.google.com/file/d/1e9gPBccvZ7M2s8H6hp0cQOgNZ8bi7K0s/view?usp=drive_link",
      },
    ],
  },
  explore: {
    title: "Explore",
    ref: "Index",
    items: [
      {
        href: "#achievements",
        value: "6",
        valueLabel: "Medals & awards",
        title: "Achievements",
        text: "4th of 100 teams at RMIT Tech Camp 2026 with our anti-scam AI, plus olympiad medals in physics and mathematics.",
      },
      {
        href: "#leadership",
        value: "5",
        valueLabel: "Clubs & initiatives",
        title: "Leadership",
        text: "Two astronomy clubs, The Promethean Flame (the tutoring project I co-founded), a STEM outreach club, and an e-waste and solar-energy initiative.",
      },
      {
        href: "#projects",
        value: "5",
        valueLabel: "Engineering projects",
        title: "Projects",
        text: "A detector for worn robot-arm joints tested on a real industrial arm, an observing planner used by three astronomy clubs, an anti-scam AI, a homemade telescope and a 3D sky simulator.",
      },
      {
        href: "#internship",
        value: "3",
        valueLabel: "Labs & internships",
        title: "Internship",
        text: "Industrial robot control at the Control & Automation Lab of Ho Chi Minh City University of Technology (HCMUT), data analysis and physics lab work.",
      },
      {
        href: "#hobby",
        value: "3",
        valueLabel: "Volunteer projects",
        title: "Beyond the Lab",
        text: "Skills, volunteer work, and what I do when I'm not building things.",
      },
    ],
  },
};

/* ---------------------------------------------------------- Achievements */

export const achievements = {
  kicker: "Honors & Awards",
  title: "Achievements & Recognition",
  intro:
    "4th of 100 teams at RMIT Tech Camp 2026, a national innovation competition, with an AI tool our team built against online scams; plus olympiad medals in physics and mathematics.",
  hero: [
    I("rmit-tech-camp.jpg", "RMIT Tech Camp 2026 4th place certificate"),
    I("stemco-gold.jpg", "STEMCO Physics gold certificate"),
    I("simso-gold.jpg", "SIMSO 2025 gold award certificate"),
  ],
  awardsTitle: "Awards",
  awards: [
    { rank: "4th", name: "RMIT Tech Camp 2026 Grand Finals, Innovation (Scam Shield)", note: "Top 4 of 100 teams nationwide", level: "National", year: "2026", href: "https://drive.google.com/drive/folders/1UlcaKxA5tdPe7pxiMfYQbW6Bg0qIKPwu" },
    { rank: "Gold", name: "International Math and Science Competitions (STEMCO), Physics", note: "Top 5% of 10,000+", level: "International", year: "2025", href: "https://drive.google.com/file/d/1ceew8FQFZPuu8wmvNGMGUZho5zsu3NPp/view?usp=sharing" },
    { rank: "Silver", name: "Siam International Math and Science Olympics (SIMSO), Mathematics", level: "International", year: "2025", href: "https://drive.google.com/file/d/1hiGDcspkXNYneYlyu7kakIpWTwt4jkAR/view?usp=sharing" },
    { rank: "Gold", name: "Siam International Math and Science Olympics (SIMSO), Mathematics", level: "National", year: "2025", href: "https://drive.google.com/file/d/1UObp_HCZV6rmjDq-yN9QuUdDlmETt2db/view?usp=sharing" },
    { rank: "Silver", name: "Asian Science and Mathematics Olympiad (ASMO), Mathematics", note: "Top 12% nationally", level: "National", year: "2025", href: "https://drive.google.com/file/d/1irhiBta3YT_qPubarQJfOOa5KaNS-sUz/view?usp=drive_link" },
    { rank: "Silver", name: "Einstein Olympiad (ESO), Mathematics", note: "Top 15% nationally", level: "National", year: "2026", href: "https://drive.google.com/file/d/1aZqDuGnVpVSIynVD1KT-NplCnek86AXy/view?usp=drive_link" },
  ],
  certsTitle: "Certificates",
  certsRef: "click to enlarge",
  certs: [
    I("rmit-tech-camp.jpg", "RMIT Tech Camp 2026 4th place certificate"),
    I("stemco-gold.jpg", "STEMCO Physics gold certificate"),
    I("simso-silver.jpg", "SIMSO 2025 international round silver award certificate"),
    I("simso-gold.jpg", "SIMSO 2025 national round gold award certificate"),
    I("asmo-silver.jpg", "ASMO 2025 mathematics silver award certificate"),
    I("eso-silver.jpg", "Einstein Olympiad silver medal and certificate"),
  ],
};

/* ---------------------------------------------- Detail pages (10 pages) */

export type Detail = {
  slug: string;
  group: "leadership" | "projects";
  role: string;
  title: string;
  intro: string;
  links: Link[];
  hero: Img[];
  bulletsTitle: string;
  bullets: string[];
  stats: Stat[];
  math?: { label: string; text: string };
  /** Optional "Impact" section on the detail page */
  impact?: { title: string; bullets: string[] };
  tags?: string[];
  gallery: { title?: string; caption: string; images: Img[] };
  /** Shown on the Leadership / Projects list pages */
  card: { subtitle?: string; shots: Img[]; stats: Stat[]; bullets?: string[] };
};

export const details: Detail[] = [
  /* ---------------- Leadership ---------------- */
  {
    slug: "pasc",
    group: "leadership",
    role: "Vice President · Sep 2025 – Present",
    title: "PAsC Astronomy Club",
    intro:
      "The astronomy club of VNU-HCM High School for the Gifted. A long-time member, I have been Vice President since Sep 2025, helping run its 40 members, a student research team, and public workshops that put telescopes in front of hundreds of people.",
    links: [
      { label: "Fanpage", href: "https://www.facebook.com/ptnkastronomyclub" },
      { label: "HELIOS", href: "https://drive.google.com/drive/folders/1c2HT-epBzwCxnD8LMttI07JGfefEfmVu" },
    ],
    hero: [
      I("tel-2.jpg", "A young visitor at the PAsC telescope, Math Open Day Da Lat"),
      I("pasc-4.jpg", "PAsC team at Math Open Day Da Lat"),
      I("pasc-7.jpg", "Queue at the PAsC booth, Math Open Day HCMC"),
    ],
    bulletsTitle: "What I did",
    bullets: [
      "Managed a 40-member club; led a 15-student team writing astronomy research articles and organized the HELIOS workshop for 40+ high schoolers.",
      "Co-directed \"The SENSUS\" STEM event with USAC and Tran Dai Nghia's Physics Club for 100+ attendees, judged by Dr. Tran Hai Cat.",
      "Ran an interactive astronomy workshop at Math Open Day (HCMC & Da Lat) for 200+ attendees; raised 7,000,000 VND (~US$270) in sponsorships.",
      "Built the club's D70F700 refractor telescope, now its main instrument for public solar viewing.",
    ],
    stats: [
      { value: "40", label: "Members" },
      { value: "200+", label: "Workshop attendees" },
      { value: "15", label: "Research team", note: "Student writers" },
      { value: "7M", label: "Sponsorship", note: "VND raised" },
    ],
    gallery: {
      caption: "The SENSUS · HELIOS · Math Open Day",
      images: [
        I("sensus-4.jpg", "The SENSUS attendees with Dr. Tran Hai Cat"),
        I("sensus-1.jpg", "Dr. Tran Hai Cat speaking at The SENSUS"),
        I("sensus-2.jpg", "Students presenting a DIY spectroscope at The SENSUS"),
        I("sensus-3.jpg", "PAsC telescope explainer board at The SENSUS"),
        I("pasc-1.jpg", "HELIOS workshop for high schoolers"),
        I("pasc-2.jpg", "Students working on a HELIOS activity"),
        I("pasc-5.jpg", "HELIOS participants in the lab"),
        I("pasc-3.jpg", "PAsC astronomy booth at Math Open Day HCMC"),
        I("pasc-6.jpg", "Children at the PAsC activity table, Da Lat"),
        I("tel-1.jpg", "Guiding a young visitor at the PAsC telescope, Math Open Day Da Lat"),
        I("tel-3.jpg", "Solar viewing at the PAsC booth, Math Open Day Da Lat"),
        I("tel-2.jpg", "A young visitor at the PAsC telescope, Math Open Day Da Lat"),
        I("pasc-8.jpg", "Hands-on robotics at the PAsC booth"),
      ],
    },
    card: {
      subtitle: "VNU-HCM High School for the Gifted",
      shots: [
        I("sensus-4.jpg", "The SENSUS attendees with Dr. Tran Hai Cat"),
        I("sensus-1.jpg", "Dr. Tran Hai Cat speaking at The SENSUS"),
        I("pasc-1.jpg", "HELIOS workshop for high schoolers"),
        I("pasc-3.jpg", "PAsC astronomy booth at Math Open Day HCMC"),
      ],
      stats: [
        { value: "40", label: "Members" },
        { value: "200+", label: "Workshop attendees" },
      ],
      bullets: [
        "Managed a 40-member club; led a 15-student team writing astronomy research articles and organized the HELIOS workshop for 40+ high schoolers.",
        "Co-directed \"The SENSUS\" STEM event with USAC and Tran Dai Nghia's Physics Club for 100+ attendees, judged by Dr. Tran Hai Cat.",
        "Ran an interactive astronomy workshop at Math Open Day (HCMC & Da Lat) for 200+ attendees; raised 7,000,000 VND (~US$270) in sponsorships.",
      ],
    },
  },
  {
    slug: "usac",
    group: "leadership",
    role: "Vice President (Jan – Sep 2025) → AstroSphere Project Lead",
    title: "USAC Astronomy Club",
    intro:
      "The University of Science astronomy club, with 70 members and 24,000+ followers. I was Vice President from Jan to Sep 2025. I have since stepped back from day-to-day club work to lead the club's AstroSphere project.",
    links: [
      { label: "Fanpage", href: "https://www.facebook.com/clbusac" },
      { label: "AstroSphere", href: "#astrosphere" },
    ],
    hero: [
      I("usac-15.jpg", "Astronomy night at the Vietnam–Korea Care Center, Can Tho"),
      I("usac-7.jpg", "USAC astronomy exchange at SNA Marianapolis International School"),
      I("usac-5.jpg", "Audience at a USAC talk show"),
    ],
    bulletsTitle: "What I did",
    bullets: [
      "As Vice President, co-coordinated 15+ events with 6,000+ participants in total, including talk shows, school exchanges and stargazing and Moon-observing nights that drew 500+ people.",
      "Booth highlights: the 2025 Space Science Festival (solar observing for hundreds of visitors) and 2025 Student–Enterprise Day alongside 33 companies.",
      "Supported the club's academic articles and shared telescopes and mounts with PAsC.",
      "Now focus only on AstroSphere, leading its 20-member project team, with less time in other club activities.",
    ],
    stats: [
      { value: "24,000+", label: "Followers" },
      { value: "15+", label: "Events co-coordinated" },
      { value: "6,000+", label: "Event participants" },
      { value: "500+", label: "Stargazing participants" },
    ],
    gallery: {
      caption: "talk shows · stargazing nights · school exchanges",
      images: [
        I("usac-3.jpg", "Community Astronomy Week group photo"),
        I("usac-10.jpg", "The USAC club telescope set up for a public observing session"),
        I("usac-1.jpg", "CERIC workshop on reading research papers"),
        I("usac-2.jpg", "CERIC workshop: how the five elements fit together"),
        I("usac-4.jpg", "Science day at Tran Dai Nghia High School for the Gifted"),
        I("usac-7.jpg", "USAC astronomy exchange at SNA Marianapolis International School"),
        I("usac-5.jpg", "Audience at a USAC talk show"),
        I("usac-15.jpg", "Astronomy night at the Vietnam–Korea Care Center, Can Tho"),
        I("usac-9.jpg", "Students raising hands during a USAC session"),
        I("usac-11.jpg", "Moon viewing at Tao Dan Park, STEM THTH x USAC 2026"),
        I("usac-12.jpg", "Visitors lining up at a telescope, “Decoding the Night Sky” 2026"),
        I("usac-13.jpg", "Volunteer team at “Decoding the Night Sky”, STEM THTH x USAC 2026"),
        I("usac-14.jpg", "Mid-Autumn moon viewing, USAC x SEAC"),
        I("usac-16.jpg", "Solar observing during International Community Astronomy Week 2025"),
        I("usac-17.jpg", "Group photo at Quy Nhon Observatory, International Community Astronomy Week 2026"),
        I("usac-18.jpg", "PAC x USAC stargazing night, Huynh Man Dat STEM Day 2026"),
      ],
    },
    card: {
      subtitle: "University of Science astronomy club, 70 members and 24,000+ followers",
      shots: [
        I("usac-3.jpg", "Community Astronomy Week group photo"),
        I("usac-10.jpg", "The USAC club telescope set up for a public observing session"),
        I("usac-15.jpg", "Astronomy night at the Vietnam–Korea Care Center, Can Tho"),
      ],
      stats: [
        { value: "24,000+", label: "Followers" },
        { value: "6,000+", label: "Event participants" },
      ],
    },
  },
  {
    slug: "solar-pulse-hub",
    group: "leadership",
    role: "Co-Founder · Apr 2026 – Present",
    title: "Solar Pulse Hub",
    intro:
      "An e-waste and solar-energy initiative: we raise funds by collecting e-waste for recycling, donate solar lights and scholarships, and teach children how energy works. Our trips and classes ran in summer 2026; since then we run donation campaigns.",
    links: [{ label: "Website", href: "https://solarpulsehub.lovable.app/" }],
    hero: [
      I("solar-1.jpg", "Solar Pulse Hub fundraising station"),
      I("solar-2.jpg", "Handing over solar lights at Suoi Tuong"),
      I("solar-4.jpg", "Teaching children at Tam Duc Shelter"),
    ],
    bulletsTitle: "What I did",
    bullets: [
      "Raised 15,000,000 VND (~US$570) by collecting e-waste for recycling.",
      "Taught 6+ sessions on kinetic and solar energy to 40+ children at Tam Duc Shelter (summer 2026).",
      "Donated 7 solar lights and supplies (~US$420) plus 40 scholarships to Tam Duc Shelter and Suoi Tuong Village.",
      "Now keep the initiative going through online donation campaigns.",
    ],
    stats: [
      { value: "15M", label: "Raised", note: "VND from e-waste" },
      { value: "40+", label: "Children taught", note: "6+ energy sessions" },
      { value: "7", label: "Solar lights", note: "Donated" },
      { value: "40", label: "Scholarships" },
    ],
    gallery: {
      caption: "Fundraising · Suoi Tuong · Tam Duc",
      images: [
        I("solar-5.jpg", "Selling plants at the fundraising station"),
        I("solar-6.jpg", "Loading donations for Suoi Tuong"),
        I("solar-3.jpg", "Delivering donated supplies"),
        I("solar-7.jpg", "Charity class at Suoi Tuong Village"),
        I("solar-8.jpg", "Energy lesson at Tam Duc Shelter"),
        I("solar-4.jpg", "Teaching children at Tam Duc Shelter"),
      ],
    },
    card: {
      shots: [
        I("solar-1.jpg", "Solar Pulse Hub fundraising station"),
        I("solar-2.jpg", "Handing over solar lights at Suoi Tuong"),
        I("solar-3.jpg", "Delivering donated supplies"),
        I("solar-4.jpg", "Teaching children at Tam Duc Shelter"),
      ],
      stats: [
        { value: "7", label: "Solar lights donated" },
        { value: "40", label: "Scholarships" },
      ],
    },
  },
  {
    slug: "mathmarvel",
    group: "leadership",
    role: "President · Jan 2025 – Present",
    title: "MathMarvel",
    intro:
      "A STEM outreach club. Our biggest project, SENSTEM, brought a hands-on science fair and classes to students in Dong Thap in summer 2025. Since then the club's work is mainly writing and posting articles; teaching happens in summer.",
    links: [{ label: "Fanpage", href: "https://www.facebook.com/MathMarvel.Club" }],
    hero: [
      I("mm-1.jpg", "Teaching a class in Dong Thap"),
      I("dong-thap-trip.jpg", "Group photo with students in Dong Thap"),
      I("senstem-fair.jpg", "SENSTEM science fair game"),
    ],
    bulletsTitle: "What I did",
    bullets: [
      "Ran \"SENSTEM\" (summer 2025), a STEM outreach campaign in Dong Thap with a hands-on science fair (water rockets, remote-controlled cars).",
      "Organized English communication classes for 100 students.",
      "Distributed 28,000,000 VND (~US$1,080) in aid, including 30 health insurance scholarships and 100+ school supply packages.",
      "Outside summer, keep the club active by writing and posting articles for its Facebook page.",
    ],
    stats: [
      { value: "3,400+", label: "Followers", note: "Facebook fanpage" },
      { value: "100", label: "Students taught", note: "English classes" },
      { value: "28M", label: "Aid distributed", note: "VND" },
      { value: "30", label: "Health insurance", note: "Scholarships" },
    ],
    gallery: {
      caption: "SENSTEM · Dong Thap",
      images: [
        I("mm-2.jpg", "Hands-on science experiment with a student"),
        I("mm-3.jpg", "Science demo at the front of the class"),
        I("mm-5.jpg", "Classroom activity with prizes"),
        I("mm-4.jpg", "Remote-controlled car activity with children"),
        I("mm-8.jpg", "Science fair game station"),
        I("mm-6.jpg", "Building a project together"),
      ],
    },
    card: {
      shots: [
        I("mm-1.jpg", "Teaching a class in Dong Thap"),
        I("mm-2.jpg", "Hands-on science experiment with a student"),
        I("mm-3.jpg", "Science demo at the front of the class"),
        I("mm-4.jpg", "Remote-controlled car activity with children"),
      ],
      stats: [
        { value: "3,400+", label: "Followers" },
        { value: "28M", label: "VND in aid" },
      ],
    },
  },
  {
    slug: "promethean-flame",
    group: "leadership",
    role: "Co-Founder & Head of Academic Department · Jun 2025 – Mar 2026",
    title: "The Promethean Flame",
    intro:
      "A student-run tutoring project bringing STEM support to underserved students, from a teaching trip in Dong Thap to students in storm- and flood-affected areas.",
    links: [
      { label: "Fanpage", href: "https://www.facebook.com/theprometheanflame.project" },
      { label: "Ngôi Nhà Trí Tuệ", href: "https://ngoinhatritue.org/" },
      { label: "EDTOP", href: "https://nntt.edtop.net/about/overview/index.php" },
      { label: "Thanh Nien article", href: "https://thanhnien.vn/hoc-sinh-truong-chuyen-tphcm-truyen-lua-stem-den-tinh-xa-185251026085955751.htm" },
    ],
    hero: [
      I("tutoring-class.jpg", "Promethean Flame tutoring class"),
      I("dong-thap-trip.jpg", "Group photo with students on the Dong Thap teaching trip"),
      I("thanh-nien-article.jpg", "Team at Thanh Nien Newspaper"),
    ],
    bulletsTitle: "What I did",
    bullets: [
      "Grew a 40+ member tutoring club and led a 10-member team teaching Math, Physics and Chemistry to 50+ students.",
      "Ran a one-week teaching trip to Dong Thap with MathMarvel.",
      "Collaborated with Ngôi Nhà Trí Tuệ to tutor 70+ students in storm- and flood-affected areas, helping 85% keep up with coursework.",
      "Supported development of its learning platform EDTOP, and used Scam Shield to teach students to spot online scams.",
      "Featured in Thanh Nien Newspaper.",
    ],
    stats: [
      { value: "40+", label: "Club members", note: "Volunteer tutors" },
      { value: "50+", label: "Students taught", note: "Math, Physics & Chemistry" },
      { value: "85%", label: "Kept up with coursework", note: "Students in flood-affected areas" },
      { value: "1600+", label: "Page followers", note: "Facebook fanpage" },
    ],
    gallery: {
      caption: "classes · Dong Thap · press",
      images: [
        I("promethean-1.jpg", "\"The Promethean Flame is coming\" written on a chalkboard"),
        I("promethean-2.jpg", "Outdoor activity with Promethean Flame students"),
        I("promethean-3.jpg", "Promethean Flame students gathered outside"),
        I("promethean-4.jpg", "Online meeting with Ngoi Nha Tri Tue"),
        I("thanh-nien-article.jpg", "Team at Thanh Nien Newspaper"),
      ],
    },
    card: {
      subtitle: "Student-run STEM tutoring for underserved students; featured in Thanh Nien Newspaper",
      shots: [
        I("tutoring-class.jpg", "Promethean Flame tutoring class"),
        I("promethean-1.jpg", "\"The Promethean Flame is coming\" written on a chalkboard"),
        I("dong-thap-trip.jpg", "Group photo with students on the Dong Thap teaching trip"),
        I("thanh-nien-article.jpg", "Team at Thanh Nien Newspaper"),
      ],
      stats: [
        { value: "70+", label: "Students tutored in flood-affected areas" },
        { value: "40+", label: "Members" },
      ],
      bullets: [
        "Grew a 40+ member tutoring club and led a 10-member team teaching Math, Physics and Chemistry to 50+ students.",
        "Ran a one-week teaching trip to Dong Thap with MathMarvel.",
        "Collaborated with Ngôi Nhà Trí Tuệ to tutor 70+ students in storm- and flood-affected areas, helping 85% keep up with coursework.",
      ],
    },
  },

  /* ---------------- Projects ---------------- */
  {
    slug: "jointguard",
    group: "projects",
    role: "Independent Researcher · Jan 2026 – Present",
    title: "JointGuard AI",
    intro:
      "Can a robot arm tell that one of its joints is wearing out, using only signals it already measures? Built in simulation, now tested on a real industrial arm. Advised by Dr. Nguyen Vinh Hao (Ho Chi Minh City University of Technology, HCMUT) and M.Sc. Phung Van Hung (VNU-HCM High School for the Gifted).",
    links: [
      { label: "GitHub", href: "https://github.com/chechoutanh/JointGuard-AI" },
      { label: "Project page", href: "https://jointguardaii.vercel.app/" },
    ],
    hero: [
      I("jg-2.jpg", "Simulated robot arm raising an anomaly alarm"),
      I("jg-1.jpg", "JointGuard AI project page"),
      I("jg-5.jpg", "First results on real Yaskawa arm recordings"),
    ],
    bulletsTitle: "How it works",
    bullets: [
      "The idea: a worn joint needs more force to move. I built a robot-arm simulator that adds this extra friction to any joint, and a detector that watches only two signals the controller already records.",
      "In simulation it caught every faulty run (32 of 32) with no false alarm on any of 16 healthy runs, and found the right joint in 30. A simple threshold check caught only half.",
      "It failed on faster, heavier motions it had never seen. Adding the arm's equations of motion as inputs fixed it: 40 of 40 caught, false alarms down from 4.7 to 0.08 per minute. The fix also worked on a 7-joint industrial arm model.",
      "On a real Yaskawa robot, models trained only in simulation failed. A model trained on 80 real recordings caught 12 of 12 faulty runs, with a false alarm on 1 of 6 healthy runs; the test set is small, so this is a first result.",
      "Started during my internship with industrial robot arms at HCMUT.",
    ],
    stats: [
      { value: "32/32", label: "Faulty runs caught", note: "In simulation; 0 false alarms on 16 healthy runs" },
      { value: "40/40", label: "After the physics fix", note: "Unseen motions; false alarms 4.7 → 0.08/min" },
      { value: "12/12", label: "On a real Yaskawa arm", note: "False alarm on 1 of 6 healthy runs; small test set" },
    ],
    impact: {
      title: "Impact",
      bullets: [
        "No new hardware: early wear warnings from signals a robot controller already records.",
        "Showed where simulation is not enough: real recordings are needed before trusting the method on a real arm.",
        "My advisor, Dr. Nguyen Vinh Hao, approved moving the work from simulation to a real robot arm.",
        "Open and checkable: code, 41 automated tests, a technical report and two demos, public under MIT. Work is ongoing.",
      ],
    },
    math: {
      label: "Mechanical Engineering · Applied Math",
      text: "Modeled the arm from its equations of motion, with a joint fault represented as extra friction torque; then treated detection as a statistics problem, trading missed faults against false alarms per minute.",
    },
    tags: ["Mechanical Eng.", "Applied Math", "Python", "NumPy · SciPy", "scikit-learn", "Robot dynamics", "Real robot data"],
    gallery: {
      caption: "project page · simulator",
      images: [
        I("jg-1.jpg", "JointGuard AI project page"),
        I("jg-2.jpg", "Simulated robot arm raising an anomaly alarm"),
        I("jg-3.jpg", "Two-joint arm model built from the equations of motion"),
        I("jg-4.jpg", "How a joint fault shows up inside the physics"),
        I("jg-5.jpg", "First results on real Yaskawa arm recordings"),
      ],
    },
    card: {
      subtitle: "Spotting worn robot-arm joints from control signals alone; built in simulation, now tested on a real industrial arm.",
      bullets: [
        "A worn joint needs more force to move. I built a robot-arm simulator that adds this friction, and a detector that watches only two signals the controller already records.",
        "On a real Yaskawa robot, models trained only in simulation failed. One trained on 80 real recordings caught 12 of 12 faulty runs; the test set is small, so this is a first result.",
      ],
      shots: [
        I("jg-1.jpg", "JointGuard AI project page"),
        I("jg-2.jpg", "Simulated robot arm raising an anomaly alarm"),
        I("jg-3.jpg", "Two-joint arm model built from the equations of motion"),
        I("jg-5.jpg", "First results on real Yaskawa arm recordings"),
      ],
      stats: [
        { value: "32/32", label: "Faulty runs caught in simulation", note: "No false alarms on healthy runs" },
        { value: "12/12", label: "On a real Yaskawa arm", note: "1 of 6 healthy runs falsely alarmed" },
      ],
    },
  },
  {
    slug: "telescope",
    group: "projects",
    role: "Leader · PAsC · Dec 2025 – Present",
    title: "D70F700 Refractor Telescope",
    intro:
      "A homemade 70 mm, f/10 achromatic refractor, built from calculated optical lengths and a PVC tube, that has become PAsC's main instrument for safe public solar viewing.",
    links: [{ label: "Product & observations", href: "https://drive.google.com/drive/folders/1OlRFkAxIN9be-bYSI30VybXsZ67RZp_O" }],
    hero: [
      I("dtel-3.jpg", "Front view of the D70F700 refractor on its tripod"),
      I("dtel-1.jpg", "The homemade D70F700 refractor on its tripod"),
      I("tel-4.jpg", "Construction diagram from the telescope build plan"),
    ],
    bulletsTitle: "How I built it",
    bullets: [
      "Designed and built a 70 mm, f/10 achromatic refractor, calculating optical lengths to fabricate the PVC tube assembly and limit chromatic aberration.",
      "Started from rough design drawings in Sep 2025; began the build in Dec 2025.",
      "Reaches up to 50x magnification with a 14 mm eyepiece, on a mount borrowed from another club.",
      "Main instrument at PAsC events, letting 300+ attendees safely view the Sun through a solar filter.",
    ],
    stats: [
      { value: "70 mm", label: "Aperture" },
      { value: "f/10", label: "Focal ratio", note: "700 mm focal length" },
      { value: "50x", label: "Magnification", note: "14 mm eyepiece" },
      { value: "300+", label: "Solar viewers" },
    ],
    math: {
      label: "Mechanical Engineering · Applied Math",
      text: "Turned optics math (focal length, focal ratio, magnification) into physical dimensions, then designed and fabricated the tube assembly to hold the lenses at those lengths.",
    },
    tags: ["Mechanical Eng.", "Applied Math", "Optics", "PVC fabrication", "Solar filter"],
    gallery: {
      caption: "the build · parts · plan",
      images: [
        I("dtel-1.jpg", "The homemade D70F700 refractor on its tripod"),
        I("dtel-2.jpg", "The PVC tube assembly with clamps and finder scope"),
        I("dtel-3.jpg", "Front view of the D70F700 refractor on its tripod"),
        I("dtel-4.jpg", "The objective end of the telescope"),
        I("dtel-5.jpg", "Solar filter for safe public solar viewing"),
        I("dtel-6.jpg", "Eyepiece set used with the telescope"),
        I("tel-5.jpg", "Telescope construction plan: overview and theory"),
        I("tel-4.jpg", "Construction diagram from the telescope build plan"),
      ],
    },
    card: {
      subtitle: "Homemade achromatic refractor",
      bullets: [
        "Calculated the optical lengths, then designed and built the PVC tube assembly to hold the lenses and limit chromatic aberration.",
        "Main instrument at PAsC events, used to view the Sun safely through a solar filter.",
      ],
      shots: [
        I("dtel-1.jpg", "The homemade D70F700 refractor on its tripod"),
        I("dtel-2.jpg", "The PVC tube assembly with clamps and finder scope"),
        I("dtel-5.jpg", "Solar filter for safe public solar viewing"),
        I("dtel-6.jpg", "Eyepiece set used with the telescope"),
      ],
      stats: [
        { value: "70 mm · f/10", label: "Aperture and focal ratio" },
        { value: "300+", label: "People viewed the Sun through it" },
      ],
    },
  },
  {
    slug: "scam-shield",
    group: "projects",
    role: "Co-Founder & Lead Developer · Oct 2025 – Present",
    title: "Scam Shield",
    intro:
      "An AI-powered tool that helps people recognize online scams. Placed 4th of 100 teams at RMIT Tech Camp 2026; competition partners: Google, AWS.",
    links: [
      { label: "Website", href: "https://scammshield.vercel.app/#/home" },
      { label: "GitHub", href: "https://github.com/chechoutanh/scam-call-shield" },
      { label: "Video demo", href: "https://drive.google.com/drive/folders/1b_8OnO5-TToMKckTPdcab7PJxQBrHkd2" },
    ],
    hero: [
      I("ss-web.jpg", "Scam Shield home page"),
      I("ss-2.jpg", "Scam Shield warning-signs report"),
      I("rmit-tech-camp.jpg", "RMIT Tech Camp 2026 4th place certificate"),
    ],
    bulletsTitle: "What I built",
    bullets: [
      "Led a 4-member team building a bilingual (VI/EN) web app and browser extension that combines ML models with rule-based checks on text, images, videos and files.",
      "Compiled the training dataset and trained the detection models with support from one teammate.",
      "Built most of the front end of the web app; a teammate built the video analysis.",
      "Used the tool with The Promethean Flame to teach 50+ rural students to recognize scam signals.",
    ],
    stats: [
      { value: "4th", label: "RMIT Tech Camp", note: "Of 100 teams" },
      { value: "100+", label: "Active users" },
      { value: "50+", label: "Students taught", note: "With The Promethean Flame" },
      { value: "4", label: "Team", note: "Members" },
    ],
    math: {
      label: "Applied Math",
      text: "At its core a classification problem: machine-learning models give probabilistic signals, and rule-based checks catch the clear-cut cases they can miss.",
    },
    tags: ["Applied Math", "Machine learning", "Web app", "Browser extension"],
    gallery: {
      caption: "web app · award",
      images: [
        I("ss-web.jpg", "Scam Shield home page"),
        I("ss-1.jpg", "Scam Shield content checker"),
        I("ss-2.jpg", "Scam Shield warning-signs report"),
        I("ss-3.jpg", "Scam Shield guide to common scam types"),
        I("ss-4.jpg", "Scam Shield analysis history"),
        I("rmit-tech-camp.jpg", "RMIT Tech Camp 2026 4th place certificate"),
      ],
    },
    card: {
      subtitle: "An AI-powered tool that helps people recognize online scams. Competition partners: Google, AWS.",
      bullets: [
        "Led a 4-member team building a bilingual (VI/EN) web app and browser extension that checks text, images, videos and files.",
        "Compiled the training dataset and trained the detection models with support from one teammate.",
      ],
      shots: [
        I("ss-1.jpg", "Scam Shield content checker"),
        I("ss-2.jpg", "Scam Shield warning-signs report"),
        I("ss-3.jpg", "Scam Shield guide to common scam types"),
        I("ss-4.jpg", "Scam Shield analysis history"),
      ],
      stats: [
        { value: "4th / 100", label: "Teams at RMIT Tech Camp 2026" },
        { value: "100+", label: "Active users" },
      ],
    },
  },
  {
    slug: "skyscore",
    group: "projects",
    role: "Developer · Feb 2025 – Present",
    title: "SkyScore",
    intro:
      "An open-source observing planner, advised by Dr. Nguyen Ngoc Duy. Three astronomy clubs have used it: USAC (University of Science), PAsC (my school) and SEAC (International University). It was used while planning 11 sessions, including the HELIOS workshop.",
    links: [
      { label: "Website", href: "https://skycore.streamlit.app/" },
      { label: "GitHub", href: "https://github.com/chechoutanh/Skycore" },
    ],
    hero: [
      I("sky-1.jpg", "SkyScore app: best observing window and hourly score"),
      I("sky-2.jpg", "SkyScore criteria and predicted seeing charts"),
      I("sky-3.jpg", "SkyScore README: pipeline and mathematical model"),
    ],
    bulletsTitle: "How it works",
    bullets: [
      "Scores every hour on target altitude, moonlight, cloud cover and seeing, using Astropy and Open-Meteo forecasts.",
      "Multi-objective optimization: best consecutive-hour window search, Pareto-front analysis, and a 500-weight-set robustness check.",
      "No accuracy result yet: the evaluation code is ready, and on-the-spot logs are the next step.",
      "Random Forest seeing predictor, openly trained on physics-based proxy labels; bilingual Streamlit app with 21 pytest tests.",
    ],
    stats: [
      { value: "500", label: "Random weight sets", note: "In robustness checks" },
      { value: "11", label: "Sessions planned", note: "With help from SkyScore" },
      { value: "4", label: "Criteria", note: "Altitude, Moon, cloud, seeing" },
    ],
    math: {
      label: "Applied Math",
      text: "Framed \"when should we observe?\" as a multi-objective optimization: a Pareto front instead of one fixed weighting, stress-tested against 500 random weight sets.",
    },
    impact: {
      title: "Impact on users",
      bullets: [
        "Used by three astronomy clubs: USAC, PAsC and SEAC.",
        "SkyScore was used while planning 11 sessions, including the HELIOS workshop.",
        "Across all their sessions (30+, most not planned with SkyScore), four clubs (these three and PAC) directly reached about 1,223 people. Many sessions were booths at larger public events, whose total attendance was 10,321+ by organisers' estimates; not all of this reach is due to SkyScore.",
        "20 of these sessions are logged so far, most with a link to the club's post.",
      ],
    },
    tags: ["Applied Math", "Astropy", "Streamlit", "Optimization", "Machine learning"],
    gallery: {
      title: "Club Sessions",
      caption: "sessions run by the clubs; not all were planned with SkyScore",
      images: [
        I("sky-ev-01.jpg", "Spreading astronomy in An Giang"),
        I("sky-ev-02.jpg", "Spreading astronomy in An Giang"),
        I("sky-ev-03.jpg", "PAC stargazing meetup for the planetary parade, Rach Gia 2026"),
        I("sky-ev-04.jpg", "PAC stargazing meetup for the planetary parade, Rach Gia 2026"),
        I("sky-ev-05.jpg", "PAC Club Day 2026–2027"),
        I("sky-ev-06.jpg", "PAC Club Day 2026–2027"),
        I("sky-ev-07.jpg", "Space Science Day, HCMC Youth Creativity Festival 2025"),
        I("sky-ev-08.jpg", "Space Science Day, HCMC Youth Creativity Festival 2025"),
        I("sky-ev-09.jpg", "STEM Day at Huynh Man Dat High School for the Gifted 2026"),
        I("sky-ev-10.jpg", "STEM Day at Huynh Man Dat High School for the Gifted 2026"),
        I("sky-ev-11.jpg", "Student & Enterprise Day 2025, VNU-HCM University of Science"),
        I("sky-ev-12.jpg", "Student & Enterprise Day 2025, VNU-HCM University of Science"),
        I("sky-ev-13.jpg", "Moon viewing at Tao Dan Park, STEM THTH x USAC 2026"),
        I("sky-ev-14.jpg", "Moon viewing at Tao Dan Park, STEM THTH x USAC 2026"),
        I("sky-ev-15.jpg", "Community observing night “Decoding the Night Sky”, STEM THTH x USAC 2026"),
        I("sky-ev-16.jpg", "Community observing night “Decoding the Night Sky”, STEM THTH x USAC 2026"),
        I("sky-ev-17.jpg", "Observing night at Tao Dan Park"),
        I("sky-ev-18.jpg", "Observing night at Tao Dan Park"),
        I("sky-ev-19.jpg", "Mid-Autumn moon viewing, USAC x SEAC"),
        I("sky-ev-20.jpg", "Mid-Autumn moon viewing, USAC x SEAC"),
        I("sky-ev-21.jpg", "Astronomy night with USAC & KOCUN, Can Tho"),
        I("sky-ev-22.jpg", "Astronomy night with USAC & KOCUN, Can Tho"),
        I("sky-ev-23.jpg", "International Community Astronomy Week 2025"),
        I("sky-ev-24.jpg", "International Community Astronomy Week 2025"),
        I("sky-ev-25.jpg", "International Community Astronomy Week 2026"),
        I("sky-ev-26.jpg", "International Community Astronomy Week 2026"),
        I("sky-ev-27.jpg", "HELIOS workshop"),
        I("sky-ev-28.jpg", "HELIOS workshop"),
        I("sky-ev-29.jpg", "Open Day at VNU-HCM High School for the Gifted (PTNK), 2026–2027"),
        I("sky-ev-30.jpg", "Open Day at VNU-HCM High School for the Gifted (PTNK), 2026–2027"),
        I("sky-ev-31.jpg", "Science Fair, day 1"),
        I("sky-ev-32.jpg", "Science Fair, day 1"),
        I("sky-ev-33.jpg", "Science Fair, day 2"),
        I("sky-ev-34.jpg", "Science Fair, day 2"),
        I("sky-ev-35.jpg", "PAC x USAC stargazing night, Huynh Man Dat STEM Day 2026"),
        I("sky-ev-36.jpg", "PAC x USAC stargazing night, Huynh Man Dat STEM Day 2026"),
      ],
    },
    card: {
      subtitle: "Open-source observing planner, advised by Dr. Nguyen Ngoc Duy. Used by three astronomy clubs (USAC, PAsC, SEAC) while planning 11 observing sessions, including the HELIOS workshop.",
      bullets: [
        "Scores every hour on target altitude, moonlight, cloud cover and seeing, then finds the best observing window.",
        "No accuracy result yet: the evaluation code is ready, and on-the-spot logs are the next step.",
      ],
      shots: [
        I("sky-1.jpg", "SkyScore app: best observing window and hourly score"),
        I("sky-2.jpg", "SkyScore criteria and predicted seeing charts"),
        I("sky-3.jpg", "SkyScore README: pipeline and mathematical model"),
      ],
      stats: [
        { value: "500", label: "Random weight sets in robustness checks" },
        { value: "11", label: "Sessions planned with help from SkyScore" },
      ],
    },
  },
  {
    slug: "astrosphere",
    group: "projects",
    role: "Project Lead & Orbital Computation · USAC · Feb 2026 – Present",
    title: "AstroSphere",
    intro:
      "A browser-based 3D celestial-sphere simulator for teaching basic astronomy, built with the USAC Astronomy Club and used in 20+ of its club sessions.",
    links: [
      { label: "Web app (Vietnamese)", href: "https://astrosphere.clbtvusac.com/" },
      { label: "Workshop post", href: "https://www.facebook.com/share/p/18uPBnU2va/" },
      { label: "USAC", href: "#usac" },
    ],
    hero: [
      I("astro-2.jpg", "The 3D celestial sphere with the horizon and celestial pole"),
      I("astro-1.jpg", "AstroSphere celestial-sphere simulator"),
      I("astro-3.jpg", "Latitude and sky-rotation controls"),
    ],
    bulletsTitle: "What I led",
    bullets: [
      "Lead the 20-member project team; a teammate owns the 3D interface.",
      "Own the computation core: sidereal time and equatorial–horizontal coordinate transformations, showing how the sky's motion depends on latitude.",
      "Validated every transformation automatically against the astronomy-engine library (error < 0.1°); documented the model's limits (J2000.0 epoch; no precession, nutation or refraction).",
    ],
    stats: [
      { value: "< 0.1°", label: "Coordinate error", note: "vs. astronomy-engine" },
      { value: "20+", label: "Club sessions", note: "Used by USAC" },
      { value: "20", label: "Team", note: "Members" },
    ],
    math: {
      label: "Applied Math",
      text: "Spherical trigonometry and coordinate rotations turned into code, with every result checked numerically against a reference library to under 0.1°.",
    },
    impact: {
      title: "Impact",
      bullets: [
        "Introduced at a USAC workshop (Sep 2026).",
        "Now used in USAC's own classes to teach how the sky moves with time and latitude.",
      ],
    },
    tags: ["Applied Math", "Spherical astronomy", "3D web", "Automated tests"],
    gallery: {
      caption: "web app",
      images: [
        I("astro-1.jpg", "AstroSphere celestial-sphere simulator"),
        I("astro-2.jpg", "The 3D celestial sphere with the horizon and celestial pole"),
        I("astro-3.jpg", "Latitude and sky-rotation controls"),
      ],
    },
    card: {
      subtitle: "A browser-based 3D celestial-sphere simulator for teaching basic astronomy, used in 20+ USAC club sessions.",
      bullets: [
        "Lead the 20-member project team and own the computation core; a teammate owns the 3D interface.",
        "Checked every coordinate transformation automatically against the astronomy-engine library.",
      ],
      shots: [
        I("astro-1.jpg", "AstroSphere celestial-sphere simulator"),
        I("astro-2.jpg", "The 3D celestial sphere with the horizon and celestial pole"),
        I("astro-3.jpg", "Latitude and sky-rotation controls"),
      ],
      stats: [
        { value: "20+", label: "USAC club sessions taught with it" },
        { value: "< 0.1°", label: "Coordinate error vs. astronomy-engine", note: "IAU 1982 sidereal time" },
      ],
    },
  },
];

export const groups = {
  leadership: {
    id: "leadership",
    kicker: "Clubs & Initiatives",
    title: "Leadership & Community",
    intro:
      "Most of my leadership has happened under the night sky: helping lead two astronomy clubs, bringing telescopes to public events, and turning STEM into something students in rural areas can touch.",
    hero: [
      I("tel-2.jpg", "A young visitor at the PAsC telescope, Math Open Day Da Lat"),
      I("tel-3.jpg", "Solar viewing at the PAsC booth, Math Open Day Da Lat"),
      I("senstem-fair.jpg", "SENSTEM science fair game in Dong Thap"),
    ],
    order: ["usac", "promethean-flame", "pasc", "mathmarvel", "solar-pulse-hub"],
    backLabel: "Leadership",
  },
  projects: {
    id: "projects",
    kicker: "Applied Mathematics & Modeling",
    title: "Engineering Projects",
    intro:
      "I like problems where a physical system has to be measured, modeled and tested: a robot arm whose joints wear out, a telescope tube cut to the right optical length, a night sky that has to be scored hour by hour.",
    hero: [
      I("jg-2.jpg", "JointGuard AI robot-arm simulator"),
      I("dtel-1.jpg", "The homemade D70F700 refractor on its tripod"),
      I("sky-1.jpg", "SkyScore observing planner"),
    ],
    order: ["jointguard", "skyscore", "scam-shield", "telescope", "astrosphere"],
    backLabel: "Projects",
  },
} as const;

/* ------------------------------------------------------------ Internship */

export const internship = {
  kicker: "Hands-on Experience",
  title: "Internship & Lab Work",
  intro:
    "Working with industrial robot arms at HCMUT is where JointGuard AI started. These are the labs and teams that taught me how engineering works outside the classroom.",
  hero: [
    I("hcmut-lab.jpg", "Working at the HCMUT Control & Automation Lab"),
    I("ros-robot.jpg", "Testing a ROS-based mobile robot on a line track"),
    I("physics-lab.jpg", "Physics lab session"),
  ],
  items: [
    {
      when: "May – Aug 2025",
      title: "Engineering Intern · HCMUT Control & Automation Lab",
      org: "Ho Chi Minh City University of Technology; advised by Dr. Nguyen Vinh Hao.",
      bullets: [
        "Built a C++/Python GUI for industrial robot control, now used by the lab; cut real-time joint telemetry lag from about 300 ms to 15–40 ms.",
        "Modeled control loops and robot dynamics in MATLAB/Simulink; programmed ROS-based mobile robots (Arduino, sensor fusion) and tested obstacle avoidance and motor response on hardware.",
        "This work with industrial arms led to my independent project, JointGuard AI.",
      ],
      shots: [
        I("hcmut-1.jpg", "Receiving the internship certificate at the HCMUT Control & Automation Lab"),
        I("hcmut-2.jpg", "Programming an industrial robot with the teach pendant"),
        I("hcmut-3.jpg", "Testing obstacle avoidance on a mobile robot"),
        I("hcmut-4.jpg", "Working on the robot control GUI"),
      ],
      links: [
        { label: "HCMUT", href: "https://hcmut.edu.vn/" },
        { label: "Certificate", href: "https://drive.google.com/drive/folders/1V55qenLLvOpLrBjUfKzfXGocGLgHwEEj" },
      ],
    },
    {
      when: "Jan – May 2026",
      title: "Physics Lab Assistant · VNU-HCM High School for the Gifted",
      org: "Calibrated optics and oscillation apparatus; wrote LaTeX lab reports with error analysis (advisor: M.Sc. Trinh Thu Thuy).",
      bullets: [],
      shots: [
        I("phys-1.jpg", "Students running an optics experiment"),
        I("phys-2.jpg", "Physics lab session in progress"),
        I("phys-3.jpg", "Setting up lab apparatus"),
        I("phys-4.jpg", "Lab groups calibrating equipment"),
      ],
      links: [{ label: "Lab reports", href: "https://drive.google.com/drive/folders/1jhs3tHF7-ydRpsWs9-9m1WbtDivto-v5" }],
    },
    {
      when: "Jun – Jul 2026",
      title: "Project Intern · TA Communications",
      org: "Supervised by Ms. Anna Thuy, Sales & Operations Manager.",
      bullets: [
        "Analyzed store-level sales datasets for three international consumer brands in Excel and Python, quantifying growth rates, variability and trends.",
        "Built dashboards that turned raw data into statistical summaries for comparing stores.",
      ],
      shots: [I("ta-cert.jpg", "TA Communications certificate of internship")],
      links: [{ label: "Certificate", href: "https://drive.google.com/drive/folders/1c9mo1iDWQ3LoeN-WNZ31i3k6pCjGJmaj" }],
    },
  ],
};

/* ---------------------------------------------------------- Beyond the Lab */

export const hobby = {
  kicker: "Skills · Volunteering · Interests",
  title: "Beyond the Lab",
  intro:
    "The tools I work with, the communities I volunteer for, and the games I play when the telescope is packed away: Chinese chess, soccer and table tennis.",
  hero: [
    I("soccer-2.jpg", "Class 10 Math – 10 Physics roster, Nang Khieu Championship 2025"),
    I("soccer-1.jpg", "Both teams lined up before a school soccer match"),
    I("gia-lai-trip.jpg", "Handing out supplies in Chu Puh, Gia Lai"),
  ],
  skillsTitle: "Skills",
  skills: [
    { title: "Engineering & Math", items: ["Robot kinematics", "Robot dynamics", "Control systems", "ROS", "Linear algebra", "Probability & statistics", "Time-series analysis", "Multi-objective optimization"] },
    { title: "Programming & Tools", items: ["Python", "scikit-learn", "Astropy", "Streamlit", "C++", "Java", "MATLAB/Simulink", "SolidWorks", "Fusion 360", "Onshape", "PyBullet", "Arduino", "Git"] },
    { title: "Languages & Interests", items: ["Vietnamese (native)", "English (IELTS 7.5)", "Chinese chess", "Soccer", "Table tennis"] },
  ],
  volunteerTitle: "Volunteer Work",
  volunteer: [
    {
      when: "Sep – Oct 2026",
      title: "Tree-Planting Donor · DalaGroup, Da Lat",
      links: [
        { label: "Website", href: "https://dalagroup.vn/en/home-english/" },
        { label: "Certificate", href: "https://drive.google.com/file/d/1SrQIlZAH06zRKY7p_i3Gq3xEUwzEWJmf/view?usp=drive_link" },
      ],
      shots: [I("dala-cert.jpg", "Dala Forest tree-planting certificate")],
    },
    {
      when: "Feb – May 2025",
      title: "Teaching Volunteer · Sugar Vietnam – Duong Den Tri Thuc",
      links: [
        { label: "Fanpage", href: "https://www.facebook.com/sugarvn.ddtt/" },
        { label: "Certificate", href: "https://drive.google.com/file/d/1HmM__f7XEvPxu_i12lVhsE8zC57IBg0U/view?usp=drive_link" },
      ],
      shots: [I("sugar-cert.jpg", "Sugar Vietnam teaching volunteer certificate")],
    },
    {
      when: "Aug 2024",
      title: "Volunteer · Supply distribution to 300+ ethnic minority families · Chu Puh District, Gia Lai",
      links: [
        { label: "Website", href: "https://chupuh.gialai.gov.vn/" },
        { label: "Images", href: "https://drive.google.com/drive/folders/1TQPdKsrFyy-XM_MheEv_QQDPg1a4xN8y?usp=drive_link" },
      ],
      shots: [
        I("gia-lai-1.jpg", "Supply distribution at the Chu Puh community hall"),
        I("gia-lai-2.jpg", "Families gathering for supplies in Gia Lai"),
        I("gia-lai-3.jpg", "Giving supplies to children in Gia Lai"),
        I("gia-lai-4.jpg", "Mother and child at the Gia Lai distribution"),
      ],
    },
  ],
  offTitle: "Off the Clock",
  offRef: "soccer",
  off: [
    I("soccer-1.jpg", "Both teams lined up before a school soccer match"),
    I("soccer-2.jpg", "Class 10 Math – 10 Physics roster, Nang Khieu Championship 2025"),
  ],
};
