export const aboutData = {
  metaDescription:
    "Raj Verma (iammrverma) is a full stack developer with 2+ years of React and Node.js experience, building lending and HR software for web and mobile.",

  quote: "Building The Tools Teams Work In",

  bio: [
    "Hi, I'm Raj Verma, known online as iammrverma. I'm a full stack developer with 2+ years of React and Node.js experience, currently at Girdhar Finlease, an RBI-registered lender.",
    "I work across the whole product: web apps in React and Next.js, mobile apps in React Native, and the Node.js and PostgreSQL services behind them. Most of what I build is used by teams at work, from HR and support to lending.",
    "Outside work I build my own tools, including Stateful API, a mock backend that remembers the data you send it.",
  ],

  highlights: [
    { label: "Currently", value: "Software Developer at Girdhar Finlease" },
    { label: "Experience", value: "2+ years" },
    { label: "Focus", value: "Lending and HR software" },
  ],

  skills: [
    {
      group: "Languages",
      items: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
    },
    {
      group: "Backend",
      items: ["Node.js", "Express", "PostgreSQL", "REST", "WebSockets", "SSE", "JWT auth", "Zod", "Swagger"],
    },
    {
      group: "Frontend",
      items: ["React", "Next.js", "TanStack Query/Table", "Zustand", "Tailwind CSS", "shadcn/ui", "MUI"],
    },
    {
      group: "Mobile & cloud",
      items: ["React Native", "Expo (EAS)", "AWS S3/SES", "Firebase FCM", "Nginx", "Linux"],
    },
    {
      group: "Testing & tools",
      items: ["Vitest", "Jest", "Playwright", "k6", "GitHub Actions", "Git", "Claude Code"],
    },
  ],

  workDetails: [
    {
      position: "Software Developer",
      company: "Girdhar Finlease",
      time: "April 2025 - Present",
      work: "Full stack development across the company's software: an HR and attendance platform, a lending CRM, customer support chat, a task and release tracker, and its lending websites.",
    },

    {
      position: "IT Executive",
      company: "3T Logistics",
      link: "https://3tl.in",
      time: "August 2024 - February 2025",
      address: "Gurugram, Haryana - 122001 India",
      work: "Built a role-based employee management system for onboarding, payroll, reimbursements and leave, with HR dashboards, using React, Node.js, Express, MongoDB and SQL.",
    },

    {
      position: "Frontend Developer | Intern",
      company: "Webmistry",
      link: "https://askwebmistry.com",
      time: "June 2023 - July 2023",
      address: "Remote",
      work: "Worked as a junior front-end developer, converting designs into code. Collaborated with a creative team to enhance designs through innovative thinking and effective implementation. Designed and developed a user-centric landing page for the company.",
    },
  ],

  tools: [
    {
      name: "ui-refresh",
      type: "Claude plugin",
      description:
        "Restyles an existing app. It rebuilds two or three of your own screens in four different styles, so you can compare them side by side and pick one.",
      image: {
        src: "/images/tools/ui-refresh.png",
        alt: "ui-refresh showing one demo dashboard in four styles side by side",
        width: 3380,
        height: 2040,
      },
      link: "https://github.com/iammrverma/ui-refresh",
      linkText: "View on GitHub",
    },
    {
      name: "file-previewer",
      type: "npm package",
      description:
        "A React modal for previewing images, video, audio and PDF files.",
      link: "https://www.npmjs.com/package/@iammrverma/file-previewer",
      linkText: "View on npm",
    },
  ],

  achievements: [
    {
      name: "Conference paper",
      type: "NCFCTSD 2024",
      description:
        "Co-authored a research paper, “Quantum Computers: Applications, Limitations and Threats”, with Tannu Priya and presented it at the National Conference on Future Computing Technologies for Sustainable Development on 21 March 2024. There I met Dr. Nasib Singh Gill, a computer science professor at Maharshi Dayanand University whose textbooks we studied in college.",
      image: {
        src: "/images/about/conference.jpg",
        alt: "Dr. Nasib Singh Gill and Raj Verma at the conference",
        width: 465,
        height: 400,
      },
      imageBeside: true,
    },
    {
      name: "Three first places",
      type: "DPG Degree College",
      description:
        "Won the college's startup idea competition, then won both the startup pitch and the IT quiz at its Infinity 1 hackathon in March 2024.",
    },
  ],

  designWork: [
    {
      name: "Business card",
      type: "Personal branding",
      description:
        "I designed my own business card, from the layout and colours to the type.",
      image: {
        src: "/images/about/business-card.png",
        alt: "Front of Raj Verma's purple business card, with his photo, name and iammrverma.com",
        width: 500,
        height: 692,
      },
      imageBeside: true,
    },
  ],

  educationDetails: [
    {
      type: "Bachelor of Computer Applications",
      time: "2021 - 2024",
      place: "Maharshi Dayanand University",
      info: "Relevant courses included Data Structures and Algorithms, Computer Systems Engineering, and Web Technologies.",
    },
  ],
};

