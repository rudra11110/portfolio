
import React from "react";
import { motion } from "framer-motion";

export default function Hero(){
  return (
    <section className="pt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{x:-30,opacity:0}} animate={{x:0,opacity:1}} transition={{duration:0.6}}>
          <h1 className="text-4xl md:text-5xl font-extrabold">Hi, I'm Rudresh Nataraj — a MERN Stack Developer</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">I build reliable, scalable web apps with React, Node.js and MongoDB. I focus on clean architecture, accessible UI and measurable performance improvements.</p>
          <div className="mt-6 flex gap-3">
            <a href="/resume.pdf" className="inline-flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-md shadow hover:opacity-95">Download Resume</a>
            <a href="#projects" className="inline-flex items-center gap-2 px-4 py-2 border rounded-md">View Projects</a>
          </div>
          <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            <div>📧 <a href="mailto:prajwal656589@gmail.com" className="underline">prajwal656589@gmail.com</a></div>
            <div>📞 8217355197</div>
          </div>
        </motion.div>
        <motion.div initial={{scale:0.95,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:0.6}} className="flex justify-center">
          <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
            <img src="/assets/photo.jpg" alt="Rudresh" className="object-cover w-full h-full" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
