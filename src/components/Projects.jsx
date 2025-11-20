
import React from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "Smart Food Ordering System (MERN Stack)", bullets: ["Full-stack food ordering platform with JWT authentication and role-based access.", "Developed 15+ REST APIs with optimized MongoDB queries improving API speed by 40%.", "Responsive dashboards with 10+ reusable components using React & Tailwind CSS."]},
  { title: "Notes App (MERN Stack)", bullets: ["Cloud-based notes app with CRUD features and secure JWT authentication.", "100+ concurrent user support with real-time MongoDB syncing.", "Implemented reusable components and Context API reducing redundancy by 30%."]},
  { title: "Home Design Website (HTML/CSS/JS)", bullets: ["Responsive static website with 20+ interior layout pages.", "Dynamic galleries with 50+ images improving engagement by 35%.", "Cross-browser optimized with flexbox & media queries."]},
];

export default function Projects(){
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-12">
      <br />
      <motion.h2 initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} className="text-2xl font-bold">Projects</motion.h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {projects.map((p,i)=> (
          <motion.article key={i} whileHover={{y:-6}} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border dark:border-slate-700">
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <ul className="mt-3 list-disc list-inside text-slate-600 dark:text-slate-300">
              {p.bullets.map((b,idx)=> <li key={idx}>{b}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
