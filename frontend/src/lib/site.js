// Content for the public marketing site: navigation, footer and every branded page.
// Plain English, Title Case headings, no dashes, no emojis, no company names.

export const COMPANY = {
  name: "Moonwalker AI",
  product: "Programmers Heaven",
  tagline: "A Moonwalker AI product",
  stage: "Beta",
};

// ---------------------------------------------------------------- practice tools

export const PRACTICE = [
  {
    slug: "coding-problems", title: "Coding Problems", menu: "Coding Problems", app: "/dsa",
    tagline: "Solve real problems against hidden tests, the way screening tests score you.",
    intro: "Over two hundred problems grouped by pattern, from your first loop to graph search and dynamic programming. Every submission runs against visible and hidden tests, so you learn to think about edge cases before the clock runs out.",
    stat: ["218", "coding problems"],
    points: [
      ["Hidden Tests", "Each problem has tests you cannot see, just like a real online assessment."],
      ["Hints That Never Spoil", "Three levels of hints point you the right way without handing over the answer."],
      ["Code Review", "After you pass, get a review of your code the way a senior engineer would write it."],
      ["Five Languages", "Run Python, JavaScript, Java, C++ and Go in the browser."],
      ["Grouped by Pattern", "Two pointers, sliding window, graphs and more, so you see how problems connect."],
      ["Solve Again From Memory","Your plan brings old problems back weeks later so the patterns stick."],
    ],
    steps: ["Pick a problem from your plan or by pattern", "Write and run your code against the visible tests", "Submit to the hidden tests and read the review"],
    faq: [
      ["Do I need to install anything?", "No. The editor, test runner and every language run in your browser."],
      ["What if I get stuck?", "Ask for a hint. The first one is a nudge, the third one is close to a full plan, and none of them write the code for you."],
      ["Are problems sorted by difficulty?", "Yes. Each one is Easy, Medium, Hard or Expert, and beginners start with warm up problems."],
    ],
  },
  {
    slug: "voice-interviews", title: "Voice Interviews", menu: "Voice Interviews", app: "/interview",
    tagline: "Answer out loud and get a full report on every answer.",
    intro: "Talk with an interviewer who listens, asks follow up questions and pushes on weak answers. When the interview ends you get a score for every answer, what was strong, what was missing and exactly what to practise next.",
    stat: ["8", "interview formats"],
    points: [
      ["Real Conversation", "Speak your answers. The interviewer replies by voice and reacts to what you said."],
      ["Every Round Covered", "Technical, live coding, system design, English, behaviour, panel and pair programming."],
      ["Honest Scoring", "Graded like a strict hiring panel, with a clear pass mark."],
      ["Answer by Answer Feedback", "See where each answer lost points and how a stronger answer would sound."],
      ["Replay", "Listen back to the full interview and read the transcript."],
      ["Integrity Checks", "Camera and tab checks keep practice honest, the way real interviews do."],
    ],
    steps: ["Choose a format and your role", "Talk through the interview at your own pace", "Read your report and practise the weak spots"],
    faq: [
      ["Do I need a camera?", "A microphone is enough for most formats. Live coding and panel rounds work best with a camera."],
      ["Can I type instead of speaking?", "Yes, you can type any answer, but speaking is the best practice for real calls."],
      ["How long is an interview?", "Between 12 and 40 minutes, depending on the format."],
    ],
  },
  {
    slug: "timed-tests", title: "Timed Tests", menu: "Timed Tests", app: "/tests",
    tagline: "Sit proctored tests under a real clock.",
    intro: "Multiple choice questions and coding problems under a strict time limit, with camera and tab checks switched on. You finish with a score, an integrity report and a clear list of what to study.",
    stat: ["20", "timed tests"],
    points: [
      ["A Real Clock", "The timer keeps running, so you learn to pace yourself."],
      ["Proctoring", "Face detection and tab switch checks, so practice feels like the real thing."],
      ["Mixed Formats", "Language questions, algorithm problems and judgement questions in one test."],
      ["Pass Marks", "Every test has a pass mark, so you know where you stand."],
      ["Integrity Report", "See exactly what the proctoring noticed during your attempt."],
      ["Retake Anytime", "Take a test again once you have studied the gaps."],
    ],
    steps: ["Pick a test for your stack and level", "Finish it before the clock runs out", "Read your score and integrity report"],
    faq: [
      ["Why is the camera on?", "Real screening tests watch for help from outside. Practising with the camera on makes the real one feel normal."],
      ["What happens if I switch tabs?", "It is recorded in your integrity report, exactly as a real proctored test would record it."],
      ["Can I pause a test?", "No. Like a real test, the clock keeps going once you start."],
    ],
  },
  {
    slug: "take-home-projects", title: "Take Home Projects", menu: "Take Home Projects", app: "/projects",
    tagline: "Build a real project and get the review a hiring manager would write.",
    intro: "Forty realistic projects across backend, frontend, full stack, mobile, data and DevOps. Build it, push the repository, and get a detailed review of structure, tests, documentation and commit history against a clear rubric.",
    stat: ["40", "projects"],
    points: [
      ["Real Briefs", "Each project reads like a brief a hiring team would send."],
      ["Repository Review", "Submit a GitHub link and get reviewed on code, tests, README and commits."],
      ["Clear Rubric", "Know exactly what reviewers look for before you start."],
      ["Every Level", "From basic to expert, sized from a few hours to a few days."],
      ["Every Stack", "Backend, frontend, full stack, mobile, data and DevOps."],
      ["Fix and Resubmit", "Improve your work and submit again to raise your score."],
    ],
    steps: ["Choose a project for your role and level", "Build it and push the repository", "Submit the link and read your review"],
    faq: [
      ["Which languages can I use?", "Any language the brief allows. Most projects suggest a stack but accept others."],
      ["Does my repository need to be public?", "Yes, the reviewer needs to read it. You can make it private again after your review."],
      ["How long does a review take?", "Usually a few minutes."],
    ],
  },
  {
    slug: "study-plan", title: "Daily Study Plan", menu: "Daily Study Plan", app: "/coach",
    tagline: "A plan for every day, shaped by your level and your hours.",
    intro: "Tell us your experience, your goal and how many hours you have. You get a plan for every day, up to a year long. Beginners start with the basics. Experienced developers go straight to hard problems, system design and interviews.",
    stat: ["52", "weeks at most"],
    points: [
      ["Built for Your Level", "New to programming, junior, mid level or senior, each gets a different plan."],
      ["Up to a Year", "Plans can run from two weeks to a full year."],
      ["Start When You Want", "Begin today, tomorrow or next Monday."],
      ["Updates Itself", "Tasks tick themselves off as you finish the work."],
      ["Balanced Days", "Lessons, problems, questions and interviews, spread evenly through the week."],
      ["A Weekly Note", "A short note each week on how you are doing and what to focus on."],
    ],
    steps: ["Answer four short questions", "Get your plan for every day", "Follow it and watch your readiness grow"],
    faq: [
      ["What if I am a complete beginner?", "Choose New to programming. Your first weeks cover the basics before any interview practice."],
      ["Can I change my plan?", "Yes, make a new plan at any time and your progress carries over."],
      ["How many hours do I need?", "Plans start at three hours a week."],
    ],
  },
  {
    slug: "mind-training", title: "Mind Training", menu: "Mind Training", app: "/mind",
    tagline: "Train the memory, focus and calm that interviews demand.",
    intro: "Short drills for working memory, focus, logic and speed, plus tools for interview nerves: guided breathing, a daily check in, mindset lessons, a habit tracker and a focus timer.",
    stat: ["8", "adaptive drills"],
    points: [
      ["Memory Drills", "Hold sequences and variable values in your head, the way tracing code demands."],
      ["Logic and Speed", "Predict code output, find patterns, estimate system sizes and do quick maths."],
      ["Adaptive Levels", "Every drill gets harder as you improve and easier when you struggle."],
      ["Breathing and Check Ins", "Calm your nerves before a call and track how you feel."],
      ["Mindset Lessons", "Short lessons on blanking out, rejection, time pressure and more."],
      ["Habits and Focus", "Track daily habits and log deep work with a focus timer."],
    ],
    steps: ["Pick a drill or a calm tool", "Practise for a few minutes a day", "Watch your levels and streak grow"],
    faq: [
      ["How long is a drill?", "Between three and ten minutes."],
      ["Does it count toward my plan?", "Yes. Your plan adds a short mind task each day and ticks it off when you do one."],
      ["Is this medical advice?", "No. These are focus exercises, not medical advice."],
    ],
  },
  {
    slug: "question-bank", title: "Question Bank", menu: "Question Bank", app: "/questions",
    tagline: "Hundreds of interview questions with clear explanations.",
    intro: "Over nine hundred questions across languages, frameworks, databases, system design and behaviour, each with an explanation of the right answer.",
    stat: ["905", "questions"],
    points: [
      ["Every Topic", "Languages, frameworks, databases, networks, security, system design and more."],
      ["Explained Answers", "Every answer comes with a short, plain explanation."],
      ["By Level", "Filter from basic to advanced."],
      ["Written Answers Graded", "Open questions are graded with specific feedback."],
      ["Track Progress", "See which topics you know and which need work."],
      ["Flashcards", "Turn any question into a flashcard for spaced review."],
    ],
    steps: ["Pick a topic and level", "Answer and read the explanation", "Save the hard ones as flashcards"],
    faq: [
      ["Are questions multiple choice?", "Most are, and some ask for a written answer that is graded for you."],
      ["Which topics are covered?", "Over twenty topics, from Python and React to SQL, security and system design."],
      ["Can beginners use it?", "Yes. Start with the Programming Basics topic at the Basic level."],
    ],
  },
  {
    slug: "flashcards", title: "Flashcards", menu: "Flashcards", app: "/flashcards",
    tagline: "Spaced review so what you learn stays learned.",
    intro: "Review cards at the right moment so facts move into long term memory. Make your own or save any question you got wrong.",
    stat: ["10", "minutes a day"],
    points: [
      ["Spaced Review", "Cards come back just before you would forget them."],
      ["Make Your Own", "Write cards for anything you want to remember."],
      ["Save From Questions", "Turn missed questions into cards in one click."],
      ["Daily Queue", "A short queue every day keeps review quick."],
      ["Review Streak", "Keep a streak going to build the habit."],
      ["Part of Your Plan", "Your plan adds review time each day."],
    ],
    steps: ["Add cards or save missed questions", "Review your daily queue", "Rate each card and let the schedule adapt"],
    faq: [
      ["How many cards a day?", "Usually ten to thirty, depending on how many you add."],
      ["Can I edit cards?", "Yes, at any time."],
      ["Do cards sync between devices?", "Yes, they are saved to your account."],
    ],
  },
  {
    slug: "library", title: "Reading Library", menu: "Reading Library", app: "/books",
    tagline: "Read technical books inside the app.",
    intro: "A library of books you can read in the browser, picking up exactly where you left off on any device.",
    stat: ["PDF", "and EPUB"],
    points: [
      ["Read in the Browser", "No downloads or extra apps."],
      ["Remembers Your Place", "Open a book and continue from the last page you read."],
      ["PDF and EPUB", "Both formats work with a clean reader."],
      ["Organised by Topic", "Browse by category to find the next book."],
      ["Works on Phones", "Read on a phone, tablet or laptop."],
      ["Added by Our Team", "New books are added as the library grows."],
    ],
    steps: ["Browse the library", "Open a book and start reading", "Come back any time and continue"],
    faq: [
      ["Can I download books?", "Books are read inside the app."],
      ["Who adds the books?", "Our team adds books to the library."],
      ["Does it work offline?", "You need a connection to open a book."],
    ],
  },
];

