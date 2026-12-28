import holDashboardImg from "@/public/holDashboard.webp"
import splitShiftImg from "@/public/splitShift.webp"
import ipockioImg from "@/public/ipockio.webp"
import tradieOneImg from "@/public/tradieOne.webp"
import jobHuntTrackerImg from "@/public/jobHuntTracker.webp"
import type { StaticImageData } from "next/image";
import { LuGraduationCap } from "react-icons/lu";
import React from "react";
import { CgWorkAlt } from "react-icons/cg";
 
export const NavigationData = [
    {name: "Home", hash:"#home"},
    {name:"About", hash:"#about"},
    {name:"Projects", hash:"#projects"},
    {name:"Stack", hash:"#stack"},
    {name: "Experience", hash:"#experience"},
    {name:"Contact", hash:"#contact"}
] as const;

export type ProjectData = {
    title: string;
    caseStudy?: string;
    description: string;
    tags: readonly string[];
    imageUrl?: StaticImageData;
    githubUrl?: string;
    liveUrl?: string;
};

export const ProjectsData: readonly ProjectData[] = [
    {
        title: "SplitShift",
        caseStudy: "splitshift",
        description: "Timesheet and invoicing PWA for shift workers, with pay rules, TFN/ABN splits and PDF invoices. In weekly use by a real workforce.",
        tags: ["Next.js", "TypeScript", "Supabase", "Vitest"],
        imageUrl: splitShiftImg,
        githubUrl: "https://github.com/Hands-On-Labour/splitshift",
        liveUrl: "https://splitshift.vercel.app",
    },
    {
        title: "iPockio",
        description: "Personal finance SaaS with a Next.js frontend, Fastify API and separate auth and data databases in a TypeScript monorepo.",
        tags: ["Next.js", "Fastify", "PostgreSQL", "Docker"],
        imageUrl: ipockioImg,
    },
    {
        title: "Hands On HQ Redesign",
        description: "Redesigned a labour-hire operations dashboard, consolidating ~45 tabs into 10 focused pages with a shared design system.",
        tags: ["HTML", "CSS", "JavaScript"],
        imageUrl: holDashboardImg,
        githubUrl: "https://github.com/AlvaroFernandes/hol-hq-dashboard",
        liveUrl: "https://alvarofernandes.github.io/hol-hq-dashboard/",
    },
    {
        title: "TradieOne",
        caseStudy: "tradieone",
        description: "B2B SaaS for Australian trades businesses: jobs, clients, scheduling and Stripe subscription billing.",
        tags: ["React", "TypeScript", "TanStack Query", "Stripe"],
        imageUrl: tradieOneImg,
        githubUrl: "https://github.com/AlvaroFernandes/tradieone",
    },
    {
        title: "Job Hunt Tracker",
        description: "Job application tracker with per-user Row Level Security, next-step reminders, a kanban board and search.",
        tags: ["Next.js", "Supabase", "PostgreSQL"],
        imageUrl: jobHuntTrackerImg,
    },
];

export const skillsData = [
    { category: "Frontend", skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "TanStack Query", "Zustand", "shadcn/ui", "Vue.js"] },
    { category: "Backend", skills: ["Node.js", "Fastify", "Express", "REST APIs", "PHP (Laravel)", "Python"] },
    { category: "Data", skills: ["PostgreSQL", "Supabase", "MySQL", "MongoDB", "Prisma"] },
    { category: "Cloud & delivery", skills: ["AWS", "Azure App Service", "Docker", "GitHub Actions", "Git"] },
    { category: "Integrations", skills: ["Stripe", "Shopify", "WordPress", "Zod"] },
    { category: "Testing & tooling", skills: ["Vitest", "Testing Library", "ESLint", "Claude Code"] },
] as const

