"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { useSectionInView } from "@/lib/hooks";

const About = () => {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      id="about"
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
    >
      <SectionHeading>About Me</SectionHeading>
      <p className="mb-3">
        I&apos;m <span className="font-medium">Alvaro Augusto Fernandes</span>,
        a <span className="font-medium">Full Stack Developer</span> building
        and running production software with{" "}
        <span className="font-semibold text-red-700">React, TypeScript and Node.js</span>. I
        currently develop client projects at{" "}
        <span className="font-medium">Juuce Interactive</span>, and I design,
        build and operate my own products end to end, including{" "}
        <span className="font-semibold text-red-700">SplitShift</span>, a timesheet and
        invoicing platform used weekly by a real workforce, and{" "}
        <span className="font-semibold text-red-700">TradieOne</span>, a B2B SaaS for trades
        businesses.
      </p>
      <p>
        I&apos;m comfortable across frontend, backend, data and deployment, and
        AI-assisted development with{" "}
        <span className="font-semibold text-red-700">Claude Code</span> is part of my daily
        practice. I bring more than a decade of development experience across
        Australia and Brazil, a Bachelor&apos;s in Digital Design, an MBA in
        Project Management and a Full Stack Developer Certificate from the
        University of Sydney.
      </p>
    </motion.section>
  );
};

export default About;