// ---------------------------------------------------------------- interview formats

export const INTERVIEWS = [
  { slug: "technical", title: "Technical Interview", minutes: 25, tagline: "Concepts, past projects and trade offs, with sharp follow ups.",
    intro: "A demanding senior engineer screen. Expect deep questions on your core technologies, one past project in detail, a production incident and a trade off you have to defend.",
    covers: ["Core concepts of your stack", "A past project in depth", "Debugging a production incident", "Trade offs and their costs", "How you test and ship"],
    tips: ["Answer with a real example every time", "Say what you would measure before you guess", "Admit what you do not know, then reason from what you do"] },
  { slug: "live-coding", title: "Live Coding", minutes: 35, tagline: "Solve a problem live while the interviewer watches your code.",
    intro: "Share your screen and solve a problem while the interviewer watches, asks about your approach and pushes on edge cases, just like a real one to one round.",
    covers: ["Clarifying the problem", "Stating a brute force first", "Writing clean code under watch", "Testing with your own examples", "Talking through complexity"],
    tips: ["Think out loud, silence costs you", "Agree the approach before you code", "Test your code by walking through an example"] },
  { slug: "system-design", title: "System Design", minutes: 30, tagline: "Design a system at scale and defend every choice.",
    intro: "Pick up a realistic system such as a chat app, a news feed or a rate limiter, and drive the design from requirements to scale.",
    covers: ["Requirements and limits", "Capacity estimates", "Data model and storage", "Scaling and caching", "Failure and trade offs"],
    tips: ["Start with requirements, not boxes", "Do the capacity maths out loud", "Name the weakest part of your design yourself"] },
  { slug: "whiteboard", title: "System Design Whiteboard", minutes: 40, tagline: "Draw your architecture while the interviewer reads the diagram.",
    intro: "Draw your design on a live whiteboard. The interviewer reads the diagram and questions every box and arrow.",
    covers: ["Drawing a clear architecture", "Explaining data flow", "Scaling the busiest path", "Handling failure", "Defending choices"],
    tips: ["Label every arrow with what flows along it", "Keep the first diagram simple", "Grow the design only when asked"] },
  { slug: "english", title: "English Interview", minutes: 12, tagline: "A natural conversation scored on fluency and clarity.",
    intro: "A relaxed conversation about your background and work, scored on fluency, grammar, vocabulary and how clearly you explain technical ideas.",
    covers: ["Your background", "Your daily work", "Explaining a technical idea simply", "Working with clients", "Clarity and fluency"],
    tips: ["Use short, clear sentences", "Give examples from real work", "Slow down, clarity beats speed"] },
  { slug: "behavioural", title: "Behaviour Interview", minutes: 15, tagline: "Motivation, conflict, ownership and remote work.",
    intro: "The culture round. Questions on motivation, conflict, failure, ownership and working remotely, with follow ups that probe generic answers.",
    covers: ["Motivation", "Conflict and feedback", "Ownership and failure", "Remote communication", "Working across time zones"],
    tips: ["Answer with situation, action and result", "Choose real stories with real numbers", "Be honest about what went wrong"] },
  { slug: "panel", title: "Panel Interview", minutes: 30, tagline: "Two interviewers at once, one technical and one on behaviour.",
    intro: "Two interviewers question you together. One drives the technical questions, the other probes behaviour and fit, and they cut in on each other like a real panel.",
    covers: ["Switching between technical and behaviour", "Handling interruptions", "Keeping answers structured", "Reading two interviewers", "Staying calm"],
    tips: ["Answer the person who asked, then include the other", "Keep answers short so both can follow up", "Stay steady when interrupted"] },
  { slug: "pair-programming", title: "Pair Programming", minutes: 30, tagline: "Find the bug together and talk through every change.",
    intro: "Your pair partner wrote some code and the tests fail. Find the bug together, explain each change and run the tests, like a real collaborative round.",
    covers: ["Reading unfamiliar code", "Finding the failing case", "Explaining each change", "Running and reading tests", "Working with a partner"],
    tips: ["Read the failing test first", "Say what you expect before you run anything", "Make one change at a time"] },
];

