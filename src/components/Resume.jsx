
import React from "react";
import { motion } from "framer-motion";

export default function Resume(){
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <br />
      <motion.h2 initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} className="text-2xl font-bold">Resume</motion.h2>
      <div className="mt-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
        <h4 className="font-semibold">Summary</h4>
        <p className="mt-2 text-slate-600 dark:text-slate-300">MERN Stack Developer with hands-on experience building full-stack applications using React.js, Node.js, Express.js, and MongoDB. Skilled in REST API development, JWT authentication, and responsive UI design.</p>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div>
            <h5 className="font-medium">Education</h5>
            <ul className="mt-2 text-slate-600 dark:text-slate-300">
              <li><strong>B.E. - Computer Science & Engineering</strong> — Don Bosco Institute of Technology (2022–2026) — CGPA: 8.48</li>
              <li className="mt-2"><strong>PUC - Science</strong> — Govt. Junior College — 91%</li>
              <li className="mt-2"><strong>SSLC</strong> — St. Joseph's High School — 84.8%</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium">Certifications & Skills</h5>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Full-Stack Development 101 — Simplilearn (Nov 2025)</p>
            <p className="mt-3 text-slate-600 dark:text-slate-300"><strong>Skills:</strong> React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Node.js, Express.js, REST APIs, JWT, MongoDB, MySQL, Git.</p>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <a href="/resume.pdf" className="px-4 py-2 bg-sky-600 text-white rounded-md">Download PDF</a>
          <a href="/contact" className="px-4 py-2 border rounded-md">Get in touch</a>
        </div>
      </div>
    </section>
  )
}