export const experienceData = [
    {
        title: "Founder & Full Stack Developer",
        institution: "Independent Product Development",
        location: "Sydney - Australia",
        description: "Designed, built and run three products end to end: SplitShift (timesheets and invoicing, in weekly use at Hands On), TradieOne (B2B SaaS for trades businesses) and iPockio (personal finance SaaS).",
        icon: React.createElement(CgWorkAlt),
        data: "2026 - Present",
    },
    {
        title: "Full Stack Developer (Part-time)",
        institution: "Juuce Interactive",
        location: "Sydney - Australia",
        description: "Maintain and secure multiple client WordPress sites with custom plugins and themes, shipped a Shopify live-preview personalisation feature, and build Vue.js and Laravel features for an engineering survey client.",
        icon: React.createElement(CgWorkAlt),
        data: "Jan 2025 - Present",
    },
    {
        title: "NSW State Coordinator / Installer",
        institution: "Hands On",
        location: "Sydney - Australia",
        description: "Coordinate installer and custom-builder teams across events, brand activations and retail fit-outs statewide, and support job bookings in ConnectTeam.",
        icon: React.createElement(CgWorkAlt),
        data: "Oct 2023 - Present",
    },
    {
        title: "Sales Reporting & Analytics (Contract)",
        institution: "Cisco",
        location: "Sydney - Australia",
        description: "Owned daily sales-forecast and ad-hoc reporting, automated recurring reports with Python and rebuilt the quarter-end report.",
        icon: React.createElement(CgWorkAlt),
        data: "Jan 2023 - Jul 2023",
    },
    {
        title: "Full Stack Developer",
        institution: "Black Lab Design",
        location: "Sydney - Australia",
        description: "Built a MERN-stack CMS for retail clients to manage in-store screens remotely, and handled IT onboarding for new staff.",
        icon: React.createElement(CgWorkAlt),
        data: "Jul 2022 - Nov 2022",
    },
    {
        title: "Full Stack Developer Certificate",
        institution: "The University of Sydney",
        location: "Sydney - Australia",
        description: "Completed a comprehensive full stack program covering front-end and back-end development.",
        icon: React.createElement(LuGraduationCap),
        data: "2020",
    },
    {
        title: "Door & Window Service Technician",
        institution: "Easy Glide Door Rollers",
        location: "Sydney - Australia",
        description: "Ran the full service cycle, from quote and parts ordering to repair and invoicing, while studying full stack development.",
        icon: React.createElement(CgWorkAlt),
        data: "Sep 2017 - Jun 2022",
    },
    {
        title: "MBA in Project Management",
        institution: "Asia Pacific International College",
        location: "Sydney - Australia",
        description: "Built strong business and project management skills for leading and delivering technology projects.",
        icon: React.createElement(LuGraduationCap),
        data: "2017 - 2018",
    },
    {
        title: "Front-End Developer",
        institution: "X-GEN, EMC, LocaWeb, Allied, Inso",
        location: "Sao Paulo - Brazil",
        description: "Eight years of front-end development: CMS platforms, a legal case-management system and e-commerce sites, the LocaWeb site redesign, a partner e-commerce platform for telecom Oi, and PHP/MySQL reporting tools for EMC.",
        icon: React.createElement(CgWorkAlt),
        data: "2008 - 2016",
    },
    {
        title: "Bachelor of Digital Design",
        institution: "Universidade Anhembi Morumbi",
        location: "Sao Paulo - Brazil",
        description: "Built a solid foundation in design principles and web development.",
        icon: React.createElement(LuGraduationCap),
        data: "2005 - 2010",
    },
];

export type CaseStudy = {
    slug: string;
    title: string;
    tagline: string;
    status: string;
    period: string;
    role: string;
    image: StaticImageData;
    imageAlt: string;
    githubUrl?: string;
    liveUrl?: string;
    stats: readonly { value: string; label: string }[];
    problem: string;
    built: readonly string[];
    engineering: readonly string[];
    stack: readonly string[];
};

