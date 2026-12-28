export const EMAIL = "bilal002ta@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/muhammad-bilal-b6a48b260/";
export const GITHUB = "https://github.com/bilalTariq00";
export const CV = "/Muhammad_Bilal_CV.pdf";

export const roles = ["Full stack developer", "Next.js developer", "Backend developer", "AI product builder"];

export const featured = [
  {
    name: "LifeMatch",
    image: "life-match",
    url: "https://www.life-match.com/",
    text: "A real estate site for finding a home to rent or buy, short term or long, with radius search on the map, saved wishlists and listings from owners.",
    built: "React, Google Maps",
  },
  {
    name: "Leads Pedio",
    image: "leads-pedio",
    url: "https://leadspedio.com/",
    text: "The site for a pay-per-call marketing company, with separate paths for buyers and publishers and a page for each industry they serve.",
    built: "Next.js, React, Tailwind CSS, Motion",
  },
  {
    name: "Green Edge Energy",
    image: "green-edge",
    url: "https://www.greenedgeenergy.com.au/",
    text: "Commercial refrigeration, air conditioning and electrical work in Victoria, Australia. Visitors can ask for a free quote or call from any page.",
    built: "Next.js, React",
  },
  {
    name: "The Techsperts",
    image: "techsperts",
    url: "https://thetechsperts.co/",
    text: "A technical support partner for pay-per-call agencies, covering call tracking, routing, integrations and reporting.",
    built: "Next.js, React",
  },
  {
    name: "UV Rubbers",
    image: "uv-rubbers",
    url: "https://uvrubbers.com.au/",
    text: "An Australian supplier of roof seal kits. The site sells the products and takes requests for trade pricing.",
    built: "Next.js, React",
  },
];

export const more = [
  { name: "Vyntril", image: "vyntril", url: "https://vyntril.com/", text: "Workday consulting partner" },
  { name: "LeanLinking", image: "leanlinking", url: "https://leanlinking.com/", text: "Supplier management software, on WordPress" },
  { name: "Leadnova", image: "leadnova", url: "https://leadnovamarketing.com/", text: "Inbound call marketing" },
  { name: "Vantage CAD", image: "vantage-cad", url: "https://vantagecadservices.com/", text: "CAD and BIM production support" },
  { name: "Headgear Hub", image: "headgear-hub", url: "https://headgear-hub.vercel.app/", text: "Demo headphone store" },
  { name: "Restaurant Menu", image: "restaurant-menu", url: "https://restaurant-menu-navy-six.vercel.app/", text: "Demo restaurant site" },
];

const play = (id) => `https://play.google.com/store/apps/details?id=${id}`;

const rinova = {
  name: "Rinova",
  text: "Multi-tenant API for healthcare billing at Edge: each client's data kept apart, role-based access, audit records and sign-in with MFA.",
};

