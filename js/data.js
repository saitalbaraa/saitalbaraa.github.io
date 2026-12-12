/*
 * All portfolio content lives here. Layout and behaviour are in main.js / project.js.
 * Every fact below was checked against the original project files, certificates or Albaraa's own answers.
 */
window.PORTFOLIO = {
  person: {
    name: "Albaraa Sait",
    initials: "AS",
    headline: "Computer Science student · Effat University",
    location: "Jeddah, Saudi Arabia",
    // Placeholder intro written from the projects below. Edit freely.
    intro: "I'm a Computer Science student at Effat University. I build web, desktop and command-line projects in PHP, Java and C++, and I like turning course ideas into things that actually run.",
    about: [
      "I'm studying for a BSc in Computer Science at Effat University in Jeddah, and I expect to graduate in Fall 2027.",
      "My projects so far include a full-stack cinema booking site in PHP and MySQL, an object-oriented ATM simulator in Java, and a C++ expression evaluator built on hand-written data structures. I've also co-written research papers on post-quantum encryption and Boolean algebra, designed the requirements and UML for a café board-game platform, and worked in a team on WO, a knowledge-based irrigation assistant."
    ],
    email: "saitalbaraa@gmail.com",
    github: "https://github.com/saitalbaraa",
    githubUser: "saitalbaraa",
    site: "https://saitalbaraa.github.io"
  },

  education: [
    {
      degree: "BSc in Computer Science",
      school: "Effat University",
      place: "Jeddah, Saudi Arabia",
      period: "Fall 2023 – Fall 2027 (expected)",
      details: ["GPA: 3.05 / 4.00"],
      courses: ["Web Development (CS2111)", "Data Structures and Algorithms (CS2011)", "Software Engineering (CS3151)", "Computer Organization & Architecture (CS1021)", "Computer Networks (CS2091)", "Artificial Intelligence (CS3081)", "Algorithms (CS3012)", "Object-Oriented Programming (Java)", "Computer Security"]
    }
  ],

  experience: [
    {
      type: "Volunteering",
      title: "Volunteer — 20 hours",
      org: "Certified by the National Center for Nonprofit Sector Development (Saudi Arabia)",
      period: "April 2026",
      points: ["Recognised with a volunteering certificate for 20 volunteer hours."]
    }
  ],

  projects: [
    {
      id: "wo-water-optimization",
      title: "WO — Water Optimization",
      tagline: "Knowledge-based AI assistant that recommends irrigation and explains every decision",
      category: "AI",
      featured: true,
      status: "Complete",
      course: "CS3081 Artificial Intelligence",
      term: "Fall 2026",
      team: ["Rami Alazar", "Albaraa Sait", "and teammates"],
      role: "Team member. Everyone contributed to every part. The team developed it together on one computer, so the commits are under Rami's GitHub account.",
      tech: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Symbolic AI"],
      cover: "assets/projects/wo-water-optimization/cover.webp",
      problem: "Agriculture uses most of Saudi Arabia's water, much of it from non-renewable sources. On the farm, irrigation decisions depend on crop, growth stage, area, efficiency and weather, and that information usually sits in memory, paper logs or spreadsheets.",
      solution: "WO is a web platform with a knowledge-based agent at its core. Farmers record farms, crops and water use. The agent combines that data with FAO-56 crop-water calculations and optional weather to recommend irrigation. Every recommendation shows the facts it used, the rules that fired, and what is missing. It uses no machine learning: the reasoning is symbolic, so every step can be inspected.",
      features: [
        "Knowledge-based agent with Horn rules, forward and backward chaining, and conflict resolution",
        "Propositional logic tools: truth-table entailment, DPLL and resolution",
        "Explanation engine: each recommendation lists the facts used, rules fired and missing data",
        "Land distribution under a water budget with BFS, UCS, Greedy and A* search",
        "Irrigation scheduling as a constraint problem (AC-3, MRV, LCV, forward checking)",
        "FAO-56 crop-water requirement and hydroponic water-balance calculations",
        "Arabic and English interface with full right-to-left support"
      ],
      results: [
        "All 88 automated backend tests pass (checked December 2026)"
      ],
      images: [
        { src: "assets/projects/wo-water-optimization/dashboard-en.webp", alt: "WO dashboard with farm statistics, water-use chart and crop distribution", caption: "Dashboard" },
        { src: "assets/projects/wo-water-optimization/chatbot-reasoning-en.webp", alt: "Reasoning panel showing knowledge base, facts, rules, inference steps and missing data", caption: "The assistant explains its reasoning and names missing data" },
        { src: "assets/projects/wo-water-optimization/recommendation-detail-en.webp", alt: "Recommendation detail page", caption: "Recommendation details" },
        { src: "assets/projects/wo-water-optimization/schedule-solved-en.webp", alt: "Irrigation schedule solved by the constraint solver", caption: "Irrigation schedule solved as a CSP" },
        { src: "assets/projects/wo-water-optimization/land-en.webp", alt: "Land distribution page", caption: "Land distribution with search algorithms" },
        { src: "assets/projects/wo-water-optimization/kb-logic-lab-en.webp", alt: "Knowledge base logic lab", caption: "Knowledge-base logic lab" }
      ],
      notes: "Team project. The code lives in Rami Alazar's GitHub repository.",
      repo: "https://github.com/engrami2006-code/Wo_Project"
    },
    {
      id: "ins-kino-movie-booking",
      title: "INS-KINO",
      tagline: "Full-stack cinema booking site with accounts, reviews and an interactive seat map",
      category: "Web",
      featured: true,
      status: "Complete",
      course: "CS2111 Web Development",
      term: "Fall 2025",
      team: ["Albaraa Sait", "Yunus ben Aissa", "Omar Almutairi"],
      role: "Team member in a group of three. Individual contributions weren't recorded per person.",
      tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "HTML & CSS"],
      cover: "assets/projects/ins-kino-movie-booking/cover.webp",
      problem: "The course asked for a database-driven web application that uses every language taught in the class (HTML, CSS, JavaScript, PHP and SQL), with user accounts, a designed database and real interactivity.",
      solution: "INS-KINO is a small cinema site. Visitors browse movies, read reviews and see showtimes. Registered users log in, pick a free seat on a live seat map, go through a mock payment step and get a booking confirmation. Seats someone has already booked are blocked for everyone else.",
      features: [
        "Registration and login with hashed passwords (password_hash / password_verify) and PHP sessions",
        "Movie pages with genre, running time, showtimes and a live average rating",
        "Star-rating reviews posted by logged-in users",
        "Interactive 5 × 10 seat map in JavaScript; booked seats come from the database and are disabled",
        "Booking flow: seat → mock payment → confirmation, stored in the seats and bookings tables",
        "Prepared statements (MySQLi) for every database query"
      ],
      results: [
        "Re-run end to end in December 2026: register → login → review → seat → payment → confirmation, with no PHP errors"
      ],
      images: [
        { src: "assets/projects/ins-kino-movie-booking/01-home.webp", alt: "INS-KINO home page with three movie cards", caption: "Home page" },
        { src: "assets/projects/ins-kino-movie-booking/03-movie-details.webp", alt: "Movie details page showing rating and showtimes", caption: "Movie details with average rating and showtimes" },
        { src: "assets/projects/ins-kino-movie-booking/05-seat-selection.webp", alt: "Seat map with one booked seat in red and one selected seat in yellow", caption: "Seat map: booked seats are blocked" },
        { src: "assets/projects/ins-kino-movie-booking/04-reviews.webp", alt: "Reviews page with a five-star review and a review form", caption: "Reviews" },
        { src: "assets/projects/ins-kino-movie-booking/07-booking-confirmed.webp", alt: "Booking confirmation card", caption: "Booking confirmed" },
        { src: "assets/projects/ins-kino-movie-booking/08-mobile-home.webp", alt: "Home page on a phone", caption: "Mobile view" }
      ],
      notes: "Some supporting files (database schema, navbar, stylesheet, seat script and images) were lost after submission. They were rebuilt in December 2026 from how the original pages use them, and the repository README lists exactly which files. Posters are placeholders, because the real film posters are copyrighted. There is no admin panel, and no update or delete actions.",
      repo: "https://github.com/saitalbaraa/ins-kino-movie-booking"
    },
    {
      id: "atm-management-system",
      title: "ATM Management System",
      tagline: "Java desktop ATM with an object-oriented account model, PIN lockout and transfers",
      category: "Desktop",
      featured: true,
      status: "Complete (GUI partly wired)",
      course: "Object-Oriented Programming (Java)",
      term: "Spring 2025",
      team: ["Albaraa Sait"],
      role: "Sole developer",
      tech: ["Java", "Swing", "OOP"],
      cover: "assets/projects/atm-management-system/cover.webp",
      problem: "Apply the core ideas of object-oriented programming (abstraction, inheritance, polymorphism and encapsulation) to a realistic system.",
      solution: "The ATM is split into small classes with one job each: an abstract Account with Checking and Savings subclasses, a User with PIN authentication, an ATM service that runs and logs transactions, an Admin with management operations, and a Swing login screen and dashboard.",
      features: [
        "Abstract Account class; CheckingAccount allows an overdraft limit, SavingsAccount blocks overdrafts and can apply interest",
        "PIN login that locks the user after 3 failed attempts; Admin can unlock and reset PINs",
        "Deposit, withdraw and transfer between a user's accounts, each logged with a UUID and timestamp",
        "Transaction export to a text file, plus a deposits/withdrawals report",
        "Swing login window and account dashboard"
      ],
      results: [
        "Compiles and runs. A test in December 2026 confirmed overdraft limits, transfers, interest, and the 3-strike lockout and unlock"
      ],
      images: [
        { src: "assets/projects/atm-management-system/01-login.webp", alt: "ATM login window with user ID and PIN fields", caption: "Login" },
        { src: "assets/projects/atm-management-system/02-login-success.webp", alt: "Login successful dialog", caption: "Login successful" },
        { src: "assets/projects/atm-management-system/03-dashboard.webp", alt: "Dashboard showing account CHK001 with a $1000 balance and Deposit, Withdraw, Transfer buttons", caption: "Dashboard" }
      ],
      notes: "The banking logic is complete, but the dashboard's Deposit / Withdraw / Transfer buttons are still placeholders that only show a message. Connecting them to the logic is the next step.",
      repo: "https://github.com/saitalbaraa/atm-management-system"
    },
    {
      id: "postfix-expression-evaluator",
      title: "Postfix Expression Evaluator",
      tagline: "C++ evaluator for postfix expressions, built on hand-written Stack and Queue classes",
      category: "Algorithms",
      featured: true,
      status: "Complete",
      course: "CS2011 Data Structures and Algorithms",
      term: "Spring 2026",
      team: ["Albaraa Sait"],
      role: "Author",
      tech: ["C++", "Data Structures"],
      cover: "assets/projects/postfix-expression-evaluator/cover.webp",
      problem: "Evaluate arithmetic written in postfix (Reverse Polish) notation, where operators come after their operands, and show how a queue and a stack work together.",
      solution: "The input is split into tokens, validated and placed in a queue. Tokens are then taken from the queue one at a time: numbers go onto a stack, and each operator pops two operands and pushes the result. Exactly one value left on the stack is the answer; anything else is reported as an error.",
      features: [
        "Fixed-size, array-based Stack and Queue written from scratch with overflow checks",
        "Operators + − × ÷ and ^, plus negative numbers",
        "Clear errors for invalid tokens, division by zero, too few operands and leftover operands",
        "Second version using std::stack / std::queue for comparison",
        "O(n) time and O(n) space in the number of tokens"
      ],
      results: [
        "20 automated test cases pass (10 per version)",
        "Fixed a crash on any expression containing subtraction: the lone '-' was mistaken for a number"
      ],
      images: [
        { src: "assets/projects/postfix-expression-evaluator/terminal-runs.webp", alt: "Terminal session: four runs giving Result = 14, Result = 32, a division-by-zero error and an invalid-token error", caption: "Four runs in a terminal (re-run December 2026)" },
        { src: "assets/projects/postfix-expression-evaluator/run-result.webp", alt: "Terminal: 2 1 + 3 * gives Result = 9", caption: "Evaluating 2 1 + 3 * (original report)" },
        { src: "assets/projects/postfix-expression-evaluator/run-division-by-zero.webp", alt: "Terminal: 3 0 / gives a division by zero error", caption: "Division by zero" },
        { src: "assets/projects/postfix-expression-evaluator/run-insufficient-operands.webp", alt: "Terminal: 2 + gives an insufficient operands error", caption: "Insufficient operands" },
        { src: "assets/projects/postfix-expression-evaluator/run-leftover-operands.webp", alt: "Terminal: 1 2 3 + gives a leftover operands error", caption: "Leftover operands" }
      ],
      repo: "https://github.com/saitalbaraa/postfix-expression-evaluator"
    },
    {
      id: "maximum-median",
      title: "Maximum Median: From Sequential Search to Binary Search",
      tagline: "IEEE-style paper comparing a too-slow and an accepted C++ solution to Codeforces 1201C",
      category: "Algorithms",
      featured: false,
      status: "Complete",
      course: "CS3012 Algorithms",
      term: "Fall 2026",
      team: ["Suhayb Abdulqader", "Albaraa Sait"],
      role: "Co-author. I presented the optimized binary-search approach in the project video.",
      tech: ["C++", "Binary Search", "Algorithm Analysis"],
      problem: "Given an odd-length array (up to 200,000 elements) and up to 10^9 increment operations, raise the array's median as high as possible. A solution that tries every candidate median does too much work.",
      solution: "We implemented two C++ solutions. The first sorts the array and checks candidate medians one by one. It is correct but too slow. The second uses binary search on the answer. The cost of reaching a target median never decreases as the target grows, so feasibility is monotonic and the answer can be found by halving the search range.",
      features: [
        "Approach 1: sequential median scan, O(N log N + NK)",
        "Approach 2: binary search on the answer with a greedy feasibility check, O(N log N + N log(K+1))",
        "Proof of the monotonic property that makes binary search valid",
        "IEEE-format paper with literature review, pseudocode, complexity analysis and Codeforces evidence"
      ],
      results: [
        "Approach 1: Time Limit Exceeded on test 5",
        "Approach 2: Accepted in 109 ms (time limit 2000 ms)"
      ],
      images: [],
      repo: null
    },
    {
      id: "tawlatna",
      title: "Tawlatna (طاولتنا)",
      tagline: "Requirements and design for a platform that fills cafés' quiet hours with board-game nights",
      category: "Software Engineering",
      featured: false,
      status: "Complete",
      course: "CS3151 Software Engineering",
      term: "Fall 2026",
      team: ["Faysal Hossain Piyal", "Albaraa Sait", "Abdullah Bawazir"],
      role: "Team member",
      tech: ["Requirements Engineering", "UML", "PlantUML"],
      problem: "Cafés in Jeddah sit half-empty on mid-week evenings and can't afford advertising. Meanwhile, people who enjoy board games have no reliable, safe, Arabic-friendly way to find organised game nights.",
      solution: "Tawlatna is a mobile platform design where cafés schedule board-game sessions in their off-peak hours. Players reserve seats for free and receive a QR code to check in. Cashiers log food and drink purchases, the platform earns a 15% commission on those event-night sales only, and players earn loyalty points.",
      features: [
        "Problem analysis by stakeholder: café owners, players, cashiers and platform admins",
        "Market study, Business Model Canvas and personas",
        "MoSCoW-prioritised list of 14 use cases with a traceability matrix",
        "PlantUML use-case, activity, sequence and domain-model diagrams, plus a booking state machine",
        "State-of-the-art review that tested the design against published research and platform documentation"
      ],
      results: [
        "Completed for CS3151, Fall 2026",
        "The research review flagged weak spots in the original requirements: free events lose about a third of reserved seats, café prices include 15% VAT, and offline QR check-in needs a server-side rule to avoid double use"
      ],
      images: [],
      notes: "A requirements and design project. There is no code, so there is no repository.",
      repo: null
    },
    {
      id: "quantum-encryption-paper",
      title: "Encryption in the Quantum Era",
      tagline: "Research paper on how quantum computing threatens today's encryption, and what replaces it",
      category: "Research",
      featured: false,
      status: "Complete",
      course: "Computer Security",
      term: "Spring 2025",
      team: ["Rawad Ghareeb", "Albaraa Sait"],
      role: "Co-author",
      tech: ["Cryptography", "Technical Writing"],
      problem: "AES, RSA and ECC protect most digital communication today, but quantum algorithms such as Shor's and Grover's could break or weaken them.",
      solution: "The paper reviews classical encryption, explains the vulnerabilities quantum computing exposes, and compares post-quantum cryptography (PQC) with quantum key distribution (QKD). It includes a case study from the financial sector and closes with directions for research and policy.",
      features: ["Literature review of symmetric and asymmetric cryptography", "Analysis of Shor's and Grover's algorithms as threats", "Comparison of PQC and QKD", "Financial-sector case study"],
      results: [],
      images: [],
      repo: null
    },
    {
      id: "boolean-algebra-paper",
      title: "Boolean Algebra in Computer Architecture",
      tagline: "Term paper connecting Boolean algebra to logic gates, ALUs, memory and control units",
      category: "Research",
      featured: false,
      status: "Complete",
      course: "CS1021 Computer Organization & Architecture",
      term: "Fall 2024",
      team: ["Qusai Rahaim", "Moataz Alahmadi", "Albaraa Sait"],
      role: "Co-author",
      tech: ["Digital Logic", "Technical Writing"],
      problem: "Show how a mathematical framework from 1847 still underpins every modern processor.",
      solution: "The paper covers the fundamentals of Boolean algebra and how it is used to design digital circuits. It traces its role in building logic gates, arithmetic logic units, memory systems and control units, and reviews tools for learning and designing such circuits.",
      features: ["Boolean laws and simplification", "From logic gates to ALUs, memory and control units", "Learning and design tools for digital logic"],
      results: [],
      images: [],
      repo: null
    }
  ],

  // Each skill links to where it was actually used.
  skills: [
    { group: "Languages", items: [
      { name: "Java", used: ["atm-management-system"] },
      { name: "PHP", used: ["ins-kino-movie-booking"] },
      { name: "C++", used: ["postfix-expression-evaluator", "maximum-median"] },
      { name: "JavaScript", used: ["ins-kino-movie-booking"] },
      { name: "SQL (MySQL)", used: ["ins-kino-movie-booking"] },
      { name: "HTML & CSS", used: ["ins-kino-movie-booking"] },
      { name: "Python", used: ["wo-water-optimization"] }
    ]},
    { group: "Frameworks & libraries", items: [
      { name: "Bootstrap 5", used: ["ins-kino-movie-booking"] },
      { name: "Java Swing", used: ["atm-management-system"] }
    ]},
    { group: "Concepts", items: [
      { name: "Object-oriented design", used: ["atm-management-system"] },
      { name: "Data structures (stacks, queues)", used: ["postfix-expression-evaluator"] },
      { name: "Algorithm design & complexity analysis", used: ["maximum-median", "postfix-expression-evaluator"] },
      { name: "Knowledge-based AI (logic, search, CSP)", used: ["wo-water-optimization"] },
      { name: "Relational database design", used: ["ins-kino-movie-booking"] },
      { name: "Requirements & UML", used: ["tawlatna"] },
      { name: "Research & technical writing", used: ["quantum-encryption-paper", "boolean-algebra-paper"] }
    ]},
    { group: "Tools", items: [
      { name: "Git & GitHub", used: ["ins-kino-movie-booking", "atm-management-system", "postfix-expression-evaluator"] },
      { name: "XAMPP", used: ["ins-kino-movie-booking"] },
      { name: "PlantUML", used: ["tawlatna"] }
    ]}
  ],

  certificates: [
    { title: "Introduction to DevOps", issuer: "IBM · Coursera", date: "Oct 2026", verify: "https://coursera.org/verify/RSMY802OR4ED", image: "assets/certs/intro-devops.webp" },
    { title: "Developing Interpersonal Skills", issuer: "IBM · Coursera", date: "Apr 2026", verify: "https://coursera.org/verify/I2URRZ360EEZ", image: "assets/certs/interpersonal-skills.webp" },
    { title: "Change Management", issuer: "Packt · Coursera", date: "Apr 2026", verify: "https://coursera.org/verify/2NTIM0PMBGBM", image: "assets/certs/change-management.webp" },
    { title: "Employment Contracts", issuer: "University of Pennsylvania · Coursera", date: "Apr 2026", verify: "https://coursera.org/verify/JMVLGD6YEJ2Q", image: "assets/certs/employment-contracts.webp" },
    { title: "Workplace Ethics and Professionalism", issuer: "LearnKartS · Coursera", date: "Apr 2026", verify: "https://coursera.org/verify/OUKX5M08XQHW", image: "assets/certs/workplace-ethics.webp" },
    { title: "Preparation for Job Interviews (project)", issuer: "Coursera", date: "Apr 2026", verify: "https://coursera.org/verify/2AIMUJ0S0V81", image: "assets/certs/job-interviews.webp" },
    { title: "Volunteering Certificate — 20 hours", issuer: "National Center for Nonprofit Sector Development", date: "Apr 2026", verify: null, image: null },
    { title: "The Great Sustainability Transition", issuer: "Universiteit Leiden · Coursera", date: "Apr 2025", verify: "https://coursera.org/verify/PZGGLV0A723E", image: "assets/certs/sustainability-leiden.webp" },
    { title: "The Sustainable Development Goals", issuer: "University of Copenhagen · Coursera", date: "Apr 2025", verify: "https://coursera.org/verify/VRRL700DO9JY", image: "assets/certs/sdg-copenhagen.webp" },
    { title: "Successful Presentation", issuer: "University of Colorado Boulder · Coursera", date: "Nov 2024", verify: "https://coursera.org/verify/MD2E5JDPPP2C", image: "assets/certs/successful-presentation.webp" },
    { title: "Programming for Everybody (Getting Started with Python)", issuer: "University of Michigan · Coursera", date: "Oct 2023", verify: "https://coursera.org/verify/TFNMCLXKXFZ9", image: "assets/certs/python-for-everybody.webp" },
    { title: "Digital Tools and Well-Being", issuer: "Arizona State University · Coursera", date: "Oct 2023", verify: "https://coursera.org/verify/XZGTLRQKECEL", image: "assets/certs/digital-wellbeing.webp" }
  ]
};
