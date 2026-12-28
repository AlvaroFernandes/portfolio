"use client";
import type { ProjectData } from "@/lib/data";
import { BsArrowRight, BsGithub, BsBoxArrowUpRight } from "react-icons/bs";
import Link from "next/link";
import { useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";
import { motion } from "framer-motion";

type ProjectProps = ProjectData;

const Project = ({
  title,
  description,
  tags,
  imageUrl,
  githubUrl,
  liveUrl,
  caseStudy,
}: ProjectProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });

  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgress,
        opacity: opacityProgress,
      }}
      className="group mb-3 sm:mb-8 last:mb-0"
    >
      <section className="bg-gray-100 max-w-[42rem] border border-white/5 overflow-hidden sm:pr-8 relative sm:min-h-[20rem] mb-3 sm:mb-8 last:mb-0 sm:group-even:pl-8 hover:bg-gray-200 transition rounded-lg dark:bg-white/10 dark:hover:bg-white/20 dark:text-white">
        <div className={`pt-4 pb-6 px-5 sm:pl-10 sm:pr-2 sm:pt-10 flex flex-col h-full ${imageUrl ? "sm:max-w-[50%] sm:group-even:ml-[18rem]" : ""}`}>
          <h3 className="text-2xl font-semibold">{title}</h3>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
            {description}
          </p>
          {(githubUrl || liveUrl || caseStudy) && (
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
              {caseStudy && (
                <Link
                  href={`/projects/${caseStudy}/`}
                  data-umami-event="Open case study"
                  data-umami-event-project={title}
                  className="flex items-center gap-1 text-red-800 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition"
                >
                  Case study <BsArrowRight />
                </Link>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  data-umami-event="Open project code"
                  data-umami-event-project={title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-red-700 dark:hover:text-red-400 transition"
                >
                  <BsGithub /> Code
                </a>
              )}
              {liveUrl && (
                <a
                  href={liveUrl}
                  data-umami-event="Open project live site"
                  data-umami-event-project={title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-red-700 dark:hover:text-red-400 transition"
                >
                  <BsBoxArrowUpRight /> Live
                </a>
              )}
            </div>
          )}
          <ul className="flex flex-wrap mt-4 gap-2 sm:mt-auto">
            {tags.map((tag, index) => (
              <li
                key={index}
                className="bg-black/[0.7] px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white rounded-full"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
        {imageUrl && (
          <Image
            src={imageUrl}
            alt=""
            aria-hidden="true"
            className="sm:hidden mx-5 mb-5 w-[calc(100%-2.5rem)] rounded-lg shadow-lg"
          />
        )}
        {imageUrl && (
        <Image
          src={imageUrl}
          alt={title}
          quality={95}
          className="absolute hidden sm:block top-8 -right-40 w-[28.25rem] rounded-t-lg shadow-2xl group-even:right-[initial] group-even:-left-40 group-hover:-translate-x-3 group-hover:translate-y-3 group-hover:-rotate-2 transition group-hover:scale-[1.04] group-even:group-hover:translate-x-3 group-even:group-hover:translate-y-3 group-even:group-hover:rotate-2"
        />
        )}
      </section>
    </motion.div>
  );
};

export default Project;
