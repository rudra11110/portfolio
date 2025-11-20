
import React from "react";
import { motion } from "framer-motion";

export default function Contact(){
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <br />
      <motion.h2 initial={{y:10,opacity:0}} animate={{y:0,opacity:1}} className="text-2xl font-bold">Contact</motion.h2>
      <div className="mt-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
        <p className="text-slate-600 dark:text-slate-300">Want to work together? Send a message or reach out via email or LinkedIn.</p>
        <div className="mt-4 flex gap-3">
          <a href="mailto:prajwal656589@gmail.com" className="px-4 py-2 bg-sky-600 text-white rounded-md">Email me</a>
          <a href="https://linkedin.com/in/rudresh-nataraj-96447729" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md">LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
