export default {
  meta: {
    title: 'Xue Yi-Zhan (ShowXD) — Software Engineer',
    description: 'Xue Yi-Zhan (ShowXD) — Software engineer working in Python, focused on backend and systems engineering.',
  },
  profile: {
    name: 'Xue Yi-Zhan',
    location: 'Taiwan',
  },
  nav: {
    'label': 'Main',
    'skip_to_content': 'Skip to content',
    'menu': 'Menu',
    'language_toggle': '中文',
    'switch_language': 'Switch language to Traditional Chinese',
    'principles': 'Principles',
    'work': 'Work',
    'experience': 'Experience',
    'toolbox': 'Toolbox',
    'beyond-code': 'Beyond code',
    'contact': 'Contact',
  },
  hero: {
    taglines: ['Software Engineer', 'Python Engineer', 'Backend & Systems Engineering'],
    bio: `I'm a software engineer working in Python, focused on backend and systems engineering.
  My work covers backend development, real-time video streaming, network communication and device integration,
  server deployment and operations, and automated testing with CI/CD.
  I hold a master's degree in Information Engineering from Feng Chia University.
  In the long term, I'm working toward AI infrastructure and distributed systems.`,
    cta_work: 'View work',
    cta_contact: 'Contact',
  },
  principles: {
    title: 'Engineering principles',
    items: {
      correctness: {
        title: 'Correctness before cleverness',
        description: 'Code that is obviously right is worth more than code that is merely impressive.',
      },
      clarity: {
        title: 'Clarity over complexity',
        description: 'Complexity has to be justified by an actual requirement.',
      },
      evidence: {
        title: 'Evidence over assumptions',
        description: 'Decisions follow measurements, logs and tests rather than guesses.',
      },
      maintainability: {
        title: 'Maintainability over shortcuts',
        description: 'Code is read and changed far more often than it is written.',
      },
    },
  },
  skills: {
    title: 'Toolbox',
    subtitle: 'Tools and technologies I have used in actual work or research.',
    exploring_title: 'Currently Exploring',
    exploring_note: 'Topics I am studying, not yet part of my professional experience.',
    categories: {
      languages: 'Languages',
      backend: 'Backend & Database',
      infrastructure: 'Infrastructure & Systems',
      networking: 'Networking & Streaming',
      testing: 'Testing & DevSecOps',
      ai: 'AI & Machine Learning',
    },
  },
  projects: {
    title: 'Selected work',
    subtitle: 'Selected work from my job, graduate research, and studies.',
    filter_label: 'Filter projects by category',
    view_source: 'Source code',
    view_demo: 'Live demo',
    categories: {
      all: 'All Projects',
      work: 'Work',
      research: 'Research',
      academic: 'Academic',
      personal: 'Personal',
    },
    items: {
      'video-streaming': {
        description: 'Real-time video streaming, network communication, and device integration in my current role. Implementation details are not disclosed to protect confidential information.',
      },
      'ai-programming-education': {
        description: 'My master\'s research: an AI-assisted programming education platform that integrates a self-fine-tuned LLM with prompt engineering and provides an online code editing and execution environment.',
      },
      'neural-network-comparison': {
        description: 'A collaboration with a finance professor comparing neural network models. I was responsible for data cleaning, feature processing, vectorization, and model prediction.',
      },
      'vision-transport': {
        description: 'An undergraduate project: a vision-based obstacle-avoidance delivery system built on Jetson Nano.',
      },
      'smart-security-door': {
        description: 'An undergraduate project: a smart security door built with Arduino and servo motors.',
      },
      'personal-website': {
        description: 'This website: a bilingual (English / Traditional Chinese) personal site built with Vue 3, TypeScript, and UnoCSS, deployed to GitHub Pages with GitHub Actions.',
      },
    },
  },
  experience: {
    title: 'Experience',
    subtitle: 'My professional work and education.',
    types: {
      work: 'Work',
      education: 'Education',
    },
    items: {
      'current-role': {
        role: 'Python Engineer',
        period: 'Present',
        description: [
          'Python software development, and backend system development and maintenance.',
          'Real-time video streaming, network communication, and device integration.',
          'Server deployment and system operations.',
          'Automated testing, CI/CD, and code quality and security scanning.',
        ],
      },
      'masters': {
        role: 'M.S., Information Engineering',
        organization: 'Feng Chia University',
        description: [
          'Research: an AI-assisted programming education platform integrating a self-fine-tuned LLM and prompt engineering, with an online coding and execution environment.',
          'Maintained a professor\'s Django website.',
          'Collaborated with a finance professor on comparing neural network models; responsible for data cleaning, feature processing, vectorization, and model prediction.',
        ],
      },
      'undergraduate': {
        role: 'Undergraduate Studies',
        description: [
          'Studied Python, JavaScript, and algorithm design; self-taught backend development, database design, and server setup.',
          'Took part in on-campus programming contests and the CPE; member of the AI research club.',
          'Third place in a milk yield prediction competition.',
          'Built a vision-based obstacle-avoidance delivery system on Jetson Nano, and a smart security door with Arduino and servo motors.',
        ],
      },
    },
  },
  beyond: {
    title: 'Beyond code',
    subtitle: 'Outside of engineering, my time usually goes to:',
    items: {
      'japanese-music': 'Japanese music',
      'anime': 'Anime',
      'games': 'Games',
      'travel': 'Travel',
    },
  },
  contact: {
    title: 'Contact',
    subtitle: 'The best way to reach me is through GitHub or LinkedIn.',
    external: 'opens in a new tab',
  },
  footer: {
    built_with: 'Built with Vue 3, TypeScript and UnoCSS.',
  },
}
