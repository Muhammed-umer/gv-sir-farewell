export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  category: 'Milestone' | 'Achievement' | 'Memorable' | 'Mentorship';
  description: string;
  tag: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Department' | 'Events' | 'Mentorship' | 'Farewell';
  imageUrl: string;
  caption: string;
  date: string;
}

export interface MessageWish {
  id: string;
  author: string;
  role: string;
  category: 'Gratitude' | 'Mentorship' | 'Funny Memory' | 'Best Wishes';
  content: string;
  date: string;
  avatarColor: string;
  reactions: {
    hearts: number;
    claps: number;
    stars: number;
    toasts: number;
  };
}

export interface StaffProfile {
  name: string;
  shortName: string;
  honorific: string;
  role: string;
  department: string;
  institution: string;
  qualification: string;
  tenureYears: string;
  yearsRange: string;
  specializations: string[];
  journalPublications: string;
  conferences: string;
  email: string;
  contactNumber: string;
  profilePhoto: string;
  oldPhoto: string;
  secondaryPhoto: string;
  slide3Photo: string;
  slide4Photo: string;
  slide5Photo: string;
  slide6Photo: string;
  slide7Photo: string;
  slide8Photo: string;
  slide9Photo: string;
  slide10Photo: string;
  heroQuote: string;
  tamilQuote: string;
  slide4TamilQuote: string;
  slide5TamilQuote: string;
  slide6TamilQuote: string;
  slide7TamilQuote: string;
  slide8TamilQuote: string;
  slide9TamilQuote: string;
  slide10TamilQuote: string;
  bio: string;
  stats: {
    label: string;
    value: string;
    icon: string;
  }[];
}

export const staffProfile: StaffProfile = {
  name: "Dr. G. Venkatachalam",
  shortName: "GV Sir",
  honorific: "Respected",
  role: "Associate Professor",
  department: "Dept. of Computer Science & Engineering",
  institution: "Government College of Engineering (GCE), Erode",
  qualification: "M.E., Ph.D",
  tenureYears: "30 Years",
  yearsRange: "1996 – 2027",
  specializations: [
    "Computer Networks",
    "Microprocessors & Microcontrollers",
    "Databases"
  ],
  journalPublications: "10",
  conferences: "2",
  email: "venkatachalam@irttech.ac.in",
  contactNumber: "9842794127",
  profilePhoto: "/gv sir profile.jpeg",
  oldPhoto: "/gv_sir_old.jpeg",
  secondaryPhoto: "/gv sir 2.jpeg",
  slide3Photo: "/slide3.png",
  slide4Photo: "/slide4.png",
  slide5Photo: "/slide5.png",
  slide6Photo: "/slide6.png",
  slide7Photo: "/slide7.png",
  slide8Photo: "/slide8.png",
  slide9Photo: "/slide9.png",
  slide10Photo: "/slide10.png",
  heroQuote: "Logic and networks connect computers, but empathy, dedication, and integrity connect human hearts.",
  tamilQuote: "அவர் நடத்தும் விதமே தனி அழகு!",
  slide4TamilQuote: "சனி, ஞாயிறு சிறப்பு வகுப்புகள் — அவரின் அன்பு",
  slide5TamilQuote: "இறைவன் கொடுக்க மறுப்பதை மனிதனால் பெற இயலாது!",
  slide6TamilQuote: "Think as an engineer... You should have asked: How many inputs gate that is?",
  slide7TamilQuote: "",
  slide8TamilQuote: "",
  slide9TamilQuote: "",
  slide10TamilQuote: "Both student and staff frequency need to resonate in harmony, just like a tuning fork.",
  bio: "With over 30 monumental years of service (1996 – 2027) at GCE Erode, Dr. G. Venkatachalam has inspired generations of engineers in Microprocessors, Computer Networks, and Databases.",
  stats: [
    { label: "Years of Service", value: "30", icon: "Award" },
    { label: "Engineers Mentored", value: "3,500+", icon: "GraduationCap" },
    { label: "Journal Publications", value: "10", icon: "BookOpen" },
    { label: "Conferences", value: "2", icon: "Coffee" },
  ]
};

