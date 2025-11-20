
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const siteMeta = { name: "Rudresh Nataraj", location: "Bengaluru, India" };

export default function Nav({ dark, setDark }){
  const loc = useLocation();
  return (
    <motion.header initial={{y:-30,opacity:0}} animate={{y:0,opacity:1}} className="backdrop-blur-sm glass fixed w-full z-40 top-0 left-0 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/assets/logo.svg" alt="logo" className="w-12 h-12 rounded-md shadow-sm bg-white dark:bg-slate-800" />
          <div>
            <Link to="/" className="font-semibold text-slate-900 dark:text-white">{siteMeta.name}</Link>
            <div className="text-xs text-slate-500 dark:text-slate-400">{siteMeta.location}</div>
          </div>
        </div>

        <nav className="flex items-center gap-4 text-sm">
          <Link to="/projects" className={`px-3 py-2 rounded-md ${loc.pathname==='/projects'?'bg-slate-100 dark:bg-slate-800':''}`}>Projects</Link>
          <Link to="/resume" className={`px-3 py-2 rounded-md ${loc.pathname==='/resume'?'bg-slate-100 dark:bg-slate-800':''}`}>Resume</Link>
          <Link to="/contact" className={`px-3 py-2 rounded-md ${loc.pathname==='/contact'?'bg-slate-100 dark:bg-slate-800':''}`}>Contact</Link>
          <button onClick={()=>setDark(!dark)} className="ml-4 px-3 py-2 rounded-md border dark:border-slate-700">{dark? 'Light' : 'Dark'}</button>
        </nav>
      </div>
    </motion.header>
  )
}
