import dollscene1 from "../assets/images/projects/dollscene-1.jpg";
import dollscene2 from "../assets/images/projects/dollscene-2.jpg";
import dollscene3 from "../assets/images/projects/dollscene-3.jpg";
import dollscene4 from "../assets/images/projects/dollscene-4.jpg";
import mitojo1 from "../assets/images/projects/mitojo-1.jpg";
import mitojo2 from "../assets/images/projects/mitojo-2.jpg";
import mitojo3 from "../assets/images/projects/mitojo-3.jpg";
import chessGame from "../assets/images/chess-game.png";
import popSpace from "../assets/images/popspace-img.png";
import dateOrDisaster from "../assets/images/date-or-disaster.png";
import twitterMock from "../assets/images/twitter-pic.png";
import todoApp from "../assets/images/todo-app.png";
import netflixClone from "../assets/images/netflix.png";

export interface Project {
    id: string;
    name: string;
    /** One short line shown on the card. */
    tagline: string;
    /** Longer write-up shown in the gallery view (keep to ~4-5 lines). */
    description: string;
    /** The three main technologies. */
    stack: string[];
    /** First image is the card cover. Add more to grow the gallery. */
    images: string[];
    liveDemo?: string;
    github?: string;
}

export const projects: Project[] = [
    {
        id: "dollscene",
        name: "DollScene",
        tagline: "Interactive 3D virtual dress-up & makeup game",
        description:
            "A walkable 3D fashion street where every storefront is a studio. Step into any of the five studios to dress up and do full makeup on your doll, from everyday glam to Halloween masks and beauty treatments. Then hit “Make a Scene” to go live: see who else is online, interact and make friends, and even style your friends’ dolls.",
        stack: ["React", "Three.js", "Firebase"],
        images: [dollscene1, dollscene2, dollscene3, dollscene4],
        liveDemo: "https://dollscene.xyz",
    },
    {
        id: "mitojo",
        name: "Mitojo Catering",
        tagline: "Nigerian catering, ordered in a few taps",
        description:
            "An ordering site for a Nigerian catering and event-planning business. Customers browse the menu by category, pick portion sizes and build their order in a slide-out cart. They choose delivery or pickup, order now or schedule for later, and checkout sends the order straight to WhatsApp for confirmation and payment.",
        stack: ["React", "Redux Toolkit", "Tailwind"],
        images: [mitojo3, mitojo2, mitojo1],
        liveDemo: "https://mitojo.com",
    },
    {
        id: "chess",
        name: "Chess Multiplayer Game",
        tagline: "Live two-player chess across any two browsers",
        description:
            "Online chess for two players on two different browsers. Every move syncs live to both boards, so you can open a game on one device and play an opponent on another. A Node.js back end keeps the shared game state while the React front end handles the board and piece movement.",
        stack: ["React", "Node.js", "MUI"],
        images: [chessGame],
        liveDemo: "https://interactive-chess-game.netlify.app",
        github: "https://github.com/bibioyugbo/MultiplayerChessGame",
    },
    {
        id: "popspace",
        name: "Popspace",
        tagline: "Where creatives find collaborators and paid gigs",
        description:
            "A social space for creatives all over the world. Picture LinkedIn and Instagram having a baby. Creatives show off their work, discover each other and connect for collaborations and paid gigs, all in one visual-first feed.",
        stack: ["Next.js", "TypeScript", "Tailwind"],
        images: [popSpace],
        liveDemo: "https://popspace.netlify.app/",
    },
    {
        id: "date-or-disaster",
        name: "Date or Disaster",
        tagline: "A dating quiz that rates your match",
        description:
            "A playful question game for testing the vibe with a match. Work through a set of dating scenarios, pick your answers, and the game tallies them up to decide whether they’re a perfect date or a total disaster.",
        stack: ["React", "Tailwind", "Node.js"],
        images: [dateOrDisaster],
        liveDemo: "https://date-or-disaster.netlify.app/",
    },
    {
        id: "x-reimagined",
        name: "X Re-imagined",
        tagline: "X, with the features people keep asking for",
        description:
            "A rebuild of part of X (Twitter), used as a playground for features the platform doesn’t have. Speech-to-tweet lets you dictate a post instead of typing it, and mass block clears out many accounts in one go.",
        stack: ["React", "HTML", "CSS"],
        images: [twitterMock],
        liveDemo: "https://x-reimagined.netlify.app/",
        github: "https://github.com/bibioyugbo/twitter-mass-block-feature",
    },
    {
        id: "todo",
        name: "To-do Application",
        tagline: "Personal task lists, one per user",
        description:
            "A Node.js to-do app where every user keeps their own private list. Add, complete and remove tasks, with pages rendered on the server using EJS templates.",
        stack: ["Node.js", "EJS", "JavaScript"],
        images: [todoApp],
        liveDemo: "https://todo-app-jcr3.onrender.com",
        github: "https://github.com/bibioyugbo/todo-app",
    },
    {
        id: "netflix",
        name: "Netflix Clone",
        tagline: "A pixel-careful, responsive Netflix landing page",
        description:
            "A responsive replica of Netflix’s landing page built with Vue, made to show off layout precision and modern UI styling. It adapts cleanly from large desktop screens down to mobile.",
        stack: ["Vue", "HTML", "CSS"],
        images: [netflixClone],
        github: "https://github.com/bibioyugbo/netflix_clone2",
    },
];
