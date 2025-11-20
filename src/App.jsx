
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App(){
  const [dark, setDark] = useState(()=>{
    try{ const v = localStorage.getItem('theme'); if(v) return v==='dark'; return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches }catch(e){return false}
  });
  useEffect(()=>{ const root=document.documentElement; if(dark) root.classList.add('dark'); else root.classList.remove('dark'); localStorage.setItem('theme', dark? 'dark':'light') },[dark]);

  useEffect(()=>{ document.title = "Rudresh Nataraj — Portfolio" },[]);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Nav dark={dark} setDark={setDark} />
        <main>
          <Routes>
            <Route path="/" element={<><Hero /><Projects /></>} />
            <Route path="/projects" element={<Projects/>} />
            <Route path="/resume" element={<Resume/>} />
            <Route path="/contact" element={<Contact/>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}
