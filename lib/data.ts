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
    description: string;
    tags: readonly string[];
    imageUrl?: StaticImageData;
    githubUrl?: string;
    liveUrl?: string;
};

export const ProjectsData: readonly ProjectData[] = [
    {
        title: "SplitShift",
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