// ---------------------------------------------------------------- roles

export const ROLES = [
  { slug: "backend", title: "Backend Developer", tagline: "APIs, databases and systems that stay up.",
    topics: ["API design", "SQL and data modelling", "Caching", "Queues and background work", "Security", "System design"],
    rounds: ["Timed algorithm test", "Technical interview", "System design", "Take home API project"] },
  { slug: "frontend", title: "Frontend Developer", tagline: "Fast, accessible interfaces in modern frameworks.",
    topics: ["JavaScript and TypeScript", "React", "State management", "Performance", "Accessibility", "Testing"],
    rounds: ["JavaScript test", "Live coding a component", "Technical interview", "Take home interface project"] },
  { slug: "full-stack", title: "Full Stack Developer", tagline: "From the database to the button, end to end.",
    topics: ["JavaScript and TypeScript", "React", "APIs", "SQL", "Deployment", "Testing"],
    rounds: ["Coding test", "Technical interview", "Live coding", "Full stack take home project"] },
  { slug: "mobile", title: "Mobile Developer", tagline: "Apps that feel right on every phone.",
    topics: ["React Native or native platforms", "Offline data", "Performance", "App release", "APIs", "Testing"],
    rounds: ["Coding test", "Technical interview", "Live coding", "Mobile take home project"] },
  { slug: "data-ai", title: "Data and AI Engineer", tagline: "Pipelines, models and the maths behind them.",
    topics: ["Python", "SQL", "Data pipelines", "Statistics", "Machine learning basics", "System design for data"],
    rounds: ["Python and SQL test", "Technical interview", "Data system design", "Data take home project"] },
  { slug: "devops", title: "DevOps Engineer", tagline: "Infrastructure, delivery and calm on call.",
    topics: ["Linux and networks", "Containers", "Cloud services", "CI and CD", "Monitoring", "Incident response"],
    rounds: ["Infrastructure test", "Technical interview", "Incident scenario", "Infrastructure take home project"] },
  { slug: "qa", title: "QA Automation Engineer", tagline: "Tests that catch bugs before users do.",
    topics: ["Test design", "Automation frameworks", "API testing", "Performance testing", "CI pipelines", "Bug reports"],
    rounds: ["Testing test", "Technical interview", "Live test writing", "Automation take home project"] },
];

