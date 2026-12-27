export const DEFAULT_PORTFOLIO_DATA = {
  "profile": {
    "name": "ANUROOP DASARI",
    "firstName": "Anuroop",
    "monogram": "Ad.",
    "roleTitle": "Creative developer, designer & builder",
    "metaDescription": "Anuroop — creative developer, designer and builder. Portfolio of selected work, projects and digital experiences.",
    "statusTag": "✳ Strategy · Content · Web",
    "timezone": "Asia/Kolkata",
    "locale": "en-IN",
    "bio": "Hi, I’m Your Anuu. I build weird things, create chaos and develop things for the internet.",
    "exploreCta": "Explore my weridness ↓",
    "avatar": {
      "src": "assets/avatar.jpg",
      "alt": "Glossy 3D avatar portrait",
      "ariaLabel": "Say hello",
      "defaultGreeting": "welcome!",
      "hoverGreeting": "hey, you!",
      "focusGreeting": "say hi!",
      "greetings": [
        "hey, you!",
        "glad you’re here!",
        "let’s make cool stuff.",
        "welcome!"
      ]
    },
    "email": "anurup911@gmail.com",
    "emailSubject": "Project inquiry — Anuroop",
    "browserLabel": "Anuroop / web"
  },
  "navigation": [
    { "label": "¹ Home", "href": "#home" },
    { "label": "² About", "href": "#about" },
    { "label": "³ Works", "href": "#work" },
    { "label": "⁴ Contact", "href": "#contact" }
  ],
  "socials": {
    "linkedin": { "label": "LinkedIn", "url": "https://www.linkedin.com/in/anuroop-dasari-20b8a4328/" },
    "instagram": { "label": "Instagram", "url": "https://www.instagram.com/anuur.up/" },
    "github": { "label": "GitHub", "url": "https://github.com/ANU5565" }
  },
  "heroApps": [
    {
      "id": "instagram",
      "label": "Instagram",
      "iconType": "instagram",
      "href": "https://www.instagram.com/anuur.up/",
      "external": true,
      "style": "instagram"
    },
    {
      "id": "linkedin",
      "label": "LinkedIn",
      "iconType": "text",
      "iconText": "in",
      "href": "https://www.linkedin.com/in/anuroop-dasari-20b8a4328/",
      "external": true,
      "style": "linkedin"
    },
    {
      "id": "work",
      "label": "Selected work",
      "iconType": "text",
      "iconText": "✳",
      "href": "#work",
      "external": false,
      "style": "work"
    },
    {
      "id": "creator",
      "label": "Curosity & chaos",
      "iconType": "text",
      "iconText": "▷",
      "href": "#Curosity",
      "external": false,
      "style": "creator"
    },
    {
      "id": "experience",
      "label": "Experience",
      "iconType": "monogram",
      "href": "#about",
      "external": false,
      "style": "experience"
    },
    {
      "id": "strategy",
      "label": "Things I build",
      "iconType": "text",
      "iconText": "</>",
      "href": "#build",
      "external": false,
      "style": "strategy"
    }
  ],
  "identityStrip": [
    { "title": "01 / Strategize", "subtitle": "Find the story worth telling." },
    { "title": "02 / Create", "subtitle": "Make ideas worth sharing." },
    { "title": "03 / Build", "subtitle": "Bring ideas to the web." }
  ],
  "workSection": {
    "eyebrow": "01 / Portfolio",
    "headingPlain": "Selected work",
    "headingItalic": "and ideas.",
    "filters": [
      { "id": "all", "label": "All" },
      { "id": "strategy", "label": "Strategy" },
      { "id": "creator", "label": "Creator" }
    ],
    "note": "Project visuals are editorial illustrations, not client screenshots. Replace these with your own projects in data/portfolio.json or /admin.html."
  },
  "projects": [
    {
      "id": "project-1",
      "anchorId": "",
      "kind": "strategy",
      "theme": "cream",
      "mockupType": "paper",
      "artLabel": "01 / PROJECT ONE",
      "mockupEyebrow": "FEATURED PROJECT",
      "mockupHeadline": "Build something\npeople remember.",
      "mockupFooter": "Idea → design → launch",
      "floatNote": "✳ Design & code",
      "conceptLabel": "Concept illustration",
      "meta": "01 / Web / Full-stack",
      "year": "2026",
      "title": "Your first flagship project",
      "tagline": "Clear problem, clean solution.",
      "description": "Describe what you built, who it was for, and why it matters. Update this right inside data/portfolio.json or via /admin.html.",
      "contribution": "Architecture, UI design, frontend development and backend API.",
      "liveUrl": "",
      "repoUrl": "https://github.com/your-handle/project-one"
    },
    {
      "id": "project-2",
      "anchorId": "",
      "kind": "strategy",
      "theme": "sage",
      "mockupType": "board",
      "artLabel": "02 / PROJECT SYSTEM",
      "mockupEyebrow": "WORKFLOW PIPELINE",
      "boardItems": ["Research", "Ideas", "Draft", "Publish", "Review", "Refine"],
      "floatNote": "From ideas to execution",
      "conceptLabel": "Concept illustration",
      "meta": "02 / System / Workflow",
      "year": "2026",
      "title": "Your second project",
      "tagline": "Different problems, sharp execution.",
      "description": "Summarize the workflow, tools or stack you used to ship this project and any results or metrics you want to highlight.",
      "contribution": "System planning, implementation, testing and performance tuning.",
      "liveUrl": "",
      "repoUrl": "https://github.com/your-handle/project-two"
    },
    {
      "id": "project-3",
      "anchorId": "",
      "kind": "strategy",
      "theme": "lilac",
      "mockupType": "tags",
      "artLabel": "03 / BRAND LAB",
      "mockupEyebrow": "CORE HIGHLIGHTS",
      "mockupHeadline": "Find your\n<i>distinct voice.</i>",
      "tags": ["Frontend", "Backend", "Design"],
      "floatNote": "◎ Research → direction",
      "conceptLabel": "Concept illustration",
      "meta": "03 / Product / UI",
      "year": "2026",
      "title": "Your third project",
      "tagline": "Crafted with intention.",
      "description": "Explain the core technical challenge, design decisions, and what you learned while building this project.",
      "contribution": "Product thinking, component architecture and interactive prototyping.",
      "liveUrl": "",
      "repoUrl": "https://github.com/your-handle/project-three"
    },
    {
      "id": "project-4",
      "anchorId": "creator",
      "kind": "creator",
      "theme": "peach",
      "mockupType": "phone",
      "artLabel": "04 / CREATOR STUDIO",
      "mockupEyebrow": "THE TECH EDIT",
      "mockupHeadline": "Wait.\nHow does\nthat work?",
      "mockupFooter": "HOOK / STORY / TAKEAWAY",
      "floatNote": "Short-form storytelling ↗",
      "conceptLabel": "Concept illustration",
      "meta": "04 / Creator / Short-form",
      "year": "2026",
      "title": "AI & tech storytelling",
      "tagline": "Tech, without the jargon.",
      "description": "Share your content projects, video series, open-source experiments, or creative collaborations here.",
      "contribution": "Research, hooks, scripts, prototypes and creator-led storytelling.",
      "liveUrl": "",
      "repoUrl": ""
    }
  ],
  "aboutSection": {
    "eyebrow": "02 / About",
    "headingPlain": "I like making complicated things",
    "headingItalic": "click.",
    "paragraphs": [
      "I’m a developer and creator with a computer science background. I work where design, storytelling and engineering meet.",
      "I enjoy turning a rough idea into a clean, fast product people can actually use — from interactive frontends to reliable backends."
    ],
    "panelEyebrow": "Experience",
    "entries": [
      {
        "title": "Your Role / Company",
        "description": "Summarize your main responsibilities, tools, projects and impact here."
      },
      {
        "title": "Independent creator",
        "description": "Personal builds, open-source projects, writing or technical experiments."
      },
      {
        "title": "Education",
        "description": "Your Degree / University — year."
      }
    ]
  },
  "servicesSection": {
    "eyebrow": "03 / Collaborate",
    "heading": "What I can help with.",
    "ctaLabel": "Discuss your project ↗",
    "items": [
      {
        "code": "/01",
        "icon": "◎",
        "title": "Brand strategy",
        "flow": "Audience → positioning → messaging",
        "description": "Positioning, audience insights and a clear direction you can put to work."
      },
      {
        "code": "/02",
        "icon": "✳",
        "title": "Personal branding",
        "flow": "Identity → voice → authority",
        "description": "Personal positioning, visual identity, content pillars and portfolio storytelling."
      },
      {
        "code": "/03",
        "icon": "✎",
        "title": "Content & writing",
        "flow": "Ideas → words → publishing",
        "description": "Technical posts, documentation, scripts and editorial content tailored to your voice."
      },
      {
        "code": "/04",
        "icon": "▷",
        "title": "Creator collaborations",
        "flow": "Hook → story → attention",
        "description": "Short-form scripts, product demos and creator-led concepts."
      },
      {
        "code": "/05",
        "icon": "⌘",
        "title": "Website development",
        "flow": "Concept → design → build",
        "description": "Responsive portfolios, landing pages and full-stack web apps with interactive details."
      }
    ]
  },
  "buildSection": {
    "eyebrow": "04 / Beyond content",
    "headingPlain": "Things I",
    "headingItalic": "build.",
    "intro": "Sometimes the best way to explain an idea is to make it work.",
    "cards": [
      {
        "type": "browser",
        "title": "Websites & digital experiences",
        "browserHeadline": "Ideas, meet the internet.",
        "description": "Responsive portfolios, landing pages and interactive web experiences that connect design with a clear purpose.",
        "ctaLabel": "Discuss a website project ↗",
        "ctaHref": ""
      },
      {
        "type": "lab",
        "title": "Tech & creative experiments",
        "symbol": "</>",
        "note": "think · test · build",
        "description": "I explore AI tools, coding and creative ways to solve everyday problems. I like experimenting with how technology can make ideas more useful and engaging.",
        "ctaLabel": "",
        "ctaHref": ""
      }
    ]
  },
  "processSection": {
    "eyebrow": "05 / How I work",
    "headingPlain": "Curiosity comes",
    "headingItalic": "first.",
    "steps": [
      {
        "label": "01 / Understand",
        "title": "Ask better questions.",
        "description": "Understand the audience, the problem and what success should look like."
      },
      {
        "label": "02 / Shape",
        "title": "Find the right direction.",
        "description": "Research, explore ideas and choose a message or architecture that fits."
      },
      {
        "label": "03 / Make",
        "title": "Bring it to life.",
        "description": "Write, design or develop the work with attention to the details."
      },
      {
        "label": "04 / Refine",
        "title": "Keep making it better.",
        "description": "Use feedback and performance insights to improve the next iteration."
      }
    ]
  },
  "contactSection": {
    "eyebrow": "06 / Say hello",
    "headingPlain": "Have something interesting",
    "headingItalic": "in mind?",
    "description": "Tell me what you’re building, what you want to say, or what you need help figuring out. We can start with an idea and take it from there.",
    "gmailLabel": "Compose in Gmail ↗",
    "formToggleLabel": "Send a message directly ↓"
  }
}
;
