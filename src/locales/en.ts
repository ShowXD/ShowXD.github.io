export default {
  lang: 'EN',
  profile: {
    name: 'Xue Yi-Zhan',
    location: 'Taiwan',
  },
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
  },
  hero: {
    greeting: 'Hi, I\'m',
    taglines: ['Software Engineer', 'Python Engineer', 'Backend & Systems Engineering'],
    bio: `I'm a software engineer working in Python, focused on backend and systems engineering.
  My work covers backend development, real-time video streaming, network communication and device integration,
  server deployment and operations, and automated testing with CI/CD.
  I hold a master's degree in Information Engineering from Feng Chia University.
  In the long term, I'm working toward AI infrastructure and distributed systems.`,
    cta_work: 'View My Work',
    cta_contact: 'Contact Me',
  },
  about: {
    title: 'About Me',
    subtitle: 'A brief introduction to who I am and what I do.',
    who_am_i: 'Who am I?',
  },
  skills: {
    title: 'Skills',
    subtitle: 'Tools and technologies I have used in actual work or research.',
    exploring_title: 'Currently Exploring',
    exploring_note: 'Topics I am studying, not yet part of my professional experience.',
    categories: {
      all: 'All',
      languages: 'Languages',
      backend: 'Backend & Database',
      infrastructure: 'Infrastructure & Systems',
      networking: 'Networking & Streaming',
      testing: 'Testing & DevSecOps',
      ai: 'AI & Machine Learning',
    },
  },
  projects: {
    title: 'Projects',
    subtitle: 'Selected work from my job, graduate research, and studies.',
    view_source: 'View source code',
    view_demo: 'View live demo',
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
  contact: {
    title: 'Get In Touch',
    subtitle: 'Feel free to reach out.',
    info_text: 'You can find me on GitHub and LinkedIn.',
    location_label: 'Location',
    find_me_on: 'Find me on',
    form: {
      title: 'Send a Message',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      name_placeholder: 'John Doe',
      email_placeholder: 'john@example.com',
      message_placeholder: 'Your message...',
      submit: 'Send Message',
      submitting: 'Sending...',
      success: 'Message sent! I\'ll get back to you soon.',
      error: 'Something went wrong. Please reach out via GitHub or LinkedIn.',
      err_name: 'Name is required.',
      err_email: 'A valid email is required.',
      err_message: 'Message must be at least 10 characters.',
    },
  },
  footer: {
    built_with: 'Built with Vue 3, UnoCSS &',
  },
}
