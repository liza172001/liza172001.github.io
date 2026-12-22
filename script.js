/* =====================================================================
   EDIT: YOUR PROJECTS. Best one first.
   Only title, summary and tags are needed. Every other field is optional:
   leave it out (or empty) and that section simply won't show.
   Images go in the images/ folder, e.g. cover: "images/project-one.png".
   To add another project later, copy the { ... } block and add a comma.
   ===================================================================== */
const PROJECTS = [
  {
    id: "hamadidac",
    title: "Hamadidac Portal",
    subtitle: "A hand-built PHP portal for a school science supplier: admin back office and customer ordering",
    summary: "Staff manage the catalogue, customer accounts and orders; schools browse the catalogue, fill a cart and send order requests. PHP and MySQL with a hand-written MVC, no framework.",
    cover: "images/hd-landing.jpg",
    screens: [
      { src: "images/hd-landing.jpg", caption: "Public homepage" },
      { src: "images/hd-admin-home.jpg", caption: "Admin home" },
      { src: "images/hd-catalogue.jpg", caption: "Customer catalogue" },
      { src: "images/hd-cart.jpg", caption: "Cart and order request" },
      { src: "images/hd-order.jpg", caption: "Admin: order details" },
      { src: "images/hd-products.jpg", caption: "Admin: products" }
    ],
    tags: ["PHP 8", "MySQL", "MVC", "PDO", "Security", "Responsive"],
    type: "Course project · CST8268, Algonquin College",
    team: "Project manager & developer",
    platform: "Web app",
    links: { live: "", code: "" },   // EDIT: add the GitHub repo link if it's public
    purpose: "Hamadidac supplies scientific and teaching equipment to schools and laboratories in Algeria (Béjaïa). The portal has two sides: staff sign in to keep the catalogue, customer accounts and orders up to date, and customer schools sign in to browse the catalogue, fill a cart and send an order request.",
    challenge: "Building a secure, well-organized app without a framework, with two kinds of users who must never see each other's pages: routing, sessions, roles, CSRF protection, uploads and safe order handling all written and understood from scratch.",
    role: [
      "Managed the project and built the app, from flow diagrams, mock-up and technical spec to the final demo",
      "Wrote the MVC structure by hand: one entry point, a router, 11 controllers, PDO models and views",
      "Designed the MySQL database: roles, administrators, categories, products, customers, cart items, orders and order lines",
      "Grew the scope past the original plan: added the customer catalogue, cart, order requests and admin order management",
      "Redesigned the interface with a top navigation bar, real company content and product photos, responsive down to 390 px",
      "Presented it at Algonquin's Fall Technology Project Showcase and in the final course demo"
    ],
    stack: [
      { layer: "Language", choice: "PHP 8, no framework" },
      { layer: "Database", choice: "MySQL via PDO, real prepared statements" },
      { layer: "Server", choice: "Apache on XAMPP, .htaccess sends every request to index.php" },
      { layer: "Architecture", choice: "Hand-written MVC: Router → Auth → CSRF → controller → model → view" },
      { layer: "Front end", choice: "HTML, CSS and vanilla JavaScript (live search, filters, image drop zone)" }
    ],
    highlights: [
      { title: "Two portals, one secure sign-in", text: "Administrators and customers sign in on the same page but land in separate areas. Every admin route reloads the account from the database and checks its role, so a deactivated account loses access immediately." },
      { title: "Orders that can't be half-saved", text: "Sending a cart locks its lines, re-reads current prices and availability, copies them into the order and empties the cart in one database transaction. If anything fails, everything is rolled back." },
      { title: "Security built in", text: "30-minute idle timeout, session ID regenerated at sign-in, a CSRF token on every POST compared in constant time, prepared statements everywhere, server-side validation, and uploaded images checked for their real type and capped at 2 MB." },
      { title: "Accessible and responsive", text: "Works down to 390 px wide, with visible keyboard focus and reduced motion respected." }
    ],
    tools: ["PHP", "MySQL", "PDO", "Apache", "XAMPP", "phpMyAdmin", "JavaScript", "Git"],
    skills: ["MVC architecture", "Web security", "Database transactions", "Database design", "Project management"],
    outcome: [
      "A complete portal: admin home, categories, products with images, customer accounts and order management, plus a customer catalogue, cart and order history",
      "Presented at the Fall Technology Project Showcase (December 2026) and the final CST8268 demo",
      "A real understanding of what frameworks do for you, from routing and sessions to CSRF, because I built each piece myself"
    ]
  },
  {
    id: "gradebook",
    title: "Build and Breach: GradeBook",
    subtitle: "A secure grade book that another group tried to break into",
    summary: "A group security project in two phases: build a grade book that holds up against attack, then try to break another group's. A JSON API and a PHP website talking only over HTTPS, in Docker.",
    cover: "images/bb-grades.jpg",
    screens: [
      { src: "images/bb-grades.jpg", caption: "Teacher: grades for an assignment" },
      { src: "images/bb-student.jpg", caption: "Student: my grades" },
      { src: "images/bb-admin-users.jpg", caption: "Admin: users" },
      { src: "images/bb-grade-edit.jpg", caption: "Teacher: score, comment and feedback file" },
      { src: "images/bb-course.jpg", caption: "Admin: course" },
      { src: "images/bb-login.jpg", caption: "Login" }
    ],
    tags: ["PHP", "REST API", "Docker", "HTTPS", "OWASP", "Security testing"],
    type: "Group project · Algonquin College, Fall 2026",
    team: "Group project",
    platform: "Web app + JSON API",
    links: { live: "", code: "" },
    purpose: "A grade book for a school: admins manage users and courses, teachers enter grades, comments and feedback files for their own courses, and students see only their own results. The course brief was to build it secure (Phase 1), attack another group's version (Phase 2), then fix what the attackers found (Phase 3).",
    challenge: "Every rule had to hold against other students who knew the brief, the seed accounts and our code. No framework was allowed: every security control had to be written by the group.",
    role: [
      "Led the website (client): chose its design and built it with AI assistance, with every step logged in the project's AI log as the brief required",
      "Ran and tested the website in Docker against the real API, and shared it with the group through a pull request",
      "Reviewed the merged code and found what was still missing for Phase 1",
      "In Phase 2, attacked another group's grade book and recorded each attempt in an attack log"
    ],
    stack: [
      { layer: "API", choice: "Plain PHP, SQLite (STRICT tables) through PDO, hand-written ORM" },
      { layer: "Website", choice: "PHP, MVC, server-rendered forms, no JavaScript, custom CSS" },
      { layer: "Transport", choice: "HTTPS only; the website verifies the API's certificate" },
      { layer: "Runtime", choice: "Docker Compose: API, website and Mailpit for email" },
      { layer: "Tests", choice: "Pest unit and feature tests, plus tests against the real containers" }
    ],
    highlights: [
      { title: "Deny by default", text: "The API decides who may call a route from its first segment (admin, teacher or student) and checks every object belongs to the caller. Anything not allowed gets the same 404, so an attacker can't tell \"doesn't exist\" from \"not yours\"." },
      { title: "Only prepared SQL, enforced", text: "The database connection refuses any unprepared query, and a test scans the code for shortcuts. Ids are random UUIDs and uploaded files get random names with no extension." },
      { title: "Hardened website", text: "__Host- session cookie (Secure, HttpOnly, SameSite=Strict), a CSRF token on every form, every value encoded on output, and a Content Security Policy that allows no scripts at all." },
      { title: "Survived the breach", text: "The other group made 58 attempts. 53 failed (SQL injection, XSS, CSRF, uploads, sessions, authorization). The 5 that worked traced back to one leaked admin password, and each step of that chain was fixed at its root cause." }
    ],
    tools: ["PHP", "SQLite", "Docker", "Apache", "Pest", "Git & GitHub", "VS Code"],
    skills: ["Web security", "OWASP Top 10", "Threat modelling (STRIDE)", "Penetration testing", "Team collaboration"],
    outcome: [
      "Built and documented: STRIDE threat model, OWASP Top 10 checklist, security testing report and 250+ automated tests",
      "Phase 3: a remediation report on the three findings, with each fix verified against the original exploit",
      "Learned to think like an attacker: the weak point wasn't the code we hardened, it was a password left in the tests"
    ]
  },
  {
    id: "northbridge",
    title: "NorthBridge",
    subtitle: "A full-stack website for an influencer marketing agency",
    summary: "A Next.js platform that connects brands with vetted creators: brand and creator applications, a creator directory, services, case studies and a blog, backed by a database, auth and email.",
    cover: "images/nb-home.jpg",
    screens: [
      { src: "images/nb-home.jpg", caption: "Home: hero with sample creator cards" },
      { src: "images/nb-what-we-do.jpg", caption: "What we do" },
      { src: "images/nb-creators.jpg", caption: "Creator network" },
      { src: "images/nb-campaigns.jpg", caption: "Case studies" },
      { src: "images/nb-for-influencers.jpg", caption: "For influencers" },
      { src: "images/nb-book-a-call.jpg", caption: "Book a call form" }
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Framer Motion"],
    type: "Personal project · In progress",
    team: "Solo project",
    platform: "Web app",
    links: { live: "https://northbridgeagency.ca/", liveLabel: "Visit site (in progress)", code: "" },
    purpose: "NorthBridge is an influencer marketing agency that matches brands with vetted creators, runs campaigns end to end and reports the results. The site has to speak to two audiences at once: brands looking for creators, and creators looking for fair, consistent brand deals.",
    challenge: "Building one site that works as a marketing website and as a real application, with forms that save to a database, send emails and sit behind secure, role-based access, while still feeling fast and polished.",
    role: [
      "Designed and built the whole site myself, front end and back end",
      "Created a custom navy and electric-blue design system in Tailwind CSS",
      "Built the brand and creator application flows with validation shared between client and server",
      "Set up the database, authentication with roles, transactional email and deployment"
    ],
    stack: [
      { layer: "Framework", choice: "Next.js 14 (App Router, React 18, TypeScript)" },
      { layer: "Styling", choice: "Tailwind CSS with a custom navy / electric-blue design system" },
      { layer: "Animation", choice: "Framer Motion (respects reduced-motion settings)" },
      { layer: "Database", choice: "PostgreSQL via Prisma (Supabase-compatible)" },
      { layer: "Auth", choice: "Custom JWT sessions (jose) + bcryptjs, role-based access" },
      { layer: "Email", choice: "Resend, with a console fallback in development" },
      { layer: "Validation", choice: "Zod, one schema shared by client and server" },
      { layer: "Files", choice: "Private local storage (Supabase Storage in production)" },
      { layer: "Deploy", choice: "Vercel + managed Postgres" }
    ],
    highlights: [
      { title: "One schema, two sides", text: "Zod schemas are shared by the forms and the API, so the same rules check data in the browser and on the server, with no duplicated validation." },
      { title: "Auth built from scratch", text: "Sessions are signed JWTs (jose) with bcrypt-hashed passwords and role-based access, instead of an off-the-shelf auth service." },
      { title: "Motion that respects users", text: "Framer Motion animations switch off automatically for people who prefer reduced motion." },
      { title: "Works locally and in production", text: "Email falls back to the console and files to local storage in development, so the app runs anywhere without extra setup." }
    ],
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Zod", "Resend", "Vercel"],
    skills: ["Full-stack development", "Authentication & security", "Database design", "Design systems", "Accessibility"],
    outcome: [
      "A real site, built for a real agency, that I designed, built and deployed on my own",
      "Hands-on experience with the full stack: UI, API routes, database, auth, email and deployment",
      "Still growing: I'm continuing to add features and polish"
    ]
  },
  {
    id: "saveup",
    title: "SaveUp",
    subtitle: "A personal budgeting app built with security first",
    summary: "A Laravel + Livewire budgeting app: log income and expenses, create savings goals and track progress, behind email two-factor login.",
    cover: "images/su-dashboard.jpg",
    screens: [
      { src: "images/su-dashboard.jpg", caption: "Dashboard" },
      { src: "images/su-transactions.jpg", caption: "Transactions" },
      { src: "images/su-goals.jpg", caption: "Savings goals" },
      { src: "images/su-goal-detail.jpg", caption: "Goal detail and history" },
      { src: "images/su-add-transaction.jpg", caption: "Add a transaction" },
      { src: "images/su-login.jpg", caption: "Login" }
    ],
    tags: ["Laravel 12", "Livewire 3", "PHP", "Tailwind CSS", "Security", "2FA"],
    type: "Capstone project · Algonquin College, Winter 2026",
    team: "4-person team",
    platform: "Web app",
    links: { live: "", code: "" },   // EDIT: add the GitHub repo link if it's public
    purpose: "SaveUp is a personal budgeting app. You set a starting balance, log income and expenses by category, and create savings goals you can move money into and out of. The dashboard shows your current balance, progress on each goal and your recent activity.",
    challenge: "The capstone theme was security, so it couldn't be an afterthought. A money app also has to keep balances correct, even when two requests try to change the same account at the same time.",
    role: [
      "Worked in a four-person team with Git, splitting features and reviewing each other's code",
      "Built pages as Livewire components: a PHP class plus a Blade view, no separate JavaScript framework"
    ],
    stack: [
      { layer: "Framework", choice: "Laravel 12 + Livewire 3 on PHP 8.2+" },
      { layer: "Views", choice: "Blade + Tailwind CSS, built with Vite" },
      { layer: "Auth", choice: "Laravel Fortify + custom email one-time code (2FA)" },
      { layer: "Database", choice: "Eloquent ORM, SQLite in development" },
      { layer: "Interactivity", choice: "Livewire server-side components, no separate API" }
    ],
    highlights: [
      { title: "Email two-factor login", text: "After a correct password, the app emails a 6-digit code that expires after 10 minutes. The code is stored bcrypt-hashed, never in plain text, and a custom middleware blocks every page until it's verified. Logins are limited to 5 attempts per minute per email and IP." },
      { title: "Safe money moves on goals", text: "Adding to or taking from a goal runs inside a database transaction with row locks on both the user and the goal. The balance is checked inside the lock, deposits are capped at what's left, and every move writes an audit record." },
      { title: "Simple architecture", text: "No separate API or front-end framework: Livewire handles interactivity on the server, which keeps each page small and easy to follow." }
    ],
    tools: ["Laravel", "Livewire", "PHP", "Blade", "Tailwind CSS", "Vite", "Fortify", "SQLite", "Git"],
    skills: ["Secure authentication", "Database transactions", "Concurrency", "Team collaboration", "MVC"],
    outcome: [
      "A working budgeting app with secure login, goals and a full transaction history",
      "Learned to treat security and data correctness as design requirements, not extras",
      "What I'd improve next: give regular transactions the same locking and ownership checks that goals already have, and run on PostgreSQL or MySQL so the row locks actually apply (SQLite ignores them)"
    ]
  },
  {
    id: "fitforg",
    title: "FitForg",
    subtitle: "A fitness app that builds workouts around you",
    summary: "A mobile fitness app that asks a few quick questions, then gives you a workout plan, an exercise library, a calendar and progress tracking.",
    // Card cover: a row of phone screens (or one image, e.g. "images/fitforg/cover.png")
    cover: ["images/fitforg/welcome.jpg", "images/fitforg/home.jpg", "images/fitforg/exercises.jpg", "images/fitforg/calendar.jpg", "images/fitforg/profile.jpg"],
    tags: ["UI design", "Figma", "Wireframing", "Design system", "Mobile"],
    type: "Academic project",       // EDIT if it was personal
    team: "Solo project",           // EDIT if it was a team
    platform: "Mobile app",
    links: { prototype: "https://www.figma.com/proto/O0109VLelTvQlzGBsCdSnr/FitForg?page-id=0%3A1&node-id=71-4&p=f&viewport=15%2C272%2C0.14&t=wkTqaeywUcaGwsTK-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=182%3A39", live: "", code: "" },   // EDIT: paste your Figma prototype link
    purpose: "FitForg helps people train with a plan made for them. New users pick their gender, age and weight, and the app uses that to suggest exercises at the right level (beginner, intermediate or expert). From there they can browse exercises, schedule workouts on a calendar and follow their progress.",
    challenge: "Getting enough information to personalize workouts without making sign-up feel long or boring. The answer was short onboarding steps with one question per screen and large, easy controls.",
    role: ["Designed the full app: onboarding, login, home, exercises, calendar and profile", "Sketched low-fidelity wireframes for every screen first", "Built a style guide with colours, Poppins type scale and reusable buttons", "Chose the images and wrote the content for every screen"],
    wireframes: {
      text: "I started with low-fidelity wireframes to plan the layout and flow of each screen before adding colour, images and content.",
      captions: ["Age", "Calendar", "Exercises", "Gender", "Home", "Login", "Profile", "Sign up", "Weight", "Welcome"],
      images: [
        "images/wireframes/wf-01.png",
        "images/wireframes/wf-02.png",
        "images/wireframes/wf-03.png",
        "images/wireframes/wf-04.png",
        "images/wireframes/wf-05.png",
        "images/wireframes/wf-06.png",
        "images/wireframes/wf-07.png",
        "images/wireframes/wf-08.png",
        "images/wireframes/wf-09.png",
        "images/wireframes/wf-10.png"
      ]
    },
    keyScreensTitle: "Final design",
    keyScreens: [
      { src: "images/fitforg/welcome.jpg", caption: "Welcome" },
      { src: "images/fitforg/login.jpg", caption: "Login" },
      { src: "images/fitforg/signup.jpg", caption: "Sign up" },
      { src: "images/fitforg/gender.jpg", caption: "Gender" },
      { src: "images/fitforg/age.jpg", caption: "Age" },
      { src: "images/fitforg/weight.jpg", caption: "Weight" },
      { src: "images/fitforg/weight-units.jpg", caption: "Weight (LB / KG)" },
      { src: "images/fitforg/home.jpg", caption: "Home" },
      { src: "images/fitforg/exercises.jpg", caption: "Exercises" },
      { src: "images/fitforg/calendar.jpg", caption: "Calendar" },
      { src: "images/fitforg/profile.jpg", caption: "Profile" }
    ],
    styleGuide: {
      text: "A dark base with one bright orange accent, Poppins for all text, and rounded buttons used the same way on every screen.",
      images: [
        { src: "images/fitforg/colors-primary.png", caption: "Primary colours" },
        { src: "images/fitforg/colors-secondary.png", caption: "Secondary colours" },
        { src: "images/fitforg/typography.png", caption: "Typography: Poppins" },
        { src: "images/fitforg/buttons.png", caption: "Buttons" }
      ]
    },
    highlights: [
      { title: "Onboarding one question at a time", text: "Gender, age and weight each get their own screen with a big scroll picker, so setup feels quick and easy on a phone." },
      { title: "Dark theme, one accent", text: "Orange is saved for actions and key info, so buttons and the selected value always stand out against the dark background." }
    ],
    tools: ["Figma"],
    skills: ["UI design", "Wireframing", "Design systems", "Mobile layout"],
    outcome: [
      "A complete, consistent design for 11 screens, from the first welcome screen to the user's profile",
      "Learned how much faster design goes when the layout is planned in wireframes first",
      "Built my first small design system, and saw how reusing the same colours, type and buttons keeps an app feeling like one product"
    ]
  }
];

/* =====================================================================
   FRENCH VERSION OF THE PROJECTS
   Only the text is here. Images, links and colours come from PROJECTS.
   Lists of captions follow the same order as the English screenshots.
   ===================================================================== */
const PROJECTS_FR = {
  hamadidac: {
    title: "Portail Hamadidac",
    subtitle: "Un portail PHP fait à la main pour un fournisseur de matériel scientifique scolaire : back-office et commandes clients",
    summary: "Le personnel gère le catalogue, les comptes clients et les commandes; les écoles parcourent le catalogue, remplissent un panier et envoient des demandes de commande. PHP et MySQL avec un MVC écrit à la main, sans framework.",
    screens: ["Page d'accueil publique", "Accueil de l'administration", "Catalogue client", "Panier et demande de commande", "Admin : détail d'une commande", "Admin : produits"],
    tags: ["PHP 8", "MySQL", "MVC", "PDO", "Sécurité", "Responsive"],
    type: "Projet de cours · CST8268, Collège Algonquin",
    team: "Gestionnaire de projet et développeuse",
    platform: "Application web",
    purpose: "Hamadidac fournit du matériel scientifique et didactique aux écoles et aux laboratoires en Algérie (Béjaïa). Le portail a deux côtés : le personnel se connecte pour tenir à jour le catalogue, les comptes clients et les commandes, et les écoles clientes se connectent pour parcourir le catalogue, remplir un panier et envoyer une demande de commande.",
    challenge: "Construire une application sécurisée et bien organisée sans framework, avec deux types d'utilisateurs qui ne doivent jamais voir les pages de l'autre : routage, sessions, rôles, protection CSRF, téléversements et commandes fiables, tout écrit et compris à partir de zéro.",
    role: [
      "J'ai géré le projet et construit l'application, des diagrammes de flux, de la maquette et de la spécification technique jusqu'à la démo finale",
      "J'ai écrit la structure MVC à la main : un seul point d'entrée, un routeur, 11 contrôleurs, des modèles PDO et des vues",
      "J'ai conçu la base de données MySQL : rôles, administrateurs, catégories, produits, clients, articles du panier, commandes et lignes de commande",
      "J'ai élargi la portée au-delà du plan initial : catalogue client, panier, demandes de commande et gestion des commandes par l'administration",
      "J'ai refait l'interface avec une barre de navigation en haut, le vrai contenu de l'entreprise et des photos de produits, responsive jusqu'à 390 px",
      "Je l'ai présenté au Fall Technology Project Showcase d'Algonquin et à la démo finale du cours"
    ],
    stack: [
      { layer: "Langage", choice: "PHP 8, sans framework" },
      { layer: "Base de données", choice: "MySQL via PDO, vraies requêtes préparées" },
      { layer: "Serveur", choice: "Apache sur XAMPP, .htaccess envoie chaque requête à index.php" },
      { layer: "Architecture", choice: "MVC écrit à la main : Router → Auth → CSRF → contrôleur → modèle → vue" },
      { layer: "Front-end", choice: "HTML, CSS et JavaScript natif (recherche en direct, filtres, zone de dépôt d'images)" }
    ],
    highlights: [
      { title: "Deux portails, une connexion sécurisée", text: "Les administrateurs et les clients se connectent sur la même page mais arrivent dans des espaces séparés. Chaque route d'administration recharge le compte depuis la base de données et vérifie son rôle : un compte désactivé perd l'accès immédiatement." },
      { title: "Des commandes jamais à moitié enregistrées", text: "L'envoi d'un panier verrouille ses lignes, relit les prix et la disponibilité actuels, les copie dans la commande et vide le panier en une seule transaction. Si quelque chose échoue, tout est annulé." },
      { title: "La sécurité intégrée", text: "Expiration après 30 minutes d'inactivité, identifiant de session régénéré à la connexion, jeton CSRF sur chaque POST comparé en temps constant, requêtes préparées partout, validation côté serveur, et images téléversées vérifiées selon leur vrai type et limitées à 2 Mo." },
      { title: "Accessible et responsive", text: "Fonctionne jusqu'à 390 px de large, avec un focus clavier visible et le respect du mouvement réduit." }
    ],
    skills: ["Architecture MVC", "Sécurité web", "Transactions de base de données", "Conception de bases de données", "Gestion de projet"],
    outcome: [
      "Un portail complet : accueil admin, catégories, produits avec images, comptes clients et gestion des commandes, plus un catalogue client, un panier et un historique de commandes",
      "Présenté au Fall Technology Project Showcase (décembre 2026) et à la démo finale du cours CST8268",
      "Une vraie compréhension de ce qu'un framework fait pour nous, du routage aux sessions et au CSRF, parce que j'ai construit chaque pièce moi-même"
    ]
  },
  gradebook: {
    title: "Build and Breach : GradeBook",
    subtitle: "Un carnet de notes sécurisé qu'une autre équipe a essayé de pirater",
    summary: "Un projet de sécurité en équipe, en deux phases : construire un carnet de notes qui résiste aux attaques, puis tenter de pirater celui d'une autre équipe. Une API JSON et un site PHP qui communiquent uniquement en HTTPS, dans Docker.",
    screens: ["Enseignant : notes d'un travail", "Étudiant : mes notes", "Admin : utilisateurs", "Enseignant : note, commentaire et fichier de rétroaction", "Admin : cours", "Connexion"],
    tags: ["PHP", "API REST", "Docker", "HTTPS", "OWASP", "Tests de sécurité"],
    type: "Projet d'équipe · Collège Algonquin, automne 2026",
    team: "Projet d'équipe",
    platform: "Application web + API JSON",
    purpose: "Un carnet de notes pour une école : les admins gèrent les utilisateurs et les cours, les enseignants entrent les notes, commentaires et fichiers de rétroaction de leurs propres cours, et les étudiants ne voient que leurs propres résultats. Le cours demandait de le construire de façon sécurisée (phase 1), d'attaquer la version d'une autre équipe (phase 2), puis de corriger ce que les attaquants avaient trouvé (phase 3).",
    challenge: "Chaque règle devait tenir face à d'autres étudiants qui connaissaient l'énoncé, les comptes de démonstration et notre code. Aucun framework n'était permis : chaque contrôle de sécurité devait être écrit par l'équipe.",
    role: [
      "J'ai dirigé le site web (client) : j'ai choisi son design et je l'ai construit avec l'aide de l'IA, chaque étape étant consignée dans le journal IA du projet comme l'exigeait l'énoncé",
      "J'ai lancé et testé le site dans Docker avec la vraie API, puis je l'ai partagé avec l'équipe par une pull request",
      "J'ai révisé le code fusionné et repéré ce qui manquait encore pour la phase 1",
      "En phase 2, j'ai attaqué le carnet de notes d'une autre équipe et consigné chaque tentative dans un journal d'attaques"
    ],
    stack: [
      { layer: "API", choice: "PHP natif, SQLite (tables STRICT) via PDO, ORM écrit à la main" },
      { layer: "Site web", choice: "PHP, MVC, formulaires générés côté serveur, aucun JavaScript, CSS sur mesure" },
      { layer: "Transport", choice: "HTTPS uniquement; le site vérifie le certificat de l'API" },
      { layer: "Exécution", choice: "Docker Compose : API, site web et Mailpit pour les courriels" },
      { layer: "Tests", choice: "Tests unitaires et fonctionnels Pest, plus des tests sur les vrais conteneurs" }
    ],
    highlights: [
      { title: "Tout refuser par défaut", text: "L'API décide qui peut appeler une route selon son premier segment (admin, enseignant ou étudiant) et vérifie que chaque objet appartient à l'appelant. Tout ce qui n'est pas permis reçoit le même 404 : un attaquant ne peut pas distinguer « n'existe pas » de « pas à vous »." },
      { title: "Uniquement du SQL préparé, imposé", text: "La connexion à la base refuse toute requête non préparée, et un test parcourt le code à la recherche de raccourcis. Les identifiants sont des UUID aléatoires et les fichiers téléversés reçoivent des noms aléatoires sans extension." },
      { title: "Un site web renforcé", text: "Cookie de session __Host- (Secure, HttpOnly, SameSite=Strict), jeton CSRF dans chaque formulaire, chaque valeur encodée à l'affichage, et une Content Security Policy qui n'autorise aucun script." },
      { title: "Il a résisté à l'attaque", text: "L'autre équipe a fait 58 tentatives. 53 ont échoué (injection SQL, XSS, CSRF, téléversements, sessions, autorisations). Les 5 qui ont réussi venaient d'un seul mot de passe admin divulgué, et chaque étape de cette chaîne a été corrigée à la racine." }
    ],
    skills: ["Sécurité web", "OWASP Top 10", "Modélisation des menaces (STRIDE)", "Tests d'intrusion", "Travail d'équipe"],
    outcome: [
      "Construit et documenté : modèle de menaces STRIDE, liste de contrôle OWASP Top 10, rapport de tests de sécurité et plus de 250 tests automatisés",
      "Phase 3 : un rapport de correction des trois failles, chaque correctif vérifié contre l'attaque d'origine",
      "J'ai appris à penser comme un attaquant : le point faible n'était pas le code qu'on avait renforcé, mais un mot de passe oublié dans les tests"
    ]
  },
  northbridge: {
    subtitle: "Un site web complet pour une agence de marketing d'influence",
    summary: "Une plateforme Next.js qui met en relation des marques et des créateurs vérifiés : candidatures des marques et des créateurs, répertoire de créateurs, services, études de cas et blogue, avec base de données, authentification et courriels.",
    screens: ["Accueil : en-tête avec des fiches de créateurs", "Ce que nous faisons", "Réseau de créateurs", "Études de cas", "Pour les influenceurs", "Formulaire de prise de rendez-vous"],
    type: "Projet personnel · En cours",
    team: "Projet solo",
    platform: "Application web",
    links: { liveLabel: "Voir le site (en cours)" },
    purpose: "NorthBridge est une agence de marketing d'influence qui jumelle des marques avec des créateurs vérifiés, gère les campagnes de A à Z et en présente les résultats. Le site doit parler à deux publics à la fois : les marques qui cherchent des créateurs, et les créateurs qui cherchent des partenariats justes et réguliers.",
    challenge: "Construire un seul site qui sert à la fois de site marketing et de vraie application, avec des formulaires qui enregistrent dans une base de données, envoient des courriels et se trouvent derrière un accès sécurisé par rôle, tout en restant rapide et soigné.",
    role: [
      "J'ai conçu et construit tout le site moi-même, front-end et back-end",
      "J'ai créé un système de design sur mesure en bleu marine et bleu électrique avec Tailwind CSS",
      "J'ai construit les parcours de candidature des marques et des créateurs, avec une validation partagée entre le client et le serveur",
      "J'ai mis en place la base de données, l'authentification par rôle, les courriels transactionnels et le déploiement"
    ],
    stack: [
      { layer: "Framework", choice: "Next.js 14 (App Router, React 18, TypeScript)" },
      { layer: "Styles", choice: "Tailwind CSS avec un système de design sur mesure bleu marine / bleu électrique" },
      { layer: "Animation", choice: "Framer Motion (respecte le réglage de mouvement réduit)" },
      { layer: "Base de données", choice: "PostgreSQL via Prisma (compatible Supabase)" },
      { layer: "Authentification", choice: "Sessions JWT sur mesure (jose) + bcryptjs, accès par rôle" },
      { layer: "Courriels", choice: "Resend, avec repli sur la console en développement" },
      { layer: "Validation", choice: "Zod, un seul schéma partagé par le client et le serveur" },
      { layer: "Fichiers", choice: "Stockage local privé (Supabase Storage en production)" },
      { layer: "Déploiement", choice: "Vercel + Postgres géré" }
    ],
    highlights: [
      { title: "Un schéma, deux côtés", text: "Les schémas Zod sont partagés par les formulaires et l'API : les mêmes règles vérifient les données dans le navigateur et sur le serveur, sans validation en double." },
      { title: "Une authentification faite maison", text: "Les sessions sont des JWT signés (jose), avec des mots de passe hachés par bcrypt et un accès par rôle, plutôt qu'un service d'authentification tout fait." },
      { title: "Des animations qui respectent les utilisateurs", text: "Les animations Framer Motion se désactivent automatiquement pour les personnes qui préfèrent moins de mouvement." },
      { title: "Fonctionne en local comme en production", text: "En développement, les courriels s'affichent dans la console et les fichiers vont dans un stockage local : l'application tourne partout sans configuration supplémentaire." }
    ],
    skills: ["Développement full-stack", "Authentification et sécurité", "Conception de bases de données", "Systèmes de design", "Accessibilité"],
    outcome: [
      "Un vrai site, construit pour une vraie agence, que j'ai conçu, développé et déployé moi-même",
      "Une expérience concrète de toute la pile : interface, routes d'API, base de données, authentification, courriels et déploiement",
      "Toujours en évolution : je continue d'ajouter des fonctionnalités et de peaufiner"
    ]
  },
  saveup: {
    subtitle: "Une application de budget personnel construite en pensant d'abord à la sécurité",
    summary: "Une application de budget Laravel + Livewire : noter ses revenus et dépenses, créer des objectifs d'épargne et suivre ses progrès, derrière une connexion à deux facteurs par courriel.",
    screens: ["Tableau de bord", "Transactions", "Objectifs d'épargne", "Détail et historique d'un objectif", "Ajouter une transaction", "Connexion"],
    tags: ["Laravel 12", "Livewire 3", "PHP", "Tailwind CSS", "Sécurité", "2FA"],
    type: "Projet de synthèse · Collège Algonquin, hiver 2026",
    team: "Équipe de 4",
    platform: "Application web",
    purpose: "SaveUp est une application de budget personnel. On définit un solde de départ, on note ses revenus et dépenses par catégorie, et on crée des objectifs d'épargne dans lesquels on peut déposer ou retirer de l'argent. Le tableau de bord montre le solde actuel, la progression de chaque objectif et l'activité récente.",
    challenge: "Le thème du projet de synthèse était la sécurité : elle ne pouvait pas être pensée après coup. Une application d'argent doit aussi garder des soldes exacts, même quand deux requêtes essaient de modifier le même compte en même temps.",
    role: [
      "J'ai travaillé dans une équipe de quatre avec Git, en répartissant les fonctionnalités et en révisant le code des autres",
      "J'ai construit des pages en composants Livewire : une classe PHP plus une vue Blade, sans framework JavaScript séparé"
    ],
    stack: [
      { layer: "Framework", choice: "Laravel 12 + Livewire 3 sur PHP 8.2+" },
      { layer: "Vues", choice: "Blade + Tailwind CSS, compilé avec Vite" },
      { layer: "Authentification", choice: "Laravel Fortify + code à usage unique par courriel (2FA)" },
      { layer: "Base de données", choice: "ORM Eloquent, SQLite en développement" },
      { layer: "Interactivité", choice: "Composants Livewire côté serveur, aucune API séparée" }
    ],
    highlights: [
      { title: "Connexion à deux facteurs par courriel", text: "Après un bon mot de passe, l'application envoie par courriel un code à 6 chiffres qui expire après 10 minutes. Le code est stocké haché avec bcrypt, jamais en clair, et un middleware sur mesure bloque chaque page tant qu'il n'est pas vérifié. Les connexions sont limitées à 5 essais par minute par courriel et par adresse IP." },
      { title: "Des mouvements d'argent fiables", text: "Déposer dans un objectif ou en retirer se fait dans une transaction de base de données, avec un verrou sur l'utilisateur et sur l'objectif. Le solde est vérifié sous le verrou, les dépôts sont plafonnés à ce qui reste, et chaque mouvement laisse une trace d'audit." },
      { title: "Une architecture simple", text: "Pas d'API ni de framework front-end séparés : Livewire gère l'interactivité côté serveur, ce qui garde chaque page petite et facile à suivre." }
    ],
    skills: ["Authentification sécurisée", "Transactions de base de données", "Concurrence", "Travail d'équipe", "MVC"],
    outcome: [
      "Une application de budget fonctionnelle avec connexion sécurisée, objectifs et historique complet des transactions",
      "J'ai appris à traiter la sécurité et l'exactitude des données comme des exigences de conception, pas comme des extras",
      "Ce que j'améliorerais ensuite : donner aux transactions ordinaires les mêmes verrous et vérifications de propriété que les objectifs, et passer à PostgreSQL ou MySQL pour que les verrous s'appliquent vraiment (SQLite les ignore)"
    ]
  },
  fitforg: {
    subtitle: "Une application de mise en forme qui construit les entraînements autour de vous",
    summary: "Une application mobile de mise en forme qui pose quelques questions rapides, puis propose un plan d'entraînement, une bibliothèque d'exercices, un calendrier et un suivi des progrès.",
    tags: ["Design UI", "Figma", "Maquettes filaires", "Système de design", "Mobile"],
    type: "Projet scolaire",
    team: "Projet solo",
    platform: "Application mobile",
    purpose: "FitForg aide les gens à s'entraîner avec un plan fait pour eux. Les nouveaux utilisateurs choisissent leur genre, leur âge et leur poids, et l'application s'en sert pour suggérer des exercices au bon niveau (débutant, intermédiaire ou expert). Ensuite, ils peuvent parcourir les exercices, planifier leurs entraînements dans un calendrier et suivre leurs progrès.",
    challenge: "Obtenir assez d'informations pour personnaliser les entraînements sans rendre l'inscription longue ou ennuyeuse. La réponse : de courtes étapes d'accueil, une question par écran, avec de grands contrôles faciles à utiliser.",
    role: [
      "J'ai conçu toute l'application : accueil, connexion, page principale, exercices, calendrier et profil",
      "J'ai d'abord dessiné des maquettes filaires basse fidélité pour chaque écran",
      "J'ai créé un guide de style avec les couleurs, l'échelle typographique Poppins et des boutons réutilisables",
      "J'ai choisi les images et rédigé le contenu de chaque écran"
    ],
    wireframes: {
      text: "J'ai commencé par des maquettes filaires basse fidélité pour planifier la mise en page et l'enchaînement de chaque écran avant d'ajouter les couleurs, les images et le contenu.",
      captions: ["Âge", "Calendrier", "Exercices", "Genre", "Accueil", "Connexion", "Profil", "Inscription", "Poids", "Bienvenue"]
    },
    keyScreensTitle: "Design final",
    keyScreens: ["Bienvenue", "Connexion", "Inscription", "Genre", "Âge", "Poids", "Poids (LB / KG)", "Accueil", "Exercices", "Calendrier", "Profil"],
    styleGuide: {
      text: "Une base sombre avec un seul accent orange vif, Poppins pour tout le texte, et des boutons arrondis utilisés de la même façon sur chaque écran.",
      images: ["Couleurs principales", "Couleurs secondaires", "Typographie : Poppins", "Boutons"]
    },
    highlights: [
      { title: "Une question à la fois", text: "Le genre, l'âge et le poids ont chacun leur écran avec un grand sélecteur à défilement : la configuration est rapide et facile sur un téléphone." },
      { title: "Thème sombre, un seul accent", text: "L'orange est réservé aux actions et aux informations clés : les boutons et la valeur choisie ressortent toujours sur le fond sombre." }
    ],
    skills: ["Design UI", "Maquettes filaires", "Systèmes de design", "Mise en page mobile"],
    outcome: [
      "Un design complet et cohérent de 11 écrans, de l'écran de bienvenue jusqu'au profil",
      "J'ai appris à quel point le design avance plus vite quand la mise en page est planifiée d'abord en maquettes filaires",
      "J'ai construit mon premier petit système de design et vu comment réutiliser les mêmes couleurs, polices et boutons donne l'impression d'un seul produit"
    ]
  }
};

/* =====================================================================
   LANGUAGE (English / French)
   The page's English text is in index.html; the French text is below.
   To change a French sentence, edit it here.
   ===================================================================== */
const UI = {
  en: {
    viewDetails: "View details", more: n => `+${n} more`, project: "Project",
    prototype: "View prototype", live: "Live demo", code: "View code",
    purpose: "Purpose", challenge: "The challenge", role: "My role", highlights: "Highlights",
    flows: "User flows", wireframes: "Wireframes", wireframe: "Wireframe", screen: "screen",
    keyScreens: "Key screens", styleGuide: "Style guide", stack: "Tech stack",
    tools: "Tools used", skills: "Skills demonstrated", outcome: "Outcome",
    prev: "Previous", next: "Next", others: "Other projects", close: "Close",
    copy: "Copy email", copied: "Copied", selected: "Selected. Press Ctrl+C",
    switchTo: "FR", switchLabel: "Afficher le site en français", switchLang: "fr",
    pageTitle: "Liza Hamadi | Full-Stack Developer",
    pageDesc: "Liza Hamadi, full-stack developer in Ottawa. Projects, skills and contact."
  },
  fr: {
    viewDetails: "Voir le projet", more: n => `+${n} autres`, project: "Projet",
    prototype: "Voir le prototype", live: "Voir le site", code: "Voir le code",
    purpose: "Objectif", challenge: "Le défi", role: "Mon rôle", highlights: "Points forts",
    flows: "Parcours utilisateur", wireframes: "Maquettes filaires", wireframe: "Maquette filaire", screen: "écran",
    keyScreens: "Écrans clés", styleGuide: "Guide de style", stack: "Pile technique",
    tools: "Outils utilisés", skills: "Compétences démontrées", outcome: "Résultat",
    prev: "Précédent", next: "Suivant", others: "Autres projets", close: "Fermer",
    copy: "Copier le courriel", copied: "Copié", selected: "Sélectionné. Appuyez sur Ctrl+C",
    switchTo: "EN", switchLabel: "View the site in English", switchLang: "en",
    pageTitle: "Liza Hamadi | Développeuse full-stack",
    pageDesc: "Liza Hamadi, développeuse full-stack à Ottawa. Projets, compétences et contact.",
    page: {
      "skip": "Aller au contenu principal",
      "nav.work": "Projets", "nav.about": "À propos", "nav.skills": "Compétences", "nav.contact": "Contact",
      "hero.kicker": "Développeuse full-stack",
      "hero.title": "Je crée des applications web propres et sécurisées<br><span>du design à la base de données.</span>",
      "work.label": "Travaux choisis", "work.title": "Projets",
      "work.lead": "Ouvrez un projet pour voir toute l'histoire : le problème, mon rôle, comment je l'ai construit et le résultat.",
      "about.label": "À propos", "about.title": "Bonjour, moi c'est Liza.",
      "about.copy": `<p>Je suis développeuse full-stack, diplômée en <strong>Développement Web et applications Internet</strong> du Collège Algonquin (décembre 2026).</p>
        <p>De janvier à août 2026, j'ai travaillé à distance comme <strong>stagiaire coop en développement web à l'ACPM</strong>, où j'ai pu construire pour de vrais utilisateurs aux côtés d'une équipe de développement professionnelle. Depuis août 2026, je travaille aussi à temps partiel comme <strong>assistante en design UI/UX chez PerPalate</strong>, où j'aide les fondateurs à concevoir la nouvelle image de leur café d'Ottawa.</p>
        <p>Je construis les deux côtés d'une application web, de la base de données et de la sécurité jusqu'à l'interface que les gens utilisent, et j'aime mener un projet des premières maquettes filaires jusqu'au produit fini.</p>
        <p>Je cherche un poste de développeuse junior où je pourrai continuer d'apprendre et livrer un travail qui compte. En dehors du code, vous me trouverez au <strong>volleyball</strong> ou en <strong>randonnée</strong>.</p>`,
      "skills.label": "Compétences", "skills.title": "Avec quoi je travaille",
      "skills.catalog": `<div class="group" style="--c:var(--violet)"><h3>Front-end</h3><ul><li>HTML et CSS</li><li>JavaScript</li><li>React et Next.js</li><li>TypeScript</li><li>Tailwind CSS</li><li>Accessibilité</li></ul></div>
      <div class="group" style="--c:var(--teal)"><h3>Back-end</h3><ul><li>Node.js</li><li>PHP et Laravel</li><li>MySQL</li><li>API REST</li><li>PostgreSQL et Prisma</li><li>Authentification (JWT)</li></ul></div>
      <div class="group" style="--c:var(--coral)"><h3>Outils</h3><ul><li>Git et GitHub</li><li>VS Code</li><li>Docker</li><li>Figma</li></ul></div>
      <div class="group" style="--c:var(--lilac)"><h3>Savoir-être</h3><ul><li>Service à la clientèle</li><li>Travail d'équipe à distance</li><li>Communication claire</li></ul></div>`,
      "contact.label": "Contact", "contact.title": "Travaillons ensemble.",
      "contact.lead": "Je cherche un poste de développeuse full-stack ou web junior. Le courriel est le moyen le plus rapide de me joindre.",
      "contact.copy": "Copier le courriel", "contact.resume": "CV (PDF)",
      "footer.made": "Codé à la main en HTML, CSS et JavaScript",
      "cs.back": "Retour au portfolio"
    }
  }
};

let lang = "en";
const T = key => UI[lang][key];

/* A project in the current language: the French text replaces the English, everything else stays. */
function merge(base, over) {
  if (over === undefined) return base;
  if (Array.isArray(base) && Array.isArray(over)) {
    return base.map((b, k) => typeof over[k] === "string" && b && typeof b === "object" ? { ...b, caption: over[k] }
      : (b && typeof b === "object" && over[k] && typeof over[k] === "object") ? merge(b, over[k]) : (over[k] ?? b));
  }
  if (base && typeof base === "object" && over && typeof over === "object" && !Array.isArray(over)) {
    const out = { ...base };
    for (const k in over) out[k] = merge(base[k], over[k]);
    return out;
  }
  return over;
}
const P = i => lang === "fr" ? merge(PROJECTS[i], PROJECTS_FR[PROJECTS[i].id]) : PROJECTS[i];
/* ===================================================================== */

const COLORS = ["#a99bff", "#3fe0c5", "#ff9a85"]; // accent per project, cycles
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const has = v => Array.isArray(v) ? v.length > 0 : !!v;

const I = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const icon = {
  type: I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  team: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18.5 14.8c1.6.8 2.7 2.6 3 5.2"/>'),
  platform: I('<rect x="4" y="4" width="16" height="11" rx="2"/><path d="M2 19h20"/>'),
  arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  live: I('<path d="M7 17L17 7M8 7h9v9"/>'),
  code: I('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'),
  proto: I('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>'),
  target: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'),
  bulb: I('<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"/>'),
  user: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  palette: I('<path d="M12 3a9 9 0 100 18c1 0 1.5-.7 1.5-1.5 0-1.2-1-1.5-1-2.5s.8-1.5 2-1.5H17a4 4 0 004-4c0-4.7-4-8.5-9-8.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15.5" cy="7.5" r="1"/>'),
  flow: I('<rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M6 9v4a2 2 0 002 2h7"/>'),
  screens: I('<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'),
  tool: I('<path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.5-2.5z"/>'),
  star: I('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
  rocket: I('<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 4-8 11-9 0 7-5 10-9 11zM15 9h.01"/>')
};
const img = (src, alt, hint) => src
  ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`
  : `<div class="ph">${esc(hint)}</div>`;
const chips = (list, cls = "stack") => `<ul class="${cls}">${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
const metaList = p => `<ul class="meta">
  ${p.type ? `<li>${icon.type}${esc(p.type)}</li>` : ""}
  ${p.team ? `<li>${icon.team}${esc(p.team)}</li>` : ""}
  ${p.platform ? `<li>${icon.platform}${esc(p.platform)}</li>` : ""}
</ul>`;

const wfList = p => (p.wireframes && p.wireframes.images) || [];
const phoneRow = list => `<div class="wf-cover">${list.slice(0, 5).map(src => `<img src="${esc(src)}" alt="" loading="lazy">`).join("")}</div>`;
const coverHTML = p => {
  if (Array.isArray(p.cover) && p.cover.length) return phoneRow(p.cover).replace("wf-cover", "wf-cover phones");
  if (p.cover || !wfList(p).length) return img(p.cover, p.title, "Add a cover image\nimages/" + (p.id || "project") + ".png");
  return `<div class="wf-cover">${wfList(p).slice(0, 5).map(src => `<img src="${esc(src)}" alt="" loading="lazy">`).join("")}</div>`;
};

/* ---------- Project cards ---------- */
const grid = document.getElementById("projects");
grid.classList.toggle("solo", PROJECTS.length === 1);
grid.classList.toggle("duo", PROJECTS.length > 1 && PROJECTS.length % 2 === 0);
function renderCards() {
grid.innerHTML = "";
PROJECTS.forEach((base, i) => {
  const p = P(i);
  const shown = (p.tags || []).slice(0, 3), extra = (p.tags || []).length - shown.length;
  const card = document.createElement("article");
  card.className = "pcard reveal";
  card.style.setProperty("--c", COLORS[i % COLORS.length]);
  card.style.transitionDelay = (i % 3) * .06 + "s";
  card.innerHTML = `
    <div class="cover">${coverHTML(p)}</div>
    <div class="pbody">
      <h3>${esc(p.title)}</h3>
      <p class="sum">${esc(p.summary)}</p>
      <ul class="tags">${shown.map(t => `<li>${esc(t)}</li>`).join("")}${extra > 0 ? `<li class="more">${T("more")(extra)}</li>` : ""}</ul>
      ${metaList(p)}
      <span class="spacer"></span>
      <button class="view" type="button">${T("viewDetails")} ${icon.arrow}</button>
    </div>`;
  card.querySelector(".view").addEventListener("click", e => openProject(i, e.currentTarget));
  card.querySelector(".cover").addEventListener("click", () => openProject(i, card.querySelector(".view")));
  card.querySelector(".cover").style.cursor = "pointer";
  grid.append(card);
});
}
renderCards();

/* ---------- Case study window ---------- */
const panel = document.getElementById("panel"), cs = document.getElementById("cs"), out = document.getElementById("cs-content");
let current = 0, opener = null;

function shots(list, n, ar) {
  return `<div class="shots" style="--n:${n};--ar:${ar}">${list.map(s =>
    `<figure><div class="img">${img(s.src, s.caption, "Add a screenshot")}</div>${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`;
}
function box(ic, title, inner) { return `<section class="box"><h3>${ic}${esc(title)}</h3>${inner}</section>`; }

function openProject(i, from) {
  current = i; if (from) opener = from;
  const p = P(i), L = p.links || {};
  cs.style.setProperty("--c", COLORS[i % COLORS.length]);

  const linkBtns = [
    L.prototype && `<a class="linkbtn" href="${esc(L.prototype)}" target="_blank" rel="noopener">${icon.proto}${T("prototype")}</a>`,
    L.live && `<a class="linkbtn" href="${esc(L.live)}" target="_blank" rel="noopener">${icon.live}${esc(L.liveLabel || T("live"))}</a>`,
    L.code && `<a class="linkbtn" href="${esc(L.code)}" target="_blank" rel="noopener">${icon.code}${T("code")}</a>`
  ].filter(Boolean);

  out.innerHTML = `
    <header class="cs-hero">
      <p class="kind">${esc(p.type || T("project"))}</p>
      <h2 id="cs-title">${esc(p.title)}</h2>
      ${p.subtitle ? `<p class="sub">${esc(p.subtitle)}</p>` : ""}
      ${metaList(p)}
      ${Array.isArray(p.cover) && p.cover.length ? `<div class="cs-phones">${phoneRow(p.cover)}</div>` : ""}
    </header>
    <div class="cs-body">
      ${has(p.screens) ? shots(p.screens, Math.min(p.screens.length, 3), "16/10") : ""}
      ${linkBtns.length ? `<div class="links3">${linkBtns.join("")}</div>` : ""}
      ${(p.purpose || p.challenge) ? `<div class="two">
        ${p.purpose ? box(icon.target, T("purpose"), `<p>${esc(p.purpose)}</p>`) : ""}
        ${p.challenge ? box(icon.bulb, T("challenge"), `<p>${esc(p.challenge)}</p>`) : ""}
      </div>` : ""}
      ${has(p.role) ? box(icon.user, T("role"), `<ul class="bullets${p.role.length < 3 ? " one" : ""}">${p.role.map(r => `<li>${esc(r)}</li>`).join("")}</ul>`) : ""}
      ${has(p.highlights) ? box(icon.palette, T("highlights"), `<div class="hl">${p.highlights.map(h => `<div><h4>${esc(h.title)}</h4><p>${esc(h.text)}</p></div>`).join("")}</div>`) : ""}
      ${has(p.flow) ? box(icon.flow, T("flows"), `<div class="flows">${p.flow.map(f => `<div class="flow"><b>${esc(f.name)}</b><span>${esc(f.steps)}</span></div>`).join("")}</div>`) : ""}
      ${wfList(p).length ? box(icon.screens, T("wireframes"), `${p.wireframes.text ? `<p class="wf-intro">${esc(p.wireframes.text)}</p>` : ""}<div class="wf-strip">${wfList(p).map((src, k) => {
        const cap = (p.wireframes.captions || [])[k] || "";
        return `<figure><a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${T("wireframe")}: ${esc(cap || T("screen") + " " + (k + 1))}" loading="lazy"></a>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`;
      }).join("")}</div>`) : ""}
      ${has(p.keyScreens) ? box(icon.screens, p.keyScreensTitle || T("keyScreens"), `<div class="phone-grid">${p.keyScreens.map(s => `<figure><a href="${esc(s.src)}" target="_blank" rel="noopener">${img(s.src, s.caption, "Add a screen")}</a>${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`) : ""}
      ${p.styleGuide && has(p.styleGuide.images) ? box(icon.palette, T("styleGuide"), `${p.styleGuide.text ? `<p class="wf-intro">${esc(p.styleGuide.text)}</p>` : ""}<div class="guide-grid">${p.styleGuide.images.map(s => `<figure><a href="${esc(s.src)}" target="_blank" rel="noopener">${img(s.src, s.caption, "")}</a>${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`) : ""}
      ${has(p.stack) ? box(icon.tool, T("stack"), `<dl class="stack-table">${p.stack.map(r => `<div><dt>${esc(r.layer)}</dt><dd>${esc(r.choice)}</dd></div>`).join("")}</dl>`) : ""}
      ${(has(p.tools) || has(p.skills)) ? `<div class="two">
        ${has(p.tools) ? box(icon.tool, T("tools"), chips(p.tools, "stack accent")) : ""}
        ${has(p.skills) ? box(icon.star, T("skills"), chips(p.skills)) : ""}
      </div>` : ""}
      ${has(p.outcome) ? box(icon.rocket, T("outcome"), `<ul class="bullets one">${p.outcome.map(o => `<li>${esc(o)}</li>`).join("")}</ul>`) : ""}
      ${PROJECTS.length > 1 ? `<nav class="cs-nav" aria-label="${T("others")}">
        <button type="button" id="cs-prev" ${i === 0 ? "disabled" : ""}>← ${i > 0 ? esc(P(i - 1).title) : T("prev")}</button>
        <button type="button" id="cs-next" ${i === PROJECTS.length - 1 ? "disabled" : ""}>${i < PROJECTS.length - 1 ? esc(P(i + 1).title) : T("next")} →</button>
      </nav>` : ""}
    </div>`;
  out.querySelector("#cs-prev")?.addEventListener("click", () => openProject(clamp(current - 1, 0, PROJECTS.length - 1)));
  out.querySelector("#cs-next")?.addEventListener("click", () => openProject(clamp(current + 1, 0, PROJECTS.length - 1)));
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
document.getElementById("cs-close").addEventListener("click", () => panel.close());
document.getElementById("cs-back").addEventListener("click", () => panel.close());
panel.addEventListener("click", e => { if (e.target === panel) panel.close(); });
panel.addEventListener("close", () => opener && opener.focus());

/* ---------- Nav: border after scrolling, highlight the current section ---------- */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("solid", scrollY > 10);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const links = [...document.querySelectorAll(".nav ul a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { const i = sections.indexOf(e.target); links.forEach((a, k) => a.classList.toggle("on", k === i)); }
}), { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => s && spy.observe(s));

/* ---------- Reveal on scroll (only hides things that start below the screen) ---------- */
document.querySelectorAll(".group, .about-copy").forEach(el => el.classList.add("reveal"));
if (!reduce && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove("pre"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); io.observe(el); }
  });
}

/* ---------- Copy email ---------- */
const copyBtn = document.getElementById("copy");
copyBtn.addEventListener("click", () => {
  const addr = document.getElementById("addr");
  const done = () => { copyBtn.textContent = T("copied"); setTimeout(() => (copyBtn.textContent = T("copy")), 1800); };
  const fallback = () => {
    const range = document.createRange(); range.selectNodeContents(addr);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
    copyBtn.textContent = T("selected");
  };
  try { navigator.clipboard.writeText(addr.textContent.trim()).then(done, fallback); } catch (e) { fallback(); }
});

/* ---------- Language switch ---------- */
const pageEn = {};
document.querySelectorAll("[data-i18n]").forEach(el => (pageEn[el.dataset.i18n] = el.innerHTML));
const langBtn = document.getElementById("lang");

function setLang(next, save = true) {
  lang = next === "fr" ? "fr" : "en";
  document.documentElement.lang = lang;
  document.title = T("pageTitle");
  document.querySelector('meta[name="description"]')?.setAttribute("content", T("pageDesc"));
  const page = UI.fr.page;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    el.innerHTML = lang === "fr" && page[k] ? page[k] : pageEn[k];
  });
  document.querySelector('[data-i18n="contact.resume"]')?.setAttribute("href", lang === "fr" ? "resume-fr.pdf" : "resume.pdf");
  document.getElementById("cs-close").setAttribute("aria-label", T("close"));
  langBtn.textContent = T("switchTo");
  langBtn.setAttribute("lang", T("switchLang"));
  langBtn.setAttribute("aria-label", T("switchLabel"));
  renderCards();
  if (panel.open) openProject(current);
  if (save) { try { localStorage.setItem("lang", lang); } catch (e) {} }
}
langBtn.addEventListener("click", () => setLang(lang === "fr" ? "en" : "fr"));

/* Start: ?lang=fr in the link, then the visitor's last choice, then their browser language. */
(() => {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const start = fromUrl || saved || ((navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en");
  if (start === "fr") setLang("fr", false);
})();
