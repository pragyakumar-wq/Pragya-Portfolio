// =========================================================================
    // EASY CUSTOMIZATION CONFIG — Update your links, email, and details here!
    // =========================================================================
    const PORTFOLIO_CONFIG = {
      name: 'Pragya Kumar',
      email: 'pragya.kumar@example.com', // Replace with your real email
      whatsappNumber: '910000000000',    // Replace with your WhatsApp number (with country code, no +)
      githubUrl: 'https://github.com/pragyakumar-wq',
      linkedinUrl: 'https://linkedin.com', // Replace with your LinkedIn profile URL
      xUrl: 'https://x.com',               // Replace with your X/Twitter profile URL
      resumeUrl: '',                       // Add Google Drive / PDF resume link when ready
    };

    // =========================================================================
    // PROJECTS DATA (Grounded in your real shipped projects)
    // =========================================================================
    const PROJECTS = [
      {
        id: 'lnjpit-connect',
        title: 'LNJPIT Connect App',
        metric: 'RAG',
        metricLabel: 'Syllabus-Grounded AI',
        tagline: 'Campus companion + LNJPIT AI study assistant',
        description: 'Mobile-first dark-mode campus hub with Firestore per-user sync and a Gemini RAG study assistant indexed on the 32-page B.Tech Sem-1 syllabus with KaTeX math.',
        tags: ['JavaScript', 'Firebase', 'Gemini AI', 'RAG'],
        accent: '#19C982',
        liveUrl: 'https://pragyakumar-wq.github.io/LNJPIT_Connect_App/',
        repoUrl: 'https://github.com/pragyakumar-wq/LNJPIT_Connect_App',
        mockupType: 'ai-chat',
      },
      {
        id: 'krishimitra-ai',
        title: 'KrishiMitra AI',
        metric: '2x',
        metricLabel: 'Bilingual HI / EN',
        tagline: 'Smart technology for smarter farmers',
        description: 'Hackathon prototype offering bilingual Hindi/English crop dashboards, live weather advisory, irrigation planner, disease awareness, and verified .gov.in farmer schemes.',
        tags: ['HTML/CSS', 'JavaScript', 'AI Assistant', 'Bilingual UI'],
        accent: '#f59e0b',
        liveUrl: '',
        repoUrl: 'https://github.com/pragyakumar-wq',
        mockupType: 'agri-dash',
      },
      {
        id: 'lnjpit-timetable',
        title: 'LNJPIT Timetable',
        metric: 'APK',
        metricLabel: 'Web + Android App',
        tagline: 'Instant daily class schedule for batchmates',
        description: 'Fast, zero-clutter college timetable web app packaged and shared as an Android APK so classmates can check lectures, rooms, and subjects in one tap.',
        tags: ['HTML/CSS', 'JavaScript', 'GitHub Pages', 'Android APK'],
        accent: '#ff4d3d',
        liveUrl: 'https://pragyakumar-wq.github.io/LNJPIT_Timetable/',
        repoUrl: 'https://github.com/pragyakumar-wq/LNJPIT_Timetable',
        mockupType: 'timetable',
      },
      {
        id: 'dayflow',
        title: 'DayFlow Productivity',
        metric: '25m',
        metricLabel: 'Deep Focus Engine',
        tagline: 'Minimalist focus timer & daily task tracker',
        description: 'Distraction-free study companion combining Pomodoro focus sessions, task streaks, and clean high-contrast dark cards built for exam and coding discipline.',
        tags: ['React JS', 'JavaScript', 'Tailwind CSS', 'LocalStorage'],
        accent: '#3b82f6',
        liveUrl: 'https://pragyakumar-wq.github.io/DayFlow-Productivity-App/',
        repoUrl: 'https://github.com/pragyakumar-wq/DayFlow-Productivity-App',
        mockupType: 'timer',
      },
      {
        id: 'greencampus-ai',
        title: 'GreenCampus AI',
        metric: 'Live',
        metricLabel: 'Sustainability Hub',
        tagline: 'Campus electricity & waste analytics',
        description: 'Interactive sustainability dashboard tracking building-wise energy usage, waste management metrics, eco-reports, and actionable energy-saving suggestions.',
        tags: ['JavaScript', 'Charts', 'Dark UI', 'Hackathon'],
        accent: '#10b981',
        liveUrl: '',
        repoUrl: 'https://github.com/pragyakumar-wq',
        mockupType: 'eco-chart',
      },
    ];

    const SKILLS = [
      {
        title: 'Frontend & UI',
        desc: 'Responsive, mobile-first dark interfaces with crisp typography and smooth micro-interactions.',
        tags: ['HTML/CSS', 'JavaScript', 'React JS', 'Tailwind CSS'],
      },
      {
        title: 'Programming & Core CS',
        desc: 'Building strong algorithmic foundations and visual scripts alongside B.Tech Mathematics & Computing.',
        tags: ['C++', 'Python', 'Matplotlib', 'DSA'],
      },
      {
        title: 'Backend & Deployment',
        desc: 'Real-time cloud sync, security rules, and fast static/serverless deployments.',
        tags: ['Firebase', 'Firestore', 'GitHub Pages', 'Vercel'],
      },
      {
        title: 'AI & LLM Prototyping',
        desc: 'Hands-on experience with system prompts, RAG pipelines, and domain-specific AI assistants.',
        tags: ['Gemini AI', 'RAG', 'AI Assistant', 'Prompting'],
      },
      {
        title: 'Campus & Product Shipping',
        desc: 'Turning student pain points into live web portals and installable Android APKs.',
        tags: ['Android APK', 'LocalStorage', 'Charts', 'Hackathon'],
      },
      {
        title: 'Design Craft',
        desc: 'Minimalist bento grids, high-contrast palettes, and bilingual Hindi/English accessibility.',
        tags: ['Dark UI', 'Bilingual UI', 'Bento Cards', 'UX Flow'],
      },
    ];
