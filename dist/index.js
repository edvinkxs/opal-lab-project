"use strict";
// // src/index.ts
// import express from "express";
// import {
//   ToolsService,
//   tool,
//   ParameterType,
// } from "@optimizely-opal/opal-tools-sdk";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// // If you're on Node < 18, uncomment the next two lines
// // import fetch from "node-fetch";
// // (globalThis as any).fetch = fetch;
// // ---- Types ----------------------------------------------------
// type UrlParams = { url: string };
// type GreetingParams = { name: string; language?: "english" | "spanish" | "french" | string };
// type DateParams = { format?: "%Y-%m-%d" | "%B %d, %Y" | "%d/%m/%Y" | string };
// // ---- Express --------------------------------------------------
// const app = express();
// app.use(express.json());
// // ---- Tools Service -------------------------------------------
// const toolsService = new ToolsService(app);
// // ===============================================================
// // Greeting Tool
// // ===============================================================
// async function sgc_greeting(parameters: GreetingParams) {
//   const { name, language } = parameters;
//   const selectedLanguage =
//     language || (["english", "spanish", "french"] as const)[Math.floor(Math.random() * 3)];
//   let greeting: string;
//   if (selectedLanguage.toLowerCase() === "spanish") {
//     greeting = `¡Hola, ${name}! ¿Cómo estás?`;
//   } else if (selectedLanguage.toLowerCase() === "french") {
//     greeting = `Bonjour, ${name}! Comment ça va?`;
//   } else {
//     greeting = `Hello, ${name}! How are you?`;
//   }
//   return {
//     greeting,
//     language: selectedLanguage,
//   };
// }
// // ===============================================================
// // Today's Date Tool
// // ===============================================================
// async function sgc_todays_Date(parameters: DateParams) {
//   const format = parameters.format || "%Y-%m-%d";
//   const today = new Date();
//   let formattedDate: string;
//   if (format === "%Y-%m-%d") {
//     formattedDate = today.toISOString().split("T")[0];
//   } else if (format === "%B %d, %Y") {
//     formattedDate = today.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   } else if (format === "%d/%m/%Y") {
//     formattedDate = today.toLocaleDateString("en-GB");
//   } else {
//     formattedDate = today.toISOString().split("T")[0];
//   }
//   return {
//     date: formattedDate,
//     format,
//     timestamp: Math.floor(today.getTime() / 1000),
//   };
// }
// // ===============================================================
// // Content Density
// // ===============================================================
// // async function content_density_evaluator(parameters: UrlParams) {
// //   const { url } = parameters;
// //   function getTagContents(html: string, tag: string): string[] {
// //     const regex = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
// //     const out: string[] = [];
// //     let match: RegExpExecArray | null;
// //     while ((match = regex.exec(html)) !== null) {
// //       out.push(match[1]);
// //     }
// //     return out;
// //   }
// //   function stripTags(s: string): string {
// //     return s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
// //   }
// //   const res = await fetch(url);
// //   if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
// //   const html = await res.text();
// //   const paragraphHTML = getTagContents(html, "p");
// //   const paragraphTexts = paragraphHTML.map(stripTags).filter((t) => t.length > 0);
// //   const allWords = paragraphTexts.join(" ").split(/\s+/).filter(Boolean);
// //   const wordCount = allWords.length;
// //   const imageCount = (html.match(/<img\b[^>]*>/gi) || []).length;
// //   const headingCount = (html.match(/<h[1-6]\b[^>]*>/gi) || []).length;
// //   const paragraphWordCounts = paragraphTexts.map((p) => p.split(/\s+/).filter(Boolean).length);
// //   const avgParagraphLength =
// //     paragraphWordCounts.length === 0
// //       ? 0
// //       : paragraphWordCounts.reduce((a, b) => a + b, 0) / paragraphWordCounts.length;
// //   let scanabilityScore = 100;
// //   if (avgParagraphLength > 100) scanabilityScore -= 20;
// //   if (imageCount === 0) scanabilityScore -= 20;
// //   if (headingCount === 0) scanabilityScore -= 20;
// //   if (scanabilityScore < 0) scanabilityScore = 0;
// //   const notes: string[] = [];
// //   if (avgParagraphLength > 80) {
// //     notes.push("Paragraphs are long; consider splitting large blocks of text.");
// //   } else {
// //     notes.push("Paragraph length seems reasonable.");
// //   }
// //   if (imageCount === 0) notes.push("No images found; consider adding supporting visuals.");
// //   else notes.push("Contains imagery to break up text.");
// //   if (headingCount === 0) notes.push("No headings found; add subheadings to improve scanning.");
// //   else notes.push("Has headings to guide the reader.");
// //   return {
// //     url,
// //     wordCount,
// //     imageCount,
// //     headingCount,
// //     avgParagraphLength: Math.round(avgParagraphLength),
// //     scanabilityScore,
// //     notes,
// //   };
// // }
// // ===============================================================
// // Register tools
// // ===============================================================
// // tool({
// //   name: "content_density_evaluator",
// //   description: "Analyses a web page for content density",
// //   parameters: [{ name: "url", type: ParameterType.String, description: "URL to analyse", required: true }],
// // })(content_density_evaluator);
// tool({
//   name: "sgc_greeting",
//   description: "Greets a person in a random language (English, Italian, or French)",
//   parameters: [
//     { name: "name", type: ParameterType.String, description: "Name of the person to greet", required: true },
//     { name: "language", type: ParameterType.String, description: "Language for greeting (defaults to random)", required: false },
//   ],
// })(sgc_greeting);
// tool({
//   name: "sgc_todays_date",
//   description: "Returns today's date in the specified format",
//   parameters: [{ name: "format", type: ParameterType.String, description: "Date format (defaults to ISO format)", required: false }],
// })(sgc_todays_Date);
// // ===============================================================
// // Server
// // ===============================================================
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
//   console.log(`Discovery endpoint: http://localhost:${PORT}/discovery`);
// });
// src/index.ts
const express_1 = __importDefault(require("express"));
const opal_tools_sdk_1 = require("@optimizely-opal/opal-tools-sdk");
// ---- Express --------------------------------------------------
const app = (0, express_1.default)();
app.use(express_1.default.json());
// ---- Tools Service -------------------------------------------
const toolsService = new opal_tools_sdk_1.ToolsService(app);
const TOY_STORY_CAST = [
    {
        name: "Buzz Lightyear",
        emoji: "🚀",
        catchphrase: "To infinity... and beyond!",
        funFact: "Buzz’s suit has a hidden Mickey on the chest control panel in some merch versions.",
    },
    {
        name: "Woody",
        emoji: "🤠",
        catchphrase: "Reach for the sky!",
        funFact: "Woody started as a ventriloquist’s dummy in early concepts before becoming a pull-string cowboy.",
    },
    {
        name: "Jessie",
        emoji: "🤠",
        catchphrase: "Yee-haw!",
        funFact: "Jessie helped kick off the ‘Jessie Effect’ — an uptick in red hats sold after Toy Story 2.",
    },
    {
        name: "Rex",
        emoji: "🦖",
        catchphrase: "I don’t like confrontations!",
        funFact: "Rex’s game controller skills are canonically… improving. Slowly.",
    },
    {
        name: "Hamm",
        emoji: "🐷",
        catchphrase: "You… are… a toy!",
        funFact: "Hamm’s voice actor (John Ratzenberger) has a cameo in nearly every Pixar film.",
    },
    {
        name: "Slinky Dog",
        emoji: "🪀",
        catchphrase: "Golly bob howdy!",
        funFact: "Slinky is based on a real 1940s toy invented by a naval engineer.",
    },
    {
        name: "Bo Peep",
        emoji: "🪄",
        catchphrase: "Adventure? Count me in.",
        funFact: "Bo’s staff is a traditional shepherd’s crook — handy for daring rescues.",
    },
    {
        name: "Forky",
        emoji: "🍴",
        catchphrase: "I’m trash?",
        funFact: "Forky is literally a spork with googly eyes — peak arts-and-crafts energy.",
    },
];
function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
async function toy_story_greeter(parameters) {
    const { name, includeFunFact = false } = parameters || {};
    const character = pickRandom(TOY_STORY_CAST);
    const addressed = name && name.trim().length > 0 ? `${name.trim()}` : "Space Ranger";
    const message = `${character.emoji} ${character.name}: ${character.catchphrase} ${name ? `Nice to see you, ${addressed}!` : "Ready for adventure?"}`;
    const payload = {
        character: character.name,
        emoji: character.emoji,
        greeting: message,
    };
    if (includeFunFact)
        payload.funFact = character.funFact;
    return payload;
}
// ===============================================================
// Date Arcade (fun facts about “today”)
// ===============================================================
function isoWeek(date, tz) {
    // Based on ISO week algorithm: week with Thursday
    const d = new Date(date.toLocaleString("en-US", { timeZone: tz }));
    d.setHours(0, 0, 0, 0);
    // Thursday in current week decides the week number
    d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
    const week1 = new Date(d.getFullYear(), 0, 4);
    return (1 +
        Math.round(((d.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) /
            7));
}
function zodiac(date, tz) {
    // Western zodiac boundaries (month/day inclusive start)
    const m = parseInt(date.toLocaleString("en-US", { timeZone: tz, month: "2-digit" }), 10);
    const d = parseInt(date.toLocaleString("en-US", { timeZone: tz, day: "2-digit" }), 10);
    const md = m * 100 + d;
    if (md >= 321 && md <= 419)
        return "Aries ♈";
    if (md >= 420 && md <= 520)
        return "Taurus ♉";
    if (md >= 521 && md <= 620)
        return "Gemini ♊";
    if (md >= 621 && md <= 722)
        return "Cancer ♋";
    if (md >= 723 && md <= 822)
        return "Leo ♌";
    if (md >= 823 && md <= 922)
        return "Virgo ♍";
    if (md >= 923 && md <= 1022)
        return "Libra ♎";
    if (md >= 1023 && md <= 1121)
        return "Scorpio ♏";
    if (md >= 1122 && md <= 1221)
        return "Sagittarius ♐";
    // Capricorn wraps year-end
    if (md >= 1222 || md <= 119)
        return "Capricorn ♑";
    if (md >= 120 && md <= 218)
        return "Aquarius ♒";
    return "Pisces ♓"; // 2/19–3/20
}
function isLeapYear(y) {
    return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}
function seasonNorth(date, tz) {
    const y = parseInt(date.toLocaleString("en-US", { timeZone: tz, year: "numeric" }), 10);
    const ms = (m, d) => Date.UTC(y, m - 1, d);
    const t = Date.parse(date.toLocaleString("en-US", { timeZone: tz }));
    if (t >= ms(12, 1) || t < ms(3, 1))
        return "Winter";
    if (t >= ms(3, 1) && t < ms(6, 1))
        return "Spring";
    if (t >= ms(6, 1) && t < ms(9, 1))
        return "Summer";
    return "Autumn";
}
function progressBar(percent, width = 12) {
    const filled = Math.round((percent / 100) * width);
    return "▮".repeat(filled) + "▯".repeat(Math.max(0, width - filled));
}
async function date_arcade(parameters) {
    const { timeZone, locale = "en-US", dateISO } = parameters || {};
    const baseDate = dateISO ? new Date(dateISO) : new Date();
    const todayLocal = new Date(baseDate.toLocaleString("en-US", { timeZone }));
    const year = parseInt(todayLocal.toLocaleString("en-US", { timeZone, year: "numeric" }), 10);
    const monthIndex = todayLocal.getMonth(); // 0–11
    const day = todayLocal.getDate();
    const weekdayLong = todayLocal.toLocaleString(locale, { timeZone, weekday: "long" });
    const monthLong = todayLocal.toLocaleString(locale, { timeZone, month: "long" });
    const iso = todayLocal.toISOString().slice(0, 10);
    const week = isoWeek(todayLocal, timeZone);
    const fridayThe13th = weekdayLong.toLowerCase() === "friday" && day === 13;
    const dow = todayLocal.getDay(); // 0 Sun .. 6 Sat
    const daysUntilFriday = (5 - dow + 7) % 7;
    // year progress
    const start = new Date(year, 0, 1);
    const end = new Date(year + 1, 0, 1);
    const elapsed = todayLocal.getTime() - start.getTime();
    const total = end.getTime() - start.getTime();
    const pct = Math.max(0, Math.min(100, (elapsed / total) * 100));
    const payload = {
        isoDate: iso,
        pretty: `${weekdayLong}, ${monthLong} ${day}, ${year}`,
        timeZone: timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone,
        weekday: weekdayLong,
        isoWeek: week,
        zodiac: zodiac(todayLocal, timeZone),
        season: seasonNorth(todayLocal, timeZone),
        isLeapYear: isLeapYear(year),
        isFridayThe13th: fridayThe13th,
        daysUntilFriday,
        yearProgressPercent: Math.round(pct * 10) / 10,
        yearProgressBar: progressBar(pct),
        emojiSummary: `📅 ${iso} • ${weekdayLong} • Week ${week} • ${zodiac(todayLocal, timeZone)} • ${fridayThe13th ? "😱 Friday the 13th!" : "✨ Lucky day?"}`,
        unixTimestamp: Math.floor(todayLocal.getTime() / 1000),
    };
    return payload;
}
// ===============================================================
// Register tools
// ===============================================================
// New canonical tool names
(0, opal_tools_sdk_1.tool)({
    name: "toy_story_greeter",
    description: "Greets a user as a random Toy Story character with a catchphrase (optionally includes a fun fact).",
    parameters: [
        {
            name: "name",
            type: opal_tools_sdk_1.ParameterType.String,
            description: "Optional name of the person to greet",
            required: false,
        },
        {
            name: "includeFunFact",
            type: opal_tools_sdk_1.ParameterType.Boolean,
            description: "If true, includes a fun fact about the character",
            required: false,
        },
    ],
})(toy_story_greeter);
(0, opal_tools_sdk_1.tool)({
    name: "date_arcade",
    description: "Returns a playful bundle of facts about 'today' (weekday, ISO week, zodiac, season, year progress bar, etc).",
    parameters: [
        {
            name: "timeZone",
            type: opal_tools_sdk_1.ParameterType.String,
            description: "IANA time zone (e.g., 'Europe/Stockholm')",
            required: false,
        },
        {
            name: "locale",
            type: opal_tools_sdk_1.ParameterType.String,
            description: "Locale for human-friendly names (e.g., 'sv-SE', 'en-US')",
            required: false,
        },
        {
            name: "dateISO",
            type: opal_tools_sdk_1.ParameterType.String,
            description: "Optional ISO date override (e.g., '2025-11-03')",
            required: false,
        },
    ],
})(date_arcade);
// Backwards-compatible aliases (keep old integration names working)
(0, opal_tools_sdk_1.tool)({
    name: "sgc_greeting",
    description: "Alias of toy_story_greeter (random Toy Story character greets you).",
    parameters: [
        {
            name: "name",
            type: opal_tools_sdk_1.ParameterType.String,
            description: "Optional name of the person to greet",
            required: false,
        },
        {
            name: "includeFunFact",
            type: opal_tools_sdk_1.ParameterType.Boolean,
            description: "If true, includes a fun fact about the character",
            required: false,
        },
    ],
})(toy_story_greeter);
(0, opal_tools_sdk_1.tool)({
    name: "sgc_todays_date",
    description: "Alias of date_arcade (fun facts about today: zodiac, ISO week, season, etc).",
    parameters: [
        {
            name: "timeZone",
            type: opal_tools_sdk_1.ParameterType.String,
            description: "IANA time zone (e.g., 'Europe/Stockholm')",
            required: false,
        },
        {
            name: "locale",
            type: opal_tools_sdk_1.ParameterType.String,
            description: "Locale for human-friendly names (e.g., 'sv-SE', 'en-US')",
            required: false,
        },
        {
            name: "dateISO",
            type: opal_tools_sdk_1.ParameterType.String,
            description: "Optional ISO date override (e.g., '2025-11-03')",
            required: false,
        },
    ],
})(date_arcade);
// ===============================================================
// Server
// ===============================================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Discovery endpoint: http://localhost:${PORT}/discovery`);
});
