"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { BriefcaseBusiness, Clock, MapPin } from "lucide-react";
import {
  SiCplusplus, SiPython, SiPostgresql, SiNumpy, SiPandas,
  SiScikitlearn, SiPytorch, SiLangchain, SiFastapi, SiRedis,
  SiDocker, SiGit, SiGithub
} from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { FaAws } from "react-icons/fa";
import { motion } from "framer-motion";

const skillsList = [
  { label: "C++", Icon: SiCplusplus, color: "#00599C" },
  { label: "Python", Icon: SiPython, color: "#3776AB" },
  { label: "SQL", Icon: TbSql, color: "#e38c00" },
  { label: "Machine Learning", Icon: null, color: "#a78bfa" },
  { label: "Deep Learning", Icon: null, color: "#f472b6" },
  { label: "NumPy", Icon: SiNumpy, color: "#4DABCF" },
  { label: "Pandas", Icon: SiPandas, color: "#130654" },
  { label: "Scikit-Learn", Icon: SiScikitlearn, color: "#F7931E" },
  { label: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
  { label: "RAG", Icon: null, color: "#34d399" },
  { label: "LangChain", Icon: SiLangchain, color: "#1C3C3C" },
  { label: "FastAPI", Icon: SiFastapi, color: "#009688" },
  { label: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
  { label: "Redis", Icon: SiRedis, color: "#DC382D" },
  { label: "AWS", Icon: FaAws, color: "#FF9900" },
  { label: "Docker", Icon: SiDocker, color: "#2496ED" },
  { label: "Git", Icon: SiGit, color: "#F05032" },
  { label: "GitHub", Icon: SiGithub, color: "#ffffff" },
];


const SectionHeader = ({ title }: { title: string }) => (
  <div className="relative inline-flex items-center text-white font-bold text-sm mb-4">
    <div className="absolute left-0 top-0 w-1.5 h-1.5 border-t-2 border-l-2 border-[#52525B]"></div>
    <div className="absolute left-0 bottom-0 w-1.5 h-1.5 border-b-2 border-l-2 border-[#52525B]"></div>
    <div className="absolute right-0 top-0 w-1.5 h-1.5 border-t-2 border-r-2 border-[#52525B]"></div>
    <div className="absolute right-0 bottom-0 w-1.5 h-1.5 border-b-2 border-r-2 border-[#52525B]"></div>
    <span className="px-3 py-1 font-sans">{title}</span>
  </div>
);

export default function Home() {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Experience", "Education", "Certifications", "Hackathons", "Projects", "Blogs"];

  const [currentTime, setCurrentTime] = useState("");
  useEffect(() => {
    const format = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "pm" : "am";
      const h12 = hours % 12 || 12;
      setCurrentTime(`${h12}:${minutes}:${seconds} ${ampm}`);
    };
    format();
    const id = setInterval(format, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="w-full pb-10">
      {/* Hero Section */}
      <div className="flex flex-col sm:flex-row items-start gap-6 mb-8 text-left">
        <div className="relative w-[120px] h-[120px] shrink-0 rounded-[20px] overflow-hidden border border-[#232326] shadow-xl">
          <Image
            src="/avatar.png"
            alt="Vishal Saini"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-1.5 mt-1 sm:mt-2 items-start">
          <h1 className="text-[24px] font-bold flex items-center gap-2 leading-none">
            Vishal Saini <span className="text-xl">🤟</span>
          </h1>
          <p className="text-[#a1a1aa] font-mono text-sm mb-1 tracking-wide">@its_Vish</p>
          <div className="flex flex-wrap items-center gap-3 text-[#a1a1aa] font-mono text-xs">
            <div className="flex flex-row items-center gap-1">
              <MapPin size={12} /> India
            </div>
            <span>·</span>
            <div className="flex flex-row items-center gap-1">
              <Clock size={12} /> {currentTime || "--:--:-- --"}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 text-[#a1a1aa] mb-8 max-w-[60ch] leading-7 text-[15px] text-left text-pretty">
        <p className="text-justify sm:text-left">
          Hey! I&apos;m an <strong className="text-white font-medium">AI/ML Engineer</strong> who loves turning research into real products. I work with <strong className="text-white font-medium inline-flex items-center gap-1">🔥 PyTorch</strong> and <strong className="text-white font-medium">Scikit-Learn</strong> to build and train models, and I&apos;m deep into <strong className="text-white font-medium">LangChain</strong> &amp; <strong className="text-white font-medium">RAG</strong> pipelines for production-grade AI agents.
        </p>
        <p className="text-justify sm:text-left">
          On the backend I ship fast, scalable APIs with <strong className="text-white font-medium inline-flex items-center gap-1">⚡ FastAPI</strong> backed by <strong className="text-white font-medium">PostgreSQL</strong> and <strong className="text-white font-medium">Redis</strong>, deployed on <strong className="text-white font-medium inline-flex items-center gap-1">☁️ AWS</strong> via <strong className="text-white font-medium">Docker</strong>. I write clean <strong className="text-white font-medium">Python</strong> and <strong className="text-white font-medium">C++</strong>, wrangle data with <strong className="text-white font-medium">NumPy &amp; Pandas</strong>, and I ❤️  <strong className="text-white font-medium">GPUs</strong>.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap items-center gap-3 mb-12 justify-start">
        <a
          href="https://x.com/its_Vish16"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-white/10 transition-all border border-white/10 shadow-[0_4px_14px_0_rgba(0,0,0,0.5)] hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 text-white"
        >
          <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
          Twitter Dm
        </a>
        <span className="text-[#a1a1aa] font-sans text-xs font-bold tracking-widest">OR</span>
        <a
          href="mailto:vishalsaini160204@gmail.com"
          className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-white/10 transition-all border border-white/10 shadow-[0_4px_14px_0_rgba(0,0,0,0.5)] hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 text-white"
        >
          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          Email Me
        </a>
        <div className="hidden sm:block h-4 w-px bg-[#303033] mx-1"></div>
        <a
          href="https://github.com/itsVish16"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-row items-center gap-2 bg-white/5 backdrop-blur-md p-1.5 rounded-lg hover:bg-white/10 transition-all border border-white/10 shadow-[0_4px_14px_0_rgba(0,0,0,0.5)] hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 text-white"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
        </a>
        <a
          href="/Vishal_Saini.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-row items-center gap-2 bg-white/5 backdrop-blur-md p-1.5 rounded-lg hover:bg-white/10 transition-all border border-white/10 shadow-[0_4px_14px_0_rgba(0,0,0,0.5)] hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:-translate-y-0.5 text-white"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        </a>
      </div>

      {/* Skills Section */}
      <div className="mb-12">
        <SectionHeader title="My Skills" />
        <div
          className="relative w-full overflow-hidden mt-4 pb-2 pt-2 flex flex-col gap-3"
          style={{ maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)" }}
        >
          {/* Row 1: Forward */}
          <div className="flex w-max animate-[marquee_50s_linear_infinite] hover:[animation-play-state:paused] gap-2.5">
            {[...skillsList.slice(0, 9), ...skillsList.slice(0, 9)].map(({ label, Icon, color }, index) => (
              <motion.div
                key={`${label}-${index}`}
                whileHover={{ scale: 1.05, translateY: -2 }}
                className="flex flex-row items-center gap-1.5 text-xs font-medium text-white px-3 py-1.5 rounded-full border border-[#232326] hover:border-[#52525B] cursor-pointer shadow-sm bg-white/5 backdrop-blur-md transition-all shrink-0"
              >
                {Icon && <Icon style={{ color }} className="w-3.5 h-3.5 shrink-0" />}
                {label}
              </motion.div>
            ))}
          </div>
          {/* Row 2: Reverse */}
          <div className="flex w-max animate-[marquee-reverse_50s_linear_infinite] hover:[animation-play-state:paused] gap-2.5">
            {[...skillsList.slice(9), ...skillsList.slice(9)].map(({ label, Icon, color }, index) => (
              <motion.div
                key={`${label}-${index}`}
                whileHover={{ scale: 1.05, translateY: -2 }}
                className="flex flex-row items-center gap-1.5 text-xs font-medium text-white px-3 py-1.5 rounded-full border border-[#232326] hover:border-[#52525B] cursor-pointer shadow-sm bg-white/5 backdrop-blur-md transition-all shrink-0"
              >
                {Icon && <Icon style={{ color }} className="w-3.5 h-3.5 shrink-0" />}
                {label}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Menu */}
      <div className="mb-12 flex flex-wrap gap-2 border-b border-dashed border-[#232326] pb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${activeTab === tab
              ? "bg-white text-black"
              : "bg-[#111111] text-[#a1a1aa] hover:bg-[#232326] hover:text-white border border-[#232326]"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {(activeTab === "All" || activeTab === "Experience") && (
        <div className="mb-12">
          {/* Work Experience Section */}
          <SectionHeader title="Work Experience" />
          <div className="mt-2 border border-dashed border-[#232326] p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 bg-[#161618] rounded-lg border border-[#232326] flex items-center justify-center shrink-0 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]"></div>
                <BriefcaseBusiness className="w-5 h-5 text-white relative z-10" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-medium text-[15px] hover:underline underline-offset-4 decoration-[#52525B]">Brudite Private Limited</h3>
                  <span className="text-[#52525B] text-xs">↗</span>
                  <span className="bg-[#052e16] text-[#22c55e] text-[10px] px-2 py-0.5 rounded-full border border-[#14532d] flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full"></span> Completed
                  </span>
                </div>
                <p className="text-[#a1a1aa] text-sm mt-0.5">Associate intern</p>
              </div>
            </div>
            <div className="text-left sm:text-right font-mono text-xs text-[#a1a1aa] flex flex-col gap-1 sm:gap-0.5 pl-16 sm:pl-0">
              <p>Jun 2025 - Aug 2025</p>
              <p>India</p>
            </div>
          </div>
        </div>
      )}

      {(activeTab === "All" || activeTab === "Education") && (
        <div className="mb-12">
          {/* Education Section */}
          <SectionHeader title="Education" />
          <div className="mt-2 border border-dashed border-[#232326] p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#161618] rounded-lg border border-[#232326] flex items-center justify-center shrink-0">
                <span className="text-xl">🎓</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-medium text-[15px] hover:underline underline-offset-4 decoration-[#52525B]">Arya College of Engineering</h3>
                </div>
                <p className="text-[#a1a1aa] text-sm mt-0.5">B.Tech</p>
              </div>
            </div>
            <div className="text-left sm:text-right font-mono text-xs text-[#a1a1aa] flex flex-col gap-1 sm:gap-0.5 pl-16 sm:pl-0">
              <p>Jaipur</p>
            </div>
          </div>
        </div>
      )}

      {(activeTab === "All" || activeTab === "Certifications") && (
        <div className="mb-12">
          {/* Certifications Section */}
          <SectionHeader title="Certifications" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {([
              {
                title: "Mathematics for Machine Learning",
                org: "DeepLearning.AI",
                desc: "Strengthened the math foundations behind modern ML models, including linear algebra, calculus, and probability.",
                issued: "2024",
                verifyUrl: "https://learn.deeplearning.ai/certificates/01cd2178-0811-4b2c-bf6a-31fc4609e730?usp=sharing",
                image: "/maths_ml_certificate.png",
              },
              {
                title: "Machine Learning Specialization",
                org: "DeepLearning.AI",
                desc: "Focused on core machine learning workflows like model training, evaluation, and applied predictive systems.",
                issued: "2024",
                verifyUrl: "https://learn.deeplearning.ai/certificates/74dde174-de37-40e8-a66e-49ce0d2dad0b?usp=sharing",
                image: "/ml_certificate.png",
              },
              {
                title: "Deep Learning Specialization",
                org: "DeepLearning.AI",
                desc: "Covered neural networks, optimization techniques, and deep learning patterns used in practical AI development.",
                issued: "2024",
                verifyUrl: "https://coursera.org/verify/",
                image: null,
              },
            ] as { title: string; org: string; desc: string; issued: string; verifyUrl: string; image: string | null }[]).map((cert, index) => (
              <a
                key={index}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-dashed border-[#232326] p-4 rounded-xl flex flex-col gap-4 transition-colors hover:bg-[#111111]/50 hover:border-[#52525B] cursor-pointer group"
              >
                {/* Certificate Image Preview */}
                <div className="w-full h-32 bg-[#161618] rounded-lg border border-[#232326] overflow-hidden relative">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-[#52525B]">
                      <span className="text-3xl">📜</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full shadow-[0_4px_14px_0_rgba(0,0,0,0.5)]">View Certificate ↗</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-col relative w-full h-full justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-white font-medium text-[15px] group-hover:underline underline-offset-4 decoration-[#52525B] leading-tight pr-4">{cert.title}</h3>
                      <div className="flex gap-2 text-[#a1a1aa] shrink-0">
                        <svg className="w-4 h-4 hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </div>
                    </div>
                    <p className="text-[#a1a1aa] text-xs leading-relaxed">{cert.org}</p>
                    <p className="text-[#a1a1aa] text-xs leading-relaxed mt-2 line-clamp-3">{cert.desc}</p>
                  </div>

                  <div className="flex items-center mt-2 w-full gap-2">
                    <span className="bg-[#161618] text-[#a1a1aa] font-mono text-[10px] px-2 py-0.5 rounded-sm border border-[#232326]">Issued {cert.issued}</span>
                    <span className="bg-[#0d1f0f] text-[#4ade80] text-[10px] px-2 py-0.5 rounded-sm border border-[#14532d] ml-auto">Verified</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {(activeTab === "All" || activeTab === "Hackathons") && (
        <div className="mb-12">
          {/* Hackathons Section */}
          <SectionHeader title="Hackathons" />
          <div className="flex flex-col gap-4 mt-2">
            {([
              { title: "Nirvana Summer Hackathon 2025", desc: "", badge: "Runner Up", color: "text-[#818cf8]", bg: "bg-[#1e1b4b]", border: "border-[#312e81]", certUrl: null },
              { title: "PyTorch x AMD Hackathon", desc: "", badge: "Participant", color: "text-[#a1a1aa]", bg: "bg-[#161618]", border: "border-[#232326]", certUrl: "/Vishal_Saini.pdf" },
              { title: "Commit to Change", desc: "AI Agents hackathon by Commet", badge: "Participant", color: "text-[#a1a1aa]", bg: "bg-[#161618]", border: "border-[#232326]", certUrl: null }
            ] as { title: string; desc: string; badge: string; color: string; bg: string; border: string; certUrl: string | null }[]).map((hack, index) => {
              const CardWrapper = hack.certUrl ? "a" : "div";
              const wrapperProps = hack.certUrl
                ? { href: hack.certUrl, target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
                <CardWrapper
                  key={index}
                  {...(wrapperProps as object)}
                  className="border border-dashed border-[#232326] p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:bg-[#111111]/50 hover:border-[#52525B] cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#161618] rounded-lg border border-[#232326] flex items-center justify-center shrink-0">
                      <span className="text-xl">🏆</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-white font-medium text-[15px] group-hover:underline underline-offset-4 decoration-[#52525B]">{hack.title}</h3>
                        <span className={`${hack.bg} ${hack.color} text-[10px] px-2 py-0.5 rounded-full border ${hack.border} flex items-center gap-1.5 font-medium whitespace-nowrap`}>
                          {hack.badge}
                        </span>
                      </div>
                      {hack.desc && <p className="text-[#a1a1aa] text-sm mt-0.5">{hack.desc}</p>}
                    </div>
                  </div>
                  {hack.certUrl && (
                    <div className="pl-16 sm:pl-0 flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                      <span className="bg-[#0d1f0f] text-[#4ade80] text-[10px] px-2.5 py-0.5 rounded-full border border-[#14532d] font-medium flex items-center gap-1">
                        <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        View Certificate ↗
                      </span>
                    </div>
                  )}
                </CardWrapper>
              );
            })}
          </div>
        </div>
      )}

      {(activeTab === "All" || activeTab === "Projects") && (
        <div className="mb-12">
          {/* Projects Section */}
          <SectionHeader title="Projects" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {/* Project 1 */}
            <div className="border border-dashed border-[#232326] p-4 rounded-xl flex flex-col gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer group">
              <div className="w-full h-32 bg-gradient-to-br from-[#161618] to-[#0A0A0A] rounded-lg border border-[#232326] overflow-hidden relative group-hover:border-[#52525B] transition-colors">
                <div className="absolute inset-0 flex items-center justify-center text-[#52525B] group-hover:scale-110 group-hover:text-white/20 transition-all duration-500">
                  <svg className="w-12 h-12 opacity-40 backdrop-blur-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-white font-medium text-[15px] group-hover:underline underline-offset-4 decoration-[#52525B]">E-Commerce Platform</h3>
                  <div className="flex gap-2 text-[#a1a1aa]">
                    <svg className="w-4 h-4 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                    <svg className="w-4 h-4 hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </div>
                </div>
                <p className="text-[#a1a1aa] text-xs leading-relaxed mb-3 line-clamp-2">A full-stack e-commerce solution with Next.js, Stripe, and PostgreSQL.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Next.js</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">TypeScript</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Tailwind CSS</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="border border-dashed border-[#232326] p-4 rounded-xl flex flex-col gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer group">
              <div className="w-full h-32 bg-gradient-to-br from-[#161618] to-[#0A0A0A] rounded-lg border border-[#232326] overflow-hidden relative group-hover:border-[#52525B] transition-colors">
                <div className="absolute inset-0 flex items-center justify-center text-[#52525B] group-hover:scale-110 group-hover:text-white/20 transition-all duration-500">
                  <svg className="w-12 h-12 opacity-40 backdrop-blur-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-white font-medium text-[15px] group-hover:underline underline-offset-4 decoration-[#52525B]">Realtime Chat App</h3>
                  <div className="flex gap-2 text-[#a1a1aa]">
                    <svg className="w-4 h-4 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                    <svg className="w-4 h-4 hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </div>
                </div>
                <p className="text-[#a1a1aa] text-xs leading-relaxed mb-3 line-clamp-2">Scalable chat app with WebSockets, Express, and Redis.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">React</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Node.js</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Socket.io</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {(activeTab === "All" || activeTab === "Blogs") && (
        <div className="mb-8">
          {/* Blogs Section */}
          <SectionHeader title="Blogs" />
          <div className="flex flex-col gap-4 mt-2">
            <Link href="/blogs/how-i-built-my-portfolio" className="border border-dashed border-[#232326] p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer group">
              <div className="flex gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-white font-medium text-[15px] group-hover:underline underline-offset-4 decoration-[#52525B]">How I built my portfolio</h3>
                  <p className="text-[#a1a1aa] text-xs leading-relaxed">A deep dive into Next.js App Router and Tailwind CSS architecture.</p>
                </div>
              </div>
              <div className="text-left sm:text-right font-mono text-xs text-[#a1a1aa] flex flex-col gap-1 sm:gap-0.5 shrink-0">
                <p>12 Mar 2026</p>
                <p>5 min read</p>
              </div>
            </Link>
            <Link href="/blogs/getting-started-with-ai-ml" className="border border-dashed border-[#232326] p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer group">
              <div className="flex gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-white font-medium text-[15px] group-hover:underline underline-offset-4 decoration-[#52525B]">Getting Started with AI/ML</h3>
                  <p className="text-[#a1a1aa] text-xs leading-relaxed">A beginner&apos;s guide to building your first neural network from scratch.</p>
                </div>
              </div>
              <div className="text-left sm:text-right font-mono text-xs text-[#a1a1aa] flex flex-col gap-1 sm:gap-0.5 shrink-0">
                <p>05 Feb 2026</p>
                <p>8 min read</p>
              </div>
            </Link>
          </div>
        </div>
      )}

      <div className="w-full border-t border-dashed border-[#232326] pt-10 mt-4">
        <div className="flex justify-center">
          <p className="bg-gradient-to-b from-[#cbd5e1] via-[#94a3b8] to-[#475569] bg-clip-text text-center text-[4.4rem] font-black uppercase leading-none tracking-[0.16em] text-transparent sm:text-[6rem]">
            Vishal
          </p>
        </div>
      </div>

    </main>
  );
}