// Each door opens into a room. Projects without an image hang as text.
export const doors = [
  {
    name: "Frontend",
    skills: "React, Next.js, TypeScript, Tailwind CSS, server rendering and shared component libraries.",
    projects: [
      ...[...featured, ...more].map((p) => ({ ...p, image: `/work/${p.image}.webp` })),
      { name: "Chaos Ground", text: "Full interface redesign of a PS4 and PS5 gaming website, in React." },
    ],
  },
  {
    name: "Backend",
    skills: "Node.js, Express, MongoDB, PostgreSQL, REST APIs, AWS, Auth0, Jest and Supertest.",
    projects: [
      rinova,
      { name: "SozoRock Health", url: "https://sozorockhealth.com/", text: "Online healthcare with appointment booking and patient history, plus a provider portal that manages availability." },
      { name: "Devatopse", text: "DevOps platform with S3 storage, event triggers and role-based permissions, on AWS." },
      { name: "AmnisX Capital", text: "Users pay down debt by watching videos, with dashboards that track balance and progress." },
    ],
  },
  {
    name: "Real time",
    skills: "Socket.IO, WebSockets, LiveKit audio and video, and RabbitMQ background jobs.",
    projects: [
      { name: "Boultlit", text: "Live streaming platform, also called StreamX, where users earn Web3 tokens while they stream. Built on LiveKit." },
      { name: "Rinova agent tasks", text: "Scheduled agent runs with a retry pipeline that recovers failed tasks without repeating finished work." },
      { name: "LeapSofts", text: "Chat over WebSockets and Socket.IO, with audio and video calls through LiveKit." },
    ],
  },
  {
    name: "Mobile",
    skills: "Android apps on Google Play, made with Rana Talha in React Native.",
    projects: [
      { name: "Call Loom", image: "/apps/call-loom.webp", url: play("com.calloom3"), text: "Call tracking and analytics" },
      { name: "Voice SMS", image: "/apps/voice-sms.webp", url: play("com.createmessagebyvoice.voicenotes.aivoice"), text: "Turns speech into text and messages" },
      { name: "Land Area Calculator", image: "/apps/land-area.webp", url: play("com.land.area.landareacalculator.gps"), text: "Measures land on a map with GPS" },
      { name: "Dear Petals", image: "/apps/dear-petals.webp", url: play("com.dearpetals"), text: "Order custom bouquets" },
      { name: "EMS veeivs", image: "/apps/ems-veeivs.webp", url: play("com.veeivs.hub"), text: "HR and attendance" },
      { name: "Culinara", image: "/apps/culinara.webp", url: play("com.Culinara"), text: "Dining and recipes" },
      { name: "Revel", image: "/apps/revel.webp", url: play("com.veeivs.revel"), text: "Event planning" },
    ],
    portrait: true,
  },
];

export const timeline = [
  {
    year: 2026, title: "Full Stack Developer (AI)", place: "Edge", dates: "Aug 2026 to now",
    text: "Promoted after eight months. I own modules of the API behind Rinova, an AI product for healthcare billing.",
    points: [
      "Keep every client's data apart, with role-based access and an audit record of changes.",
      "Build the layer that schedules AI agents and recovers failed tasks without repeating finished work.",
      "Added Auth0 sign-in with MFA for both SSO and password logins.",
      "Write integration tests in Jest and Supertest, and review and merge teammates' pull requests.",
    ],
  },
  {
    year: 2025, title: "Frontend Developer", place: "Edge", dates: "Dec 2025 to Aug 2026",
    text: "Built Rinova features from the screen through to the database.",
    points: [
      "Created the reusable form and modal components.",
      "Designed MongoDB collections and the REST endpoints over them.",
    ],
  },
  {
    year: 2025, title: "React Developer (contract)", place: "Virtoxed Technologies", dates: "Aug 2025 to Nov 2025",
    text: "Worked directly with the client, planned the full flow and built it independently.",
    points: [
      "Built management systems using Next.js, Vue and Material UI.",
    ],
  },
  {
    year: 2025, title: "Associate Next.js Developer", place: "Cyberoide Tech", dates: "Mar 2025 to Aug 2025",
    text: "Led development of several Next.js applications, from design through deployment.",
    points: [
      "Live streaming on LiveKit, with Web3 token earnings, for Boultlit.",
      "Appointment booking and a provider portal with Zoom calls for SozoRock.",
      "Sign-in, file storage and deployment on AWS Amplify, Cognito and S3.",
    ],
  },
  {
    year: 2024, title: "Backend Developer", place: "LeapSofts", dates: "Jul 2024 to Jan 2025",
    text: "MongoDB data models and Node.js APIs, plus real-time chat, audio and video.",
  },
  {
    year: 2023, title: "Internships", place: "Softwise, Codebreaker, Digital Empowerment, Greens International", dates: "Oct 2023 to Jul 2024",
    text: "Four internships in React, Next.js and Node.js, including Stripe payments and Sanity CMS.",
  },
  {
    year: 2021, title: "BSc Computer Science", place: "PMAS Arid Agriculture University, Rawalpindi", dates: "Oct 2021 to Jul 2025",
    text: "GPA 3.2 of 4.0, studied alongside the internships and my first two jobs.",
  },
];