export const caseStudies: readonly CaseStudy[] = [
    {
        slug: "splitshift",
        title: "SplitShift",
        tagline: "Timesheet and invoicing platform for shift workers, in weekly use by a real workforce at Hands On.",
        status: "In production",
        period: "May 2026 – present",
        role: "Founder and sole developer: product, data model, API, UI, deployment and support",
        image: splitShiftImg,
        imageAlt: "SplitShift worker dashboard with weekly hours, next payday and earnings, shown with demo data",
        githubUrl: "https://github.com/Hands-On-Labour/splitshift",
        liveUrl: "https://splitshift.vercel.app",
        stats: [
            { value: "Weekly", label: "used by the Hands On workforce" },
            { value: "55", label: "unit tests on the pay engine" },
            { value: "27", label: "database migrations" },
            { value: "151", label: "commits, May–Dec 2026" },
        ],
        problem: "Workers at Hands On are paid as TFN employees up to a weekly hour limit, and hours beyond it are billed through ABN invoices, with minimum-call, overtime and office-hours rules on top. Working that out by hand every week is slow and easy to get wrong for both the workers and the office.",
        built: [
            "Shift logging with a live earnings preview that applies the 4-hour minimum call, office-hours rules and overtime past a configurable daily threshold (12 hours by default) as you type.",
            "A four-bucket pay engine that splits each week into TFN, ABN, overtime and Hour Bank time, unit-tested with Vitest.",
            "TFN payslips and ABN invoices with 10% GST, generated as PDFs.",
            "Admin tools: team management with invites, per-worker work rules, CSV exports, an audit log and bank-hour closures.",
            "A self-onboarding wizard for new workers, scheduled reminders and an installable PWA.",
        ],
        engineering: [
            "Role-based data isolation with Supabase Row Level Security: workers see only their own data, admins only the workers they manage.",
            "AES-256-GCM field-level encryption for bank details (BSB and account number), protection against invoice-token enumeration, HSTS and a health-check endpoint.",
            "Performance passes that removed O(n·m) loops from the dashboard and entries list and narrowed every database query to the columns it uses.",
            "GitHub Actions CI and a changelog kept for every release.",
        ],
        stack: ["Next.js", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Vitest", "Resend", "Vercel"],
    },
    {
        slug: "tradieone",
        title: "TradieOne",
        tagline: "B2B SaaS that brings an Australian trades business's clients, jobs, scheduling and billing into one app.",
        status: "In development",
        period: "Sep 2025 – present",
        role: "Built the React frontend from Figma designs and integrated it with the product's REST APIs",
        image: tradieOneImg,
        imageAlt: "TradieOne jobs page with job stats, filters and a jobs table, shown with sample data",
        githubUrl: "https://github.com/AlvaroFernandes/tradieone",
        stats: [
            { value: "v1.31", label: "versioned releases with a changelog" },
            { value: "113", label: "commits, Sep 2025 – Sep 2026" },
            { value: "Stripe", label: "subscription billing in onboarding" },
            { value: "Azure", label: "CI/CD to App Service" },
        ],
        problem: "Small trades businesses juggle clients, jobs, schedules and invoices across spreadsheets, messages and separate tools. TradieOne puts that work in one place, built for Australian businesses from day one (ABN, GST and local phone formats).",
        built: [
            "Full auth flows: sign-up, login, forgot and reset password, with the account's tenant loaded right after login.",
            "A three-step onboarding: business identity with ABN and phone formatting, the user's identity, then plan confirmation with Stripe payment.",
            "Client management: list, detail page with contacts and financial summary, and create and edit forms wired to the API.",
            "A jobs page with stats, filters and a sortable table, plus a collapsible sidebar and top bar layout.",
        ],
        engineering: [
            "Built from Figma into a reusable shadcn/ui component system on Tailwind v4.",
            "TanStack Query for server state, a persisted Zustand store for auth, and Zod validation on forms.",
            "Resilient API integration with Axios interceptors for auth headers and 401 handling.",
            "Conventional commits enforced with commitlint and Husky, releases cut with release-it, and GitHub Actions deploying to Azure App Service.",
        ],
        stack: ["React 19", "TypeScript", "Vite", "Tailwind v4", "shadcn/ui", "TanStack Query", "Zustand", "Zod", "Stripe", "Azure"],
    },
];