export const timelineEvents: TimelineEvent[] = [
  {
    id: "1",
    year: "1996",
    title: "Joined GCE Erode (IRTT)",
    category: "Milestone",
    description: "Dr. G. Venkatachalam joined the Dept. of Computer Science & Engineering, laying the foundation for decades of excellence.",
    tag: "Beginning of Legacy",
    iconName: "Sparkles"
  },
  {
    id: "2",
    year: "2005",
    title: "Pioneer in Microprocessors & Networks",
    category: "Mentorship",
    description: "Built the advanced hardware & assembly language labs, teaching thousands of students hands-on computing concepts.",
    tag: "Academic Excellence",
    iconName: "Rocket"
  },
  {
    id: "3",
    year: "2015",
    title: "Ph.D & Research Publications",
    category: "Achievement",
    description: "Completed Ph.D doctorate research, publishing 10 high-impact journal papers and presenting at national conferences.",
    tag: "Doctorate Honor",
    iconName: "Trophy"
  },
  {
    id: "4",
    year: "2020",
    title: "Silver Jubilee Celebration (25 Years)",
    category: "Milestone",
    description: "Celebrated a quarter-century of dedicated service, guiding student projects and alumni into global leadership roles.",
    tag: "25 Years Honor",
    iconName: "Crown"
  },
  {
    id: "5",
    year: "2027",
    title: "Grand Farewell & Retirement",
    category: "Memorable",
    description: "Bidding a heartwarming farewell to Dr. G. Venkatachalam after 30 illustrious years (1996 – 2027).",
    tag: "Farewell Tribute",
    iconName: "Heart"
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Dr. G. Venkatachalam - Faculty Profile",
    category: "Department",
    imageUrl: "/gv sir profile.jpeg",
    caption: "Official faculty portrait of Dr. G. Venkatachalam, Associate Professor, Dept. of CSE, GCE Erode.",
    date: "1996 - 2027"
  },
  {
    id: "g2",
    title: "In the Cabin & Mentorship",
    category: "Mentorship",
    imageUrl: "/gv sir 2.jpeg",
    caption: "Dr. G. Venkatachalam sharing guidance and academic insights in his department office.",
    date: "GCE Erode"
  },
  {
    id: "g3",
    title: "Academic Showcase & Teaching",
    category: "Events",
    imageUrl: "/slide3.png",
    caption: "Memorable moments from lectures and academic workshops.",
    date: "Slide 3 Showcase"
  },
  {
    id: "g4",
    title: "Department Celebration",
    category: "Farewell",
    imageUrl: "/slide4.png",
    caption: "Faculty colleagues and students gathering for special honors.",
    date: "Slide 4 Showcase"
  },
  {
    id: "g5",
    title: "Campus Legacy",
    category: "Events",
    imageUrl: "/slide5.png",
    caption: "Empowering future software engineers with ethics and passion.",
    date: "Slide 5 Showcase"
  }
];

export const initialWishes: MessageWish[] = [
  {
    id: "w1",
    author: "CSE Alumni Association",
    role: "Batch of 2004",
    category: "Gratitude",
    content: "Dr. G. Venkatachalam Sir, your classes in Microprocessors and Computer Networks shaped our foundational career concepts. Thank you for 30 years of selfless teaching at GCE Erode!",
    date: "July 2026",
    avatarColor: "from-amber-500 to-red-500",
    reactions: { hearts: 64, claps: 58, stars: 40, toasts: 70 }
  },
  {
    id: "w2",
    author: "Dept. of CSE Faculty",
    role: "GCE Erode",
    category: "Best Wishes",
    content: "Wishing Dr. G. Venkatachalam a glorious, peaceful, and healthy post-retirement life! Your 30-year legacy from 1996 to 2027 will forever be remembered in our department halls.",
    date: "July 2026",
    avatarColor: "from-blue-500 to-indigo-600",
    reactions: { hearts: 92, claps: 85, stars: 50, toasts: 99 }
  }
];