export const featuredProject = {
  title: "Stateful API",
  summary:
    "A mock backend that remembers. Upload an OpenAPI spec and get working endpoints that store what you send them, so you can build the whole frontend before the real API exists.",
  points: [
    "Create, read, update and delete real records",
    "Requests are checked against your own schemas",
    "Filtering, sorting and pagination included",
    "Free during the beta, with a demo you can try without signing up",
  ],
  link: "https://statefulapi.in",
};

export const saasData = [
  {
    title: "Browse Mate",
    summary:
      "Transform your browser into a personalized masterpiece with Browse Mate! Say goodbye to boring start pages and hello to endless customization. With zero cost and zero data tracking, you can enjoy a secure, stylish, and clutter-free browsing experience tailored to your unique taste. Elevate your productivity and make every click a delight—because your browser should be as unique as you are.",
    image: require("./images/soon.gif").default,
    link: null,
    tags: ["Desktop Only", "Zero Cost", "Zero Data Tracking"],
  },
];
export const projectsData = [
  {
    title: "Rajvi",
    summary:
      "Modern website for a digital agency offering services such as web development, web design, video editing, graphics designing, and digital marketing.",
    link: "https://iammrverma.github.io/Rajvi",
    images: [
      require("./images/projects/rajvi/img1.gif").default,
      require("./images/projects/rajvi/img2.png").default,
      require("./images/projects/rajvi/img3.png").default,
    ],
    githubLink: "https://github.com/iammrverma/Rajvi",
    skills: ["React.js", "Hash Router", "MUI"],
  },
  {
    title: "Airbnb",
    summary:
      "Platform allowing users to search for and book properties, featuring property listings, user authentication, comments, and ratings, similar to Airbnb.",
    link: "https://airbnb-3m2g.onrender.com/listings",
    images: [
      require("./images/projects/airbnb/img1.png").default,
      require("./images/projects/airbnb/img2.png").default,
      require("./images/projects/airbnb/img3.png").default,
    ],
    githubLink: "https://github.com/iammrverma/Airbnb",
    skills: ["MongoDB", "Node.js", "Express.js"],
  },
  {
    title: "Insights On Accounts",
    summary:
      "Full-stack web application with role-based access control, designed to streamline operations for the accounts team, finance team, and CFO. Features separate interfaces for managing daily entries and a consolidated analytical dashboard for the CFO to generate custom insights.",
    images: [
      require("./images/projects/ioa/img1.png").default,
      require("./images/projects/ioa/img2.png").default,
    ],
    githubLink: "https://github.com/iammrverma/demoMatched",
    skills: ["SQL", "Node.js", "Express.js", "Bootstrap"],
  },
  {
    title: "Task Manager",
    summary:
      "TaskTracker is a simple and intuitive task manager application built using HTML, CSS, JavaScript, React, and Bootstrap. It allows users to easily add, manage, and track their tasks.",
    link: "https://iammrverma-tasktracker.netlify.app/",
    images: [
      require("./images/projects/taskmanager/img1.png").default,
      require("./images/projects/taskmanager/img2.png").default,
      require("./images/projects/taskmanager/img3.png").default,
    ],
    githubLink: "https://github.com/iammrverma/Task-Tracker",
    skills: ["React.js", "HTML", "CSS"],
  },
  {
    title: "Python Library",
    summary:
      "Developed a Python library focused on a custom graph called Petersen. This library is a part of Python's graph libraries and is currently under development.",
    images: [
      require("./images/projects/petersen/img1.png").default,
      require("./images/projects/petersen/img2.png").default,
      require("./images/projects/petersen/img3.png").default,
      require("./images/projects/petersen/img4.png").default,
    ],
    githubLink: "https://github.com/iammrverma/Petersen",
    skills: ["Python", "Matplotlib", "NetworkX"],
  },
];
