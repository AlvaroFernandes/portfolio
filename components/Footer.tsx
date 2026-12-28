import React from "react";

const Footer = () => {
  return (
    <footer className="mb-10 px-4 text-center text-gray-300">
      <small className="mb-2 block text-xs">
        &copy; {new Date().getFullYear()} Alvaro Fernandes. All rights reserved.{" "}
      </small>
      <p className="text-xs">
        <span className="font-semibold">This website technologies:</span>{" "}
        React, Next.js (App Router, static export), TypeScript, Tailwind CSS,
        Framer Motion, Formspree, GitHub Actions CI/CD, Hostinger hosting.
      </p>
    </footer>
  );
};

export default Footer;