// ---------------------------------------------------------------- navigation + footer

export const NAV = [
  { label: "Practice", columns: [
    PRACTICE.slice(0, 5).map((p) => ({ label: p.menu, href: `/practice/${p.slug}` })),
    [...PRACTICE.slice(5).map((p) => ({ label: p.menu, href: `/practice/${p.slug}` })), { label: "See How It Works", href: "/how-it-works" }],
  ] },
  { label: "Interviews", columns: [
    INTERVIEWS.slice(0, 4).map((i) => ({ label: i.title, href: `/prepare/${i.slug}` })),
    [...INTERVIEWS.slice(4).map((i) => ({ label: i.title, href: `/prepare/${i.slug}` })), { label: "Mock Vetting", href: "/mock-vetting" }],
  ] },
  { label: "Roles", columns: [
    ROLES.slice(0, 4).map((r) => ({ label: `For ${r.title}s`, href: `/roles/${r.slug}` })),
    ROLES.slice(4).map((r) => ({ label: `For ${r.title}s`, href: `/roles/${r.slug}` })),
  ] },
  { label: "Jobs", columns: [
    [{ label: "Browse Open Jobs", href: "/jobs" }, { label: "Join as a Job Seeker", href: "/register?type=seeker" }, { label: "How Vetting Works", href: "/mock-vetting" }],
    [{ label: "For Hiring Teams", href: "/hiring-teams" }, { label: "Post a Role", href: "/contact" }],
  ] },
  { label: "Company", columns: [
    [{ label: "About Programmers Heaven", href: "/about" }, { label: "Moonwalker AI", href: "/moonwalker-ai" }, { label: "How It Works", href: "/how-it-works" }],
    [{ label: "Contact Us", href: "/contact" }, { label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }],
  ] },
];

