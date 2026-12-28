import holDashboardImg from "@/public/holDashboard.png"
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
        description: "Time and earnings tracker PWA for shift workers. Logs shifts, applies minimum-call and overtime rules, splits pay between TFN salary and ABN invoices, generates PDF invoices and gives admins CSV exports.",
        tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Resend", "Vercel"],
        githubUrl: "https://github.com/Hands-On-Labour/splitshift",
        liveUrl: "https://splitshift.vercel.app",
    },
    {
        title: "iPockio",
        description: "Multi-tenant SaaS for financial data, built as a monorepo with a Next.js frontend, a Fastify API and background worker, separate Postgres databases for auth and tenant data, S3 presigned uploads and Docker-based local, staging and production environments.",
        tags: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Docker", "Turborepo"],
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
        description: "Job and client management app for tradespeople, with authentication, a dashboard, job scheduling and Stripe payments.",
        tags: ["React", "TypeScript", "Vite", "TanStack Query", "Zustand", "Stripe", "Tailwind"],
        githubUrl: "https://github.com/AlvaroFernandes/tradieone",
    },
    {
        title: "Job Hunt Tracker",
        description: "Full-stack job application tracker with authentication, per-user data isolation via Row Level Security, status metrics, filters and search.",
        tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    },
];

export const skillsData = [
    "REACT",
    "NEXT.JS",
    "NodeJS",
    "HTML",
    "CSS", 
    "JavaScript",
    "Salesforce",
    "SAP",
    "Python",
    ".Net",
    "Express",
    "PHP",
    "Power Query",
    "Excel",
    "MongoDB",
    "Prisma",
    "PostgreSQL",
    "Supabase",
    "Docker",
    "TypeScript",
    "Git",
    "Redux",
    "Tailwind",
    "Bootstrap",
    "Material UI",
    "Framer Motion"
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
