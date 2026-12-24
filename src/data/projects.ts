export type ProjectContentValue =
  | string
  | string[]
  | (
      | string
      | {
          main: string;
          subItems?: string[];
          numberedItems?: Array<{ main: string; subItems?: string[] }>;
          image?: string;
          table?: { rows: string[][] };
        }
    )[];

export interface Project {
  id: string;
  title: string;
  status: "completed" | "in progress";
  lifecycleStep?: string;
  description: string;
  vision?: string;
  impact?: string;
  skills: string[];
  githubLink?: string;
  figmaLink?: string;
  websiteLink?: string;
  deckLink?: string;
  docLink?: string;
  image?: string;
  projectContent?: {
    [key: string]: ProjectContentValue;
  };
  architectureContent?: string | string[] | Array<any>;
  frdContent?: string | string[] | Array<any>;
}

export const projects: Project[] = [
  {
    id: "lilaccare",
    title: "Lilac Care",
    status: "completed",
    description: "Created a 'Letting Go with Mindfulness' intervention for the Lilac Care app that helps patients and their therapists track progress in between sessions.",
    impact: "Implemented on the app and shipped to clinics",
    skills: ["Front-end Development", "User Requirements Research", "Mobile App Development", "UI/UX Design"],
    figmaLink: "https://www.figma.com/design/jmoXxkZQr5Ds16KlnnzroO/tranquilo?node-id=0-1&t=O6dViLWIyV4OWZeI-1",
    image: "/tranquilo_project.png",
    projectContent: {
      "objective": "Create the 'Letting Go with Mindfulness' intervention for the Lilac Care app, based on peer-reviewed literature. It should be user-friendly, consistent with Lilac Care's existing design language, and easy to integrate into the app's existing features. It should not require the user to input text too often, instead prioritizing guided mindfulness, minimizing friction and the number of clicks required.",
      "development": "Analyzed existing features, researched best practices for mindfulness interventions, and worked with the Lilac Care team to design the intervention. Explored multiple metaphors like typing a thought onto a leaf then watching it drift away, but ultimately decided on an ink drop fading once dropped in water. Created the front-end using Figma Make (React).",
    }
  },

  {
    id: "kind-lines",
    title: "Kind Lines",
    status: "in progress",
    description: "Web app that encourages acts of kindness through a desire lines metaphor, where each act of kindness logged by a friend in a group contributes to a shared world. Built this to try out gamification features!",
    vision: "One act of kindness, like one person walking off the paved path, doesn't seem to make much of a difference, but when enough people do it, it can create a better world.",
    skills: ["UI/UX Design", "Persistence", "Community Features","Ideation", "Gamification", "Web Development"],
    githubLink: "https://github.com/caroge13/kind-lines",
    websiteLink: "https://kind-lines.vercel.app",
    image: "/kindlines_project.png",
    projectContent: {
      "development": "Built the web app using React, Tailwind CSS, and Vite. Implemented the desire lines metaphor using SVG paths. Added gamification features like community stats and game store where users can purchase items.",
      "iterations & improvements": "Mobile app version to further minimize friction of logging acts of kindness, option to gift inventory items to friends, general UI improvements like smoother walking/path deepening, environment animations.",
    }
  },

  {
    id: "minit",
    title: "Minit",
    status: "completed",
    description: "Project for a BrainStation Product Management Certification Course led by Njeri Grevious, Senior PM - Copilot Experiences @ Microsoft. Built a product to combat the 'hobby crisis' and increase mindfulness.",
    vision: "Help people return to creative habits with more ease and mindfulness.",
    skills: ["Product Management Process", "Hypothesis Testing", "User Research & Personas", "Value Proposition", "Product Strategy"],
    deckLink: "https://www.figma.com/deck/K1kNXnfFxykI7URnJ6wDrw",
    figmaLink: "https://www.figma.com/make/sFDYFWEiQrZFx3mqHqzQDY/BrainStation---Minit-Mockup?t=4tT0YZ8cL6GwxvxJ-1",
    image: "/minit_project.png",
    projectContent: {
      "inspo": "I realized that creative habits are harder and harder to start, with passive consumption requiring much lower activation energy, and not requiring us to be that present. However, starting a new creative habit doesn't mean creating the next Van Gogh painting right away, it can be as simple as noticing something beautiful in the world and drawing a quick scribble of it.",
      "strategy slidedeck": [
      ],
      "development": "Built the frontend of the app on Figma Make (React).",
      "iterations & improvements": "Community features, enhanced ML model for further personalization, more personal tracking (evidence of completion), calendar integrations. Many more on strategy slidedeck!",
    }
  },

  {
    id: "duolingo",
    title: "Duolingo",
    status: "completed",
    description: "Conducted a product case study and proposed a new ML optimization feature for Duolingo, project for Ivey Product Management Society Fellowship.",
    vision: "Encourage users to meaningfully learn a language on Duolingo, and eventually convert to a paid tier.",
    skills: ["Product Management Process", "PRD Writing", "User Research & Personas", "Machine Learning", "Product Strategy"],
    deckLink: "https://docs.google.com/presentation/d/1R3HkWpqjj09vw5yyflh-X9T76Ox4xtLm/edit?usp=sharing&ouid=111978734295830700627&rtpof=true&sd=true", //TODO: update icon accordingly
    figmaLink: "https://www.figma.com/design/niXRe1oe0zNzZyc5upKBmj/IPS-Fellowship---Duolingo-MOCKUP?node-id=0-1&t=bVAYW5byDC3t0L6I-1",
    docLink: "https://docs.google.com/document/d/1XbNwi4FptOY3iCNhrxg-xdJlnrTv9EPPycFOYwIpOBs/edit?usp=sharing",
    image: "/duolingo_project.png",
    projectContent: {
      "objective": "Many of Duolingo's users complete lessons on the app in order to maintain a daily streak, but do not actually learn meaningfully, leading to high retention and low churn, but also low time spent on the app and low conversion to paid tiers. My goal was to propose a solution that would combat this.",
      "presentation slidedeck": [
      ],
      "product requirements document": [
      ]
    }
  }
];

export const projectBacklog = [
  {
    name: "solo sundays",
    vision: "similar to google maps, but for solo activities and events in the city, allowing for community contributions and help people be more comfortable with being alone.",
  },
  {
    name: "who wants to be a millionaire?",
    vision: "machine learning project that integrates a Kaggle dataset to assess likelihood of a user becoming a millionaire, and offer personalized (non-expert) advice to increase likelihood.",
  },
  {
    name: "no-doom-and-despair-here",
    vision: "activities that rewire our brains to think more positively, with one feature to be included to be scraping good news across a number of topics.",
  },
  {
    name: "human as a second language",
    vision: "simulated CAPTCHA activities, but for humans, much more than current CAPTCHA's are 'for humans'. essentially, things about us that we might not even realize about ourselves. for example, picking which street feels aesthetically right without being able to explain why.",
  },
  {
    name: "map diary",
    vision: "inspired by me realizing that i'm about to enter my 5th year of university but still haven't seen some buildings or areas of campus, this is similar to google maps, but i can note my favourite places and why, as well as attach text/photo memories to locations.",
  },
  {
    name: "host helper",
    vision: "project implementing AI that will help individuals who want to host, have so much inspiration saved on their Instagram, TikTok, Pinterest etc., but can't bridge the gap between wanting to host, having a general vision, and actually executing it. This app would give the user explicit steps to get there.",
  },
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};