export const FOOTER = [
  { title: "Practice", links: PRACTICE.map((p) => ({ label: p.menu, href: `/practice/${p.slug}` })) },
  { title: "Interviews", links: [...INTERVIEWS.map((i) => ({ label: i.title, href: `/prepare/${i.slug}` })), { label: "Mock Vetting", href: "/mock-vetting" }] },
  { title: "Roles", links: ROLES.map((r) => ({ label: r.title, href: `/roles/${r.slug}` })) },
  { title: "Jobs", links: [{ label: "Open Jobs", href: "/jobs" }, { label: "Join as a Job Seeker", href: "/register?type=seeker" }, { label: "For Hiring Teams", href: "/hiring-teams" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Pricing", href: "/pricing" }, { label: "Moonwalker AI", href: "/moonwalker-ai" }, { label: "How It Works", href: "/how-it-works" }, { label: "Contact", href: "/contact" }, { label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }] },
];

// ---------------------------------------------------------------- simple pages

export const PAGES = {
  "about": {
    eyebrow: "ABOUT US", title: "Confidence Comes From Competence",
    intro: "Clean code leads to confident hiring. We help programmers at every level grow, prove their skills and find the right opportunities. We give companies trusted talent for secure, well built software, at a price that works for both.",
    sections: [
      ["Why We Built It", "AI can generate code. It cannot take responsibility for it. Security still depends on people who can read the code and understand what they ship. We teach programming, sharpen expert skills and prepare candidates for timed technical tests. Hiring teams get a faster route to qualified developers."],
      ["What We Believe", "Real preparation means real conditions. Feedback should be honest, clear and constructive. Skills matter more than pedigree, and every candidate deserves a fair chance to prove their worth. AI can speed up good work, but only people who understand it can use it safely."],
      ["Who It Is For", "Programmers who want to learn, improve and prove themselves, and companies that want to discover and hire the right talent."],
      ["Built by Moonwalker AI", "Programmers Heaven is a product of Moonwalker AI. Built by experts, honestly priced and properly supported."],
    ],
    facts: [["Interview questions", "905"], ["Coding problems", "218"], ["Take home projects", "40"], ["Timed tests", "20"]],
  },
  "moonwalker-ai": {
    eyebrow: "OUR COMPANY", title: "Built by Moonwalker AI",
    intro: "Moonwalker AI is the company behind Programmers Heaven. We build practical software that helps people learn, practise and get to work.",
    sections: [
      ["Our Mission", "Make it possible for any capable developer to prove their skills and find good work, wherever they live and whatever their background."],
      ["What We Make", "Programmers Heaven is our first product: interview practice, study plans and a jobs board with vetting built in."],
      ["Where We Are", "Programmers Heaven is in beta. Everything is free while we test, listen to early users and improve."],
    ],
  },
  "how-it-works": {
    eyebrow: "HOW IT WORKS", title: "From First Lesson to Job Offer",
    intro: "Four steps at your own pace. Start from zero or jump straight into interviews.",
    steps: [
      ["Get Your Plan", "Tell us your level, your goal and how many hours you have. You get a plan for every day, up to a year long."],
      ["Practise Every Round", "Coding problems against hidden tests, voice interviews with a full report, timed tests with the camera on and real take home projects."],
      ["Run Mock Vetting", "Go through a full hiring process, one attempt per stage, and read a final report that shows where you stand."],
      ["Apply for Jobs", "Apply for roles we post, finish the vetting steps, and the strongest candidates go straight to the hiring team."],
    ],
  },
  "mock-vetting": {
    eyebrow: "MOCK VETTING", title: "Run the Whole Hiring Process Before It Counts",
    intro: "Mock vetting takes you through a strict hiring process stage by stage: an English call, a timed algorithm test, live coding and a test project. One attempt per stage, real deadlines, and a final report and certificate when you pass.",
    steps: [
      ["English and Personality Call", "A conversation scored on fluency, clarity and how you explain your work."],
      ["Timed Algorithm Test", "A proctored test where hidden edge case tests decide the score."],
      ["Live Coding", "Solve a problem while the interviewer questions your approach and tests."],
      ["Test Project", "Build a real project in a few days and get it reviewed like a hiring manager would."],
    ],
  },
  "hiring-teams": {
    eyebrow: "FOR HIRING TEAMS", title: "Meet Developers Who Have Already Proven Their Skills",
    intro: "Tell us the role. We post it, run every applicant through the vetting steps you choose, and send you a ranked shortlist with scores and a written summary for each candidate.",
    sections: [
      ["You Choose the Steps", "Resume screen, voice interviews, proctored tests and take home projects, each with your own pass mark."],
      ["A Ranked Shortlist", "Candidates are ranked by how they did, with every score and a short summary of strengths and risks."],
      ["Your Name Stays Private", "Roles can show your company name or simply say they are posted by Programmers Heaven."],
    ],
    cta: ["Post a Role", "/contact"],
  },
  "contact": {
    eyebrow: "CONTACT US", title: "Talk to Our Team",
    intro: "Questions about practising, a role you want to post, or a partnership. We read every message.",
    sections: [
      ["General Questions", "Programmers Heaven is in beta. Send feedback from inside the app and our team will read it."],
      ["Hiring Teams", "Tell us the role, the stack and the level, and we will set up your vetting steps."],
      ["Partnerships", "Universities, bootcamps and communities are welcome to get in touch."],
    ],
  },
  "privacy": {
    eyebrow: "LEGAL", title: "Privacy",
    intro: "Programmers Heaven is in beta. This is a short summary of what we collect and why. A full policy will be published before launch.",
    sections: [
      ["What We Collect", "Your account details, the work you do in the app such as code, answers and interview recordings, and, for job applications, your profile and resume."],
      ["Why We Collect It", "To run your practice, give you feedback, show your progress and, if you apply for a job, share your results with our hiring team."],
      ["Camera and Microphone", "Used only during interviews and proctored tests that you start."],
      ["Your Choices", "You can ask us to delete your account and your data at any time."],
    ],
  },
  "terms": {
    eyebrow: "LEGAL", title: "Terms",
    intro: "Programmers Heaven is in beta. These are the basic rules while we test. Full terms will be published before launch.",
    sections: [
      ["Fair Use", "Practice honestly. Do not share test content or use outside help during proctored tests."],
      ["Feedback", "Scores and feedback are guidance to help you improve. They are not a promise of any hiring result."],
      ["Accounts", "Keep your password safe. We may suspend accounts that break these rules."],
    ],
  },
};

// One line per topic, used by the role pages
export const TOPIC_TEXT = {
  "API design": "Design clear REST endpoints, versioning, errors and pagination that other teams enjoy using.",
  "SQL and data modelling": "Model tables, write joins and indexes, and explain why a query is slow.",
  "Caching": "Know what to cache, where, for how long and how to keep it correct.",
  "Queues and background work": "Move slow work off the request path and handle retries safely.",
  "Security": "Authentication, permissions and the common attacks every interviewer asks about.",
  "System design": "Turn vague requirements into a design you can defend under questioning.",
  "JavaScript and TypeScript": "Closures, the event loop, types and the gotchas that trip people up.",
  "React": "Components, state, effects and rendering performance.",
  "State management": "Decide what lives where and keep data flowing in one clear direction.",
  "Performance": "Measure first, then fix what is actually slow.",
  "Accessibility": "Keyboard support, labels and contrast so everyone can use what you build.",
  "Testing": "Write tests that catch real bugs without slowing the team down.",
  "APIs": "Build and call APIs, handle errors and keep contracts stable.",
  "SQL": "Queries, joins, indexes and transactions with confidence.",
  "Deployment": "Ship to production safely and roll back when needed.",
  "React Native or native platforms": "Build screens, navigation and device features the right way.",
  "Offline data": "Keep the app useful without a connection and sync when it returns.",
  "App release": "Builds, store reviews and staged rollouts.",
  "Python": "Clean, idiomatic Python and the standard library interviewers expect.",
  "Data pipelines": "Move and clean data reliably, on schedule.",
  "Statistics": "Averages, distributions and the tests behind sound decisions.",
  "Machine learning basics": "Training, evaluation and avoiding the classic mistakes.",
  "System design for data": "Storage, batch and streaming designs that scale.",
  "Linux and networks": "Processes, files, ports and how traffic actually flows.",
  "Containers": "Images, containers and running them in production.",
  "Cloud services": "Compute, storage and networking on the major clouds.",
  "CI and CD": "Pipelines that test, build and deploy on every change.",
  "Monitoring": "Metrics, logs and alerts that tell you something useful.",
  "Incident response": "Stay calm, find the cause and write a good review afterwards.",
  "Test design": "Choose the cases that matter and leave out the ones that do not.",
  "Automation frameworks": "Build test suites that stay fast and stable.",
  "API testing": "Check contracts, errors and edge cases automatically.",
  "Performance testing": "Load, stress and finding the breaking point.",
  "CI pipelines": "Run every test on every change without slowing delivery.",
  "Bug reports": "Write reports developers can act on straight away.",
};

// Guide cards for the role pages: each links to a page on the site
export const GUIDES = [
  { title: "How to Think Out Loud in a Live Coding Round", text: "A simple structure that keeps the interviewer with you from the first minute.", href: "/prepare/live-coding", tag: "Live Coding", art: "code" },
  { title: "Back of the Envelope Maths for System Design", text: "The numbers worth knowing and how to use them under pressure.", href: "/prepare/system-design", tag: "System Design", art: "chart" },
  { title: "What Reviewers Look For in a Take Home Project", text: "Tests, README and commits: the parts that decide your score.", href: "/practice/take-home-projects", tag: "Projects", art: "folder" },
  { title: "Answering Behaviour Questions With Real Stories", text: "Situation, action and result, with numbers that make it believable.", href: "/prepare/behavioural", tag: "Behaviour", art: "talk" },
];
