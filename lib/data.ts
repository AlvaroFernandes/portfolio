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
        title:"Bachelor in Digital Design",
        institution: "Universidade Anhembi Morumbi",
        location: "Sao Paulo - Brazil",
        description: "Earned a Bachelor's degree in Digital Design, building a solid foundation in design principles and web development.",
        icon: React.createElement(LuGraduationCap),
        data: '2005 - 2010'
    },
    {
        title:"Junior Front-End developer",
        institution: "Universidade Anhembi Morumbi",
        location: "Sao Paulo - Brazil",
        description: "Provided IT support for computer labs, ensuring system functionality and availability for academic use.",
        icon: React.createElement(CgWorkAlt),
        data: '2006 - 2008'
    },
       {
        title:"Front-End developer",
        institution: "Inso Technology Information System",
        location: "Sao Paulo - Brazil",
        description: "Developed applications and modules to streamline legal documentation processes and optimize website performance.",
        icon: React.createElement(CgWorkAlt),
        data: '2008 - 2009'
    },
       {
        title:"Front-End developer",
        institution: "Allied Advanced Technologies",
        location: "Sao Paulo - Brazil",
        description: "Maintained and developed e-commerce portals, addressing logistical challenges and enhancing user experience.",
        icon: React.createElement(CgWorkAlt),
        data: '2011 - 2011'
    },
       {
        title:"Front-End developer",
        institution: "X-GEN (Web Business Technology LTDA)",
        location: "Sao Paulo - Brazil",
        description: "Played a key role in redesigning the company's website and collaborated with a major telecommunications company to launch an e-commerce portal.",
        icon: React.createElement(CgWorkAlt),
        data: '2012 - 2012'
    },
       {
        title:"IT Analyst",
        institution: "EMC",
        location: "Sao Paulo - Brazil",
        description: "Led data reporting and project management for EMC storage systems, optimizing storage utilization and performance for clients.",
        icon: React.createElement(CgWorkAlt),
        data: '2012 - 2014'
    },
       {
        title:"Front-End developer",
        institution: "X-GEN (Web Business Technology LTDA)",
        location: "Sao Paulo - Brazil",
        description: "Developed and maintained critical product modules and enhanced the company’s website, improving user engagement and functionality.",
        icon: React.createElement(CgWorkAlt),
        data: '2014 - 2016'
    },
    {
        title:"Master of Business and Project Manager",
        institution: "Asia Pacific International College (APIC)",
        location: "Sydney - Australia",
        description: "Acquired strong business and project management skills, enhancing my ability to lead and deliver successful technology projects.",
        icon: React.createElement(LuGraduationCap),
        data: '2017 - 2018'
 
    },
    {
        title:"Door & Window technician",
        institution: "Easy Glide Doors & Rollers",
        location: "Sydney - Australia",
        description: "Provided technical expertise in door and window installation and maintenance, ensuring smooth operation and customer satisfaction.",
        icon: React.createElement(CgWorkAlt),
        data: '2017 - 2022'
    },
    {
        title:"Full-Stack BootCamp",
        institution: "The University of Sydney",
        location: "Sydney - Australia",
        description: "Completed a comprehensive Full Stack Developer program, gaining advanced skills in front-end and back-end technologies.",
        icon: React.createElement(LuGraduationCap),
        data: '2020 - 2020'
 
    },
    {
        title:"Junior developer & IT assistant",
        institution: "Black Lab Design",
        location: "Sydney - Australia",
        description: "Built a MERN stack application for digital signage management and automated data extraction processes to streamline operations and enhance efficiency.",
        icon: React.createElement(CgWorkAlt),
        data: '2022 - 2022'
    },
    {
        title:"Business Operations Analyst",
        institution: "Cisco",
        location: "Sydney - Australia",
        description: "Designed and automated data reporting processes using Python and Excel, significantly improving reporting accuracy and efficiency for the sales pipeline and metrics analysis.",
        icon: React.createElement(CgWorkAlt),
        data: '2023 - 2023'
    },

]