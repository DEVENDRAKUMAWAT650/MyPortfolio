"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { BriefcaseBusiness, Clock, MapPin } from "lucide-react";
import {
  SiCplusplus, SiPython, SiPostgresql, SiNumpy, SiPandas,
  SiScikitlearn, SiPytorch, SiLangchain, SiFastapi, SiRedis,
  SiDocker, SiGit, SiGithub, SiReact, SiNextdotjs, SiHtml5,
  SiCss, SiTailwindcss, SiMysql, SiMongodb, SiTensorflow,
  SiLinux, SiPostman
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { TbSql } from "react-icons/tb";
import { FaAws } from "react-icons/fa";
import { motion } from "framer-motion";
import LeetcodeHeatmap from "../components/LeetcodeHeatmap";

const skillsList = [
  { label: "C++", Icon: SiCplusplus, color: "#00599C" },
  { label: "Python", Icon: SiPython, color: "#3776AB" },
  { label: "SQL", Icon: TbSql, color: "#e38c00" },
  { label: "React.js", Icon: SiReact, color: "#61DAFB" },
  { label: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
  { label: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { label: "CSS3", Icon: SiCss, color: "#1572B6" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#38B2AC" },
  { label: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { label: "AWS", Icon: FaAws, color: "#FF9900" },
  { label: "Scikit-Learn", Icon: SiScikitlearn, color: "#F7931E" },
  { label: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
  { label: "Pandas", Icon: SiPandas, color: "#130654" },
  { label: "NumPy", Icon: SiNumpy, color: "#4DABCF" },
  { label: "LangChain", Icon: SiLangchain, color: "#1C3C3C" },
  { label: "FastAPI", Icon: SiFastapi, color: "#009688" },
  { label: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
  { label: "Redis", Icon: SiRedis, color: "#DC382D" },
  { label: "Docker", Icon: SiDocker, color: "#2496ED" },
  { label: "Git", Icon: SiGit, color: "#F05032" },
  { label: "GitHub", Icon: SiGithub, color: "#ffffff" },
  { label: "Linux", Icon: SiLinux, color: "#FCC624" },
  { label: "VS Code", Icon: VscCode, color: "#007ACC" },
  { label: "Postman", Icon: SiPostman, color: "#FF6C37" },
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
  const tabs = ["All", "Experience", "Education", "Certifications", "Projects"];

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
      <div className="flex flex-col md:flex-row gap-8 md:gap-12 mb-16 text-left items-start w-full">
        {/* Left Column: Profile Info */}
        <div className="flex flex-col items-center md:items-start gap-4 w-full md:w-[220px] shrink-0">

          {/* Animated Avatar Container */}
          <div className="relative w-[120px] h-[120px] md:w-[150px] md:h-[150px] shrink-0 group rounded-2xl overflow-hidden bg-[#111111] shadow-2xl">
            {/* Spinning silver line */}
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0_320deg,#e5e7eb_360deg)] animate-[spin_3s_linear_infinite]"></div>

            {/* Actual Image container masking the inside */}
            <div className="absolute inset-[2px] rounded-2xl overflow-hidden bg-[#000000] z-10">
              <Image
                src="/avatar_devendra.png"
                alt="Devendra Kumawat"
                fill
                className="object-cover scale-[1.02] group-hover:scale-100 transition-transform duration-500"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1 items-center md:items-start mt-2 w-full text-center md:text-left">
            <h1 className="text-2xl font-bold flex items-center justify-center md:justify-start gap-2">
              Devendra Kumawat <span className="text-xl">🚀</span>
            </h1>
            <p className="text-[#a1a1aa] font-mono text-[15px] mb-2">@DEVENDRA_KUMAWAT</p>
            <div className="flex flex-col gap-2.5 text-[#a1a1aa] text-sm mt-1 border-t border-dashed border-[#232326] pt-4 w-full">
              <div className="flex flex-row items-center justify-center md:justify-start gap-2.5">
                <MapPin size={16} className="text-[#52525B]" /> Jaipur, India
              </div>
              <div className="flex flex-row items-center justify-center md:justify-start gap-2.5">
                <Clock size={16} className="text-[#52525B]" /> {currentTime || "--:--:-- --"}
              </div>
              <div className="flex flex-row items-center justify-center md:justify-start gap-2.5">
                <svg className="w-4 h-4 text-[#52525B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <a href="tel:+916375387416" className="hover:text-white transition-colors">+91 6375387416</a>
              </div>
            </div>

            {/* Social & Contact Buttons inside Sidebar */}
            <div className="flex flex-col gap-3 w-full mt-6">
              <a href="mailto:kumawatdevendra576@gmail.com" className="w-full flex items-center justify-center gap-2 bg-white text-black px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-200 transition-all shadow-[0_4px_14px_0_rgba(255,255,255,0.15)] hover:scale-[1.02]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                Email Me
              </a>
              <div className="flex items-center gap-3 w-full">
                <a href="https://www.linkedin.com/in/devendra-kumawat-16a20129b/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-[#161618] border border-[#232326] hover:border-[#52525B] px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#1f1f22] transition-all text-white">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                  LinkedIn
                </a>
                <a href="https://github.com/DEVENDRAKUMAWAT650" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 bg-[#161618] border border-[#232326] hover:border-[#52525B] px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#1f1f22] transition-all text-white">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                  GitHub
                </a>
              </div>
              <a href="/Devendra_Kumawat_Resume.pdf" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 bg-[#161618] border border-[#232326] hover:border-[#52525B] px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-[#1f1f22] transition-all text-[#a1a1aa] hover:text-white mt-1">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                Resume
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Bio / Description */}
        <div className="flex flex-col flex-1 w-full mt-4 md:mt-0 min-w-0">
          <SectionHeader title="About Me" />
          <div className="space-y-4 text-[#a1a1aa] leading-8 text-[15px] bg-[#111111]/40 border border-[#232326]/50 p-6 sm:p-8 rounded-2xl shadow-sm mb-8">
            <p className="text-justify sm:text-left">
              Hey! I&apos;m an <strong className="text-white font-medium">AWS AI/ML Intern</strong> and <strong className="text-white font-medium">Full Stack Developer</strong> based in Jaipur. I have hands-on experience working with <strong className="text-white font-medium">Python</strong>, <strong className="text-white font-medium">AWS Cloud Services</strong>, <strong className="text-white font-medium">Machine Learning</strong>, and building scalable web applications.
            </p>
            <p className="text-justify sm:text-left">
              I am passionate about building AI-powered solutions, cloud-native systems, and continuously learning emerging technologies to solve real-world problems. Whether wrangling data with <strong className="text-white font-medium">Pandas &amp; NumPy</strong>, developing responsive frontends with <strong className="text-white font-medium">React.js &amp; Next.js</strong>, or deploying applications on cloud architectures, I love constructing complete, end-to-end user experiences.
            </p>
          </div>

          <LeetcodeHeatmap />
        </div>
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
            {[...skillsList.slice(0, 12), ...skillsList.slice(0, 12)].map(({ label, Icon, color }, index) => (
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
            {[...skillsList.slice(12), ...skillsList.slice(12)].map(({ label, Icon, color }, index) => (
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

      {/* Experience Section */}
      {(activeTab === "All" || activeTab === "Experience") && (
        <div className="mb-12">
          <SectionHeader title="Work Experience" />
          
          <div className="mt-2 border border-dashed border-[#232326] p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 bg-[#161618] rounded-lg border border-[#232326] flex items-center justify-center shrink-0 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]"></div>
                <BriefcaseBusiness className="w-5 h-5 text-white relative z-10" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-white font-medium text-[15px] hover:underline underline-offset-4 decoration-[#52525B]">Grras Solutions Pvt. Ltd.</h3>
                  <span className="text-[#52525B] text-xs">↗</span>
                  <span className="bg-[#052e16] text-[#22c55e] text-[10px] px-2 py-0.5 rounded-full border border-[#14532d] flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse"></span> Present
                  </span>
                </div>
                <p className="text-[#a1a1aa] text-sm mt-0.5 font-medium">AWS AI/ML Intern</p>
                <ul className="text-xs text-[#8a8a93] list-disc list-inside mt-2 space-y-1 pl-1">
                  <li>Developed AI/ML solutions using Python and AWS services.</li>
                  <li>Worked with EC2, S3, IAM, Lambda, SQS and RDS.</li>
                  <li>Built REST APIs using FastAPI.</li>
                  <li>Collaborated using Git and GitHub for version control.</li>
                </ul>
              </div>
            </div>
            <div className="text-left sm:text-right font-mono text-xs text-[#a1a1aa] flex flex-col gap-1 sm:gap-0.5 pl-16 sm:pl-0 shrink-0">
              <p>Current</p>
              <p>Jaipur, India</p>
            </div>
          </div>

          <div className="mt-4 border border-dashed border-[#232326] p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 bg-[#161618] rounded-lg border border-[#232326] flex items-center justify-center shrink-0 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]"></div>
                <BriefcaseBusiness className="w-5 h-5 text-white relative z-10" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-white font-medium text-[15px] hover:underline underline-offset-4 decoration-[#52525B]">LinuxWorld Informatics Pvt. Ltd.</h3>
                  <span className="text-[#52525B] text-xs">↗</span>
                  <span className="bg-[#1e1b4b] text-[#818cf8] text-[10px] px-2 py-0.5 rounded-full border border-[#312e81] flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 bg-[#818cf8] rounded-full"></span> Completed
                  </span>
                </div>
                <p className="text-[#a1a1aa] text-sm mt-0.5 font-medium">Python Developer Intern</p>
                <ul className="text-xs text-[#8a8a93] list-disc list-inside mt-2 space-y-1 pl-1">
                  <li>Developed Python-based applications and automation scripts.</li>
                  <li>Worked in Linux environment and shell scripting.</li>
                  <li>Debugged backend modules and optimized performance.</li>
                </ul>
              </div>
            </div>
            <div className="text-left sm:text-right font-mono text-xs text-[#a1a1aa] flex flex-col gap-1 sm:gap-0.5 pl-16 sm:pl-0 shrink-0">
              <p>Jun 2025 - Aug 2025</p>
              <p>India</p>
            </div>
          </div>
        </div>
      )}

      {/* Education Section */}
      {(activeTab === "All" || activeTab === "Education") && (
        <div className="mb-12">
          <SectionHeader title="Education" />
          <div className="mt-2 border border-dashed border-[#232326] p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#161618] rounded-lg border border-[#232326] flex items-center justify-center shrink-0">
                <span className="text-xl">🎓</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-medium text-[15px] hover:underline underline-offset-4 decoration-[#52525B]">Arya College of Engineering</h3>
                  <span className="bg-[#1e1b4b] text-[#818cf8] text-[10px] px-2 py-0.5 rounded-full border border-[#312e81] flex items-center gap-1.5 font-medium">CGPA: 9.3/10</span>
                </div>
                <p className="text-[#a1a1aa] text-sm mt-0.5 font-medium">B.Tech in Computer Science (Artificial Intelligence)</p>
              </div>
            </div>
            <div className="text-left sm:text-right font-mono text-xs text-[#a1a1aa] flex flex-col gap-1 sm:gap-0.5 pl-16 sm:pl-0 shrink-0">
              <p>2023 - 2027</p>
              <p>Jaipur, India</p>
            </div>
          </div>
        </div>
      )}

      {/* Certifications Section */}
      {(activeTab === "All" || activeTab === "Certifications") && (
        <div className="mb-12">
          <SectionHeader title="Certifications" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {([
              {
                title: "Fundamentals of Object Oriented Programming",
                org: "Indian Institute of Technology Roorkee (IIT Roorkee) | NPTEL",
                desc: "Elite Certification, Course completed with a consolidated score of 60%. Course covered OOP design, methods, classes, and inheritance patterns.",
                issued: "Jan-Apr 2025",
                verifyUrl: "/nptel_certificate.png",
                image: "/nptel_certificate.png",
              },
              {
                title: "Problem Solving & Innovation - Advanced",
                org: "Wadhwani Foundation",
                desc: "Successfully completed advanced training module on critical thinking, strategic problem solving, and modern business innovation methods.",
                issued: "Aug 2025",
                verifyUrl: "/problem_solving_certificate.pdf",
                image: null,
              },
              {
                title: "Python Training Certification",
                org: "LinuxWorld Informatics Pvt. Ltd.",
                desc: "Unlocking the Full Potential of Python for Streamlined Development, Enhanced Functionality, and Transformative Solutions under the mentorship of Mr. Vimal Daga.",
                issued: "Aug 2025",
                verifyUrl: "/python_training_certificate.pdf",
                image: null,
              },
              {
                title: "AWS AI Practitioner",
                org: "Amazon Web Services (AWS)",
                desc: "Focused on AWS AI/ML services, foundational machine learning models, and cloud-native intelligence platforms. (In Progress)",
                issued: "In Progress",
                verifyUrl: "#",
                image: null,
              },
              {
                title: "Data Science Certification",
                org: "In Progress",
                desc: "A comprehensive course module focusing on statistics, data manipulation, cleaning, and model prediction. (In Progress)",
                issued: "In Progress",
                verifyUrl: "#",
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
                    <span className="text-white text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full shadow-[0_4px_14px_0_rgba(0,0,0,0.5)]">View Document ↗</span>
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
                    <span className="bg-[#161618] text-[#a1a1aa] font-mono text-[10px] px-2 py-0.5 rounded-sm border border-[#232326]">{cert.issued.startsWith("In") ? cert.issued : `Issued ${cert.issued}`}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-sm border ml-auto ${cert.issued.startsWith("In") ? "bg-[#1f1b0d] text-[#fcd34d] border-[#78350f]" : "bg-[#0d1f0f] text-[#4ade80] border-[#14532d]"}`}>{cert.issued.startsWith("In") ? "Pending" : "Verified"}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Projects Section */}
      {(activeTab === "All" || activeTab === "Projects") && (
        <div className="mb-12">
          <SectionHeader title="Projects" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {/* Project 1 */}
            <div className="border border-dashed border-[#232326] p-4 rounded-xl flex flex-col gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer group">
              <div className="w-full h-48 bg-white rounded-lg border border-[#232326] overflow-hidden relative group-hover:border-[#52525B] transition-colors flex items-center justify-center">
                <img
                  src="/movie_rec_system.png"
                  alt="Movie Recommendation System"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-30 group-hover:opacity-10 transition-opacity duration-500" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-white font-medium text-[15px] group-hover:underline underline-offset-4 decoration-[#52525B]">Movie Recommendation System</h3>
                  <div className="flex gap-2 text-[#a1a1aa]">
                    <a href="https://github.com/DEVENDRAKUMAWAT650" target="_blank" rel="noopener noreferrer">
                      <svg className="w-4 h-4 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                    </a>
                  </div>
                </div>
                <p className="text-[#a1a1aa] text-xs leading-relaxed mb-3 line-clamp-2">Developed a content-based movie recommendation system using Python, Scikit-learn, and Cosine Similarity.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Python</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Scikit-learn</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Cosine Similarity</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="border border-dashed border-[#232326] p-4 rounded-xl flex flex-col gap-4 transition-colors hover:bg-[#111111]/50 cursor-pointer group">
              <div className="w-full h-48 bg-white rounded-lg border border-[#232326] overflow-hidden relative group-hover:border-[#52525B] transition-colors flex items-center justify-center">
                <img
                  src="/rag_architecture.png"
                  alt="RAG Chatbot Architecture"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] to-transparent opacity-30 group-hover:opacity-10 transition-opacity duration-500" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-white font-medium text-[15px] group-hover:underline underline-offset-4 decoration-[#52525B]">RAG Chatbot</h3>
                  <div className="flex gap-2 text-[#a1a1aa]">
                    <a href="https://github.com/DEVENDRAKUMAWAT650" target="_blank" rel="noopener noreferrer">
                      <svg className="w-4 h-4 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path></svg>
                    </a>
                  </div>
                </div>
                <p className="text-[#a1a1aa] text-xs leading-relaxed mb-3 line-clamp-2">A production-grade RAG pipeline featuring Qdrant vector search, Redis caching, and Opik LLM monitoring with Mistral.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">FastAPI</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Qdrant</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Redis</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">LangChain</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Mistral</span>
                  <span className="bg-[#161618] text-[#a1a1aa] text-[10px] px-2 py-0.5 rounded-sm">Opik</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="w-full border-t border-dashed border-[#232326] pt-10 mt-4">
        <div className="flex justify-center">
          <p className="bg-gradient-to-b from-[#cbd5e1] via-[#94a3b8] to-[#475569] bg-clip-text text-center text-[4.4rem] font-black uppercase leading-none tracking-[0.16em] text-transparent sm:text-[6rem]">
            Devendra
          </p>
        </div>
      </div>

    </main>
  );
}
