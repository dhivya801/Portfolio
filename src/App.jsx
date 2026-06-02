/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue } from 'framer-motion';
import Lenis from 'lenis';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Code2, 
  Users, 
  Briefcase, 
  GraduationCap, 
  BookOpen,
  School,
  ArrowRight, 
  ExternalLink,
  Cpu, 
  Layers, 
  Zap, 
  Sparkles,
  Send,
  Clock,
  ArrowUpRight,
  Download,
  Terminal,
  Check,
  FileText,
  Database,
  Wrench,
  Brain,
  Award,
  ShieldCheck,
  Globe,
  Monitor,
  Tablet,
  Smartphone,
  RotateCw,
  X
} from 'lucide-react';
import AboutSection from './components/AboutSection';

const technicalSkills = [
  { name: "React.js", level: 92, accent: "#61DAFB", icon: <Code2 size={18} />, capabilities: ["Virtual DOM", "Hooks", "Context API", "Suspense"] },
  { name: "JavaScript", level: 94, accent: "#F7DF1E", icon: <Terminal size={18} />, capabilities: ["ES6+", "Async/Await", "Event Loop", "Closures"] },
  { name: "Tailwind CSS", level: 95, accent: "#06B6D4", icon: <Cpu size={18} />, capabilities: ["Utility-First", "JIT Compiler", "Grid/Flexbox", "Responsive"] },
  { name: "GitHub", level: 90, accent: "#A855F7", icon: <Github size={18} />, capabilities: ["Git Workflows", "Actions CI/CD", "Rebase", "PR Reviews"] },
  { name: "Node.js", level: 88, accent: "#339933", icon: <Layers size={18} />, capabilities: ["V8 Engine", "Streams", "Event Loop", "Child Processes"] },
  { name: "Express.js", level: 85, accent: "#828282", icon: <Zap size={18} />, capabilities: ["Middleware Stack", "Routing Engine", "Error Handlers", "Sessions"] },
  { name: "REST APIs", level: 87, accent: "#FF6C37", icon: <Globe size={18} />, capabilities: ["Stateless HTTP", "JWT Auth", "CORS/Headers", "Rate Limiting"] },
  { name: "MongoDB", level: 82, accent: "#47A248", icon: <Database size={18} />, capabilities: ["Aggregation", "Atlas Clusters", "Indexes", "Mongoose"] },
  { name: "Python", level: 80, accent: "#3776AB", icon: <Brain size={18} />, capabilities: ["Data Structures", "FastAPI", "OOP Core", "Automation"] },
  { name: "Java", level: 78, accent: "#007396", icon: <Wrench size={18} />, capabilities: ["JVM Core", "OOP Principles", "Multithreading", "Data Types"] }
];

const projectsData = [
  {
    title: "Event App",
    description: "A dynamic event management and booking platform with reactive layouts, interactive maps, and modern purchase screens.",
    tags: ["React.js", "Tailwind CSS", "Vercel", "JavaScript"],
    featured: true,
    github: "https://github.com/dhivya801/Event-App",
    live: "https://event-app-phi-seven.vercel.app",
    gridClass: "md:col-span-2 row-span-1"
  },
  {
    title: "Booksky App",
    description: "A streamlined book cataloging and library wishlist app to add, track, and filter your reading goals.",
    tags: ["JavaScript", "HTML", "CSS", "GitHub Pages"],
    featured: false,
    github: "https://github.com/dhivya801/Booksky-App",
    live: "https://dhivya801.github.io/Booksky-App/",
    gridClass: "md:col-span-1 row-span-1"
  },
  {
    title: "Restaurant App",
    description: "An interactive menu dashboard for dining operations enabling real-time billing logs, analytics summaries, and updates.",
    tags: ["JavaScript", "HTML", "CSS", "Interactive CSS"],
    featured: false,
    github: "https://github.com/dhivya801/Restaurant-App",
    live: "https://dhivya801.github.io/Restaurant-App/",
    gridClass: "md:col-span-1 row-span-1"
  },
  {
    title: "The Little Taco Shop",
    description: "A responsive restaurant website for a neighborhood taco business. Highlights menu items, hours, and contact details.",
    tags: ["HTML5", "CSS3", "Responsive", "Githack CDN"],
    featured: false,
    github: "https://github.com/dhivya801/The-Little-Taco-Shop",
    live: "https://raw.githack.com/dhivya801/The-Little-Taco-Shop/main/aboutme.html",
    gridClass: "md:col-span-1 row-span-1"
  }
];

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const heroVisualRef = useRef(null);
  const contactFormRef = useRef(null);
  const educationRef = useRef(null);

  const [activeStoryStep, setActiveStoryStep] = useState(0);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activePreviewProject, setActivePreviewProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [localTime, setLocalTime] = useState("");
  const [repos, setRepos] = useState([]);
  const [reposLoading, setReposLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/dhivya801/repos?sort=updated&per_page=9')
      .then(res => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          // Filter out forks and keep up to 6 repositories
          const filtered = data.filter(repo => !repo.fork);
          setRepos(filtered.slice(0, 6));
        }
        setReposLoading(false);
      })
      .catch(() => {
        setReposLoading(false);
      });
  }, []);

  // Fetch projects from backend API (falls back to local projectsData)
  useEffect(() => {
    const base = import.meta.env.VITE_API_URL || '';
    const url = `${base}/api/projects`;
    let cancelled = false;
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Projects fetch failed');
        return res.json();
      })
      .then(data => {
        if (!cancelled && Array.isArray(data)) {
          setProjects(data);
        }
      })
      .catch(() => {
        // ignore — fallback to local data
      })
      .finally(() => {
        if (!cancelled) setProjectsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  // Smooth Scrolling using Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Global Mouse Follow Glowing Orb coordinates
  const glowX = useSpring(useMotionValue(-200), { damping: 50, stiffness: 220, mass: 0.5 });
  const glowY = useSpring(useMotionValue(-200), { damping: 50, stiffness: 220, mass: 0.5 });

  useEffect(() => {
    const handleMouseMoveGlobal = (e) => {
      glowX.set(e.clientX - 200); // Center of the 400px wide glow
      glowY.set(e.clientY - 200);
    };
    window.addEventListener('mousemove', handleMouseMoveGlobal);
    return () => window.removeEventListener('mousemove', handleMouseMoveGlobal);
  }, [glowX, glowY]);

  // Scroll Progress indicator configuration
  const { scrollYProgress } = useScroll();
  const scrollSpring = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Scroll-linked timeline progress hooks
  const { scrollYProgress: eduScroll } = useScroll({
    target: educationRef,
    offset: ["start center", "end center"]
  });
  const eduScaleY = useSpring(eduScroll, {
    stiffness: 70,
    damping: 22,
    restDelta: 0.001
  });

  // IST clock setup
  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setLocalTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Parallax tilt effect for hero card
  const handleMouseMove = (e) => {
    if (!heroVisualRef.current) return;
    const card = heroVisualRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    const rotateX = -(y / (box.height / 2)) * 12; // tilt max 12deg
    const rotateY = (x / (box.width / 2)) * 12;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (!heroVisualRef.current) return;
    const card = heroVisualRef.current;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setFormSubmitted(false);
    }, 3000);
  };

  const handleServiceSelect = (serviceTitle) => {
    setFormData(prev => ({
      ...prev,
      message: `Hi Dhivya,\n\nI'm inquiring about your "${serviceTitle}" services! I'd love to chat about my project ideas and collaborate on a solution.`
    }));
    contactFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-brand-purple/30 selection:text-white font-inter overflow-hidden relative">
      
      {/* Scroll Progress indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-purple via-brand-blue to-brand-lavender z-[9999] origin-left"
        style={{ scaleX: scrollSpring }}
      />

      {/* Global Mouse Follow Glowing Orb */}
      <motion.div 
        className="fixed w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-brand-purple/8 to-brand-blue/8 blur-[120px] pointer-events-none z-0 hidden md:block"
        style={{ x: glowX, y: glowY }}
      />

      {/* Interactive Background Grid & Ambient Blur Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.06),transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom,rgba(56,189,248,0.04),transparent_50%)]" />
        {/* Fine background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Sticky Floating Blurry Navbar */}
      <nav className="fixed top-4 left-4 right-4 z-50 max-w-7xl mx-auto rounded-full border border-white/5 backdrop-blur-xl bg-bg-primary/50 py-3.5 px-6 sm:px-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <motion.a 
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-clash text-xl font-semibold tracking-wide text-white"
          >
            Dhivya<span className="text-brand-purple">.</span>
          </motion.a>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 sm:gap-8"
          >
            <a href="#about" className="text-xs sm:text-sm font-medium text-text-secondary hover:text-brand-purple transition-colors duration-300">About</a>
            <a href="#work" className="text-xs sm:text-sm font-medium text-text-secondary hover:text-brand-purple transition-colors duration-300">Projects</a>
            <a href="#education" className="text-xs sm:text-sm font-medium text-text-secondary hover:text-brand-purple transition-colors duration-300">Education</a>
            <a href="#services" className="text-xs sm:text-sm font-medium text-text-secondary hover:text-brand-purple transition-colors duration-300">Services</a>
            <a href="#contact" className="text-xs sm:text-sm font-medium text-text-secondary hover:text-brand-purple transition-colors duration-300">Contact</a>
          </motion.div>
        </div>
      </nav>

      {/* Main Page Container */}
      <div className="relative z-10">
        
        {/* 1. Hero Section */}
        <section className="min-h-screen flex items-center pt-28 lg:pt-36 px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
            
            {/* Left Side Content */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="lg:col-span-7 flex flex-col items-start"
            >
              {/* Intro Label with clear-to-blur reveal */}
              <motion.span 
                variants={fadeInUp}
                className="text-xs font-mono tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue font-bold uppercase mb-4"
              >
                HELLO, I'M
              </motion.span>

              {/* Name with text reveal */}
              <motion.h1 
                variants={fadeInUp} 
                className="font-clash text-6xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-blue to-brand-lavender leading-none mb-6"
              >
                Dhivya
              </motion.h1>

              {/* Role Typing Animation effect */}
              <motion.h2
                variants={fadeInUp}
                className="font-clash text-xl sm:text-3xl text-white font-medium mb-3 tracking-wide flex items-center gap-2 min-h-[40px]"
              >
                <span>Full Stack Developer</span>
                <span className="inline-block w-[3px] h-[24px] sm:h-[30px] bg-brand-purple animate-pulse" />
              </motion.h2>

              <motion.p 
                variants={fadeInUp} 
                className="text-base sm:text-lg text-text-secondary max-w-xl mb-10 font-manrope font-light leading-relaxed"
              >
                Passionate student developer focused on creating futuristic web experiences, scalable applications, and intelligent systems.
              </motion.p>

              {/* Magnetic Action Buttons */}
              <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4">
                <MagneticButton className="inline-block">
                  <a 
                    href="#work" 
                    className="group inline-flex items-center gap-2 bg-btn-purple text-white px-7 py-3.5 rounded-full font-medium transition-all duration-300 hover:bg-btn-hover hover:translate-y-[-2px] hover:shadow-[0_4px_20px_rgba(168,85,247,0.4)]"
                  >
                    View Projects
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </MagneticButton>
                <MagneticButton className="inline-block">
                  <a 
                    href="#contact" 
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium border border-white/10 bg-btn-dark text-white transition-all duration-300 hover:bg-white/10 hover:border-brand-purple/30 hover:translate-y-[-2px]"
                  >
                    Contact Me
                  </a>
                </MagneticButton>
              </motion.div>
            </motion.div>

            {/* Right Side Futuristic Profile frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center items-center relative"
            >
              {/* Outer floating blur back-glow */}
              <div className="absolute w-72 h-72 rounded-full bg-brand-purple/15 blur-[90px] -z-10 animate-pulse" />

              {/* The Floating Portrait Frame with Parallax Tilt */}
              <div 
                ref={heroVisualRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative w-full max-w-[340px] bg-bg-surface border border-white/10 rounded-3xl p-4 shadow-2xl transition-all duration-300 ease-out cursor-default overflow-hidden group"
              >
                {/* Highlight Gradient Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/5 via-transparent to-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Portrait Image Container */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 border border-white/5 bg-[#181818]">
                  <img 
                    src="dhivya.jpg" 
                    alt="Dhivya - Full Stack & AI Developer" 
                    className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-surface/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Content info */}
                <div className="space-y-1 px-2 pb-2">
                  <div className="flex items-center justify-between">
                    <span className="font-clash text-2xl font-semibold tracking-wide text-white group-hover:text-brand-lavender transition-colors">
                      Dhivya
                    </span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-lavender opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-purple"></span>
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-[11px] font-mono text-text-secondary">
                    <span>Full Stack Developer</span>
                    <span className="text-[10px] text-brand-lavender/90 bg-brand-purple/5 border border-brand-purple/10 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                      Student Pioneer
                    </span>
                  </div>
                </div>

                {/* Soft glow accent circle */}
                <div className="absolute bottom-[-20%] left-[-20%] w-48 h-48 rounded-full bg-brand-lavender/10 blur-[45px] pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </section>

        <AboutSection />

        {/* 3. Projects Section (Bento Grid) */}
        <section id="work" className="py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <h2 className="font-clash text-xs tracking-[0.2em] text-brand-purple uppercase mb-4">02 / Projects</h2>
              <h3 className="font-clash text-3xl sm:text-4xl font-medium tracking-tight">Projects</h3>
            </div>

          </div>

          {/* Projects Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {(projects.length ? projects : projectsData).map((project, idx) => (
              <div key={project._id || idx} className={project.gridClass || 'md:col-span-1 row-span-1'}>
                <ProjectCard 
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  featured={project.featured}
                  github={project.github}
                  live={project.live}
                  onPreview={() => setActivePreviewProject(project)}
                />
              </div>
            ))}

            {/* Featured Portfolio Card (Interactive, spans 1 column on bottom row) */}
            <div 
              onClick={() => setActivePreviewProject({
                title: "Full-Stack Portfolio",
                description: "This portfolio itself! An elegant, performance-oriented full stack showcase built with React, Tailwind, and custom interactive components.",
                tags: ["React.js", "Tailwind CSS", "Framer Motion", "Lenis Scroll"],
                github: "https://github.com/dhivya801",
                live: window.location.href
              })}
              className="md:col-span-1 row-span-1 bg-gradient-to-br from-brand-purple/5 via-brand-blue/5 to-transparent border border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-brand-purple/20 transition-all duration-300 relative overflow-hidden group cursor-pointer"
              style={{
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
              }}
            >
              {/* Subtle background overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/5 via-transparent to-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex flex-col justify-between h-full space-y-6 relative z-10 w-full">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-purple/25 bg-brand-purple/8 text-[9px] text-brand-lavender font-mono uppercase tracking-wider font-semibold">
                      <Code2 size={10} />
                      <span>Self / Meta Portfolio</span>
                    </div>
                    <span className="hidden group-hover:inline-block text-[9px] font-mono text-brand-purple bg-brand-purple/5 border border-brand-purple/10 px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                      Launch Inception Mode
                    </span>
                  </div>
                  <h4 className="font-clash text-xl font-semibold text-white group-hover:text-brand-purple transition-colors mb-3">
                    Full-Stack Developer Portfolio
                  </h4>
                  <p className="text-text-secondary font-manrope font-light text-xs sm:text-sm leading-relaxed mb-4">
                    This responsive project demonstrates custom spring physics tilt cards, interactive map links, and real-time simulator containers.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Technologies Used */}
                  <div className="space-y-1.5">
                    <span className="block text-[9px] font-mono uppercase tracking-wider text-text-secondary/50">Tech Stack</span>
                    <div className="flex flex-wrap gap-1.5">
                      {["React.js", "Tailwind CSS", "Framer Motion", "Lenis", "Lucide"].map((tech, idx) => (
                        <span key={idx} className="text-[9px] font-mono tracking-wide px-2 py-0.5 rounded bg-white/[0.02] border border-white/5 text-text-secondary/80">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                    <a 
                      href="https://github.com/dhivya801" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()} 
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-lavender hover:text-white transition-colors"
                    >
                      <Github size={12} />
                      Source Code
                    </a>
                    <span 
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-blue hover:text-white transition-colors"
                    >
                      <ExternalLink size={12} />
                      Live Demo
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 4. Education Timeline */}
        <section id="education" ref={educationRef} className="relative py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/5 overflow-hidden">
          
          {/* Spinning conic-gradient background aura matching Skills section */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none opacity-[0.12] animate-spin-slow -z-10"
            style={{
              background: 'conic-gradient(from 0deg, #A855F7, #38BDF8, #C084FC, #A855F7)',
              filter: 'blur(90px)'
            }}
          />

          {/* Section Header */}
          <div className="max-w-3xl mb-20 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-purple/20 bg-brand-purple/5 backdrop-blur-md mb-4">
              <Sparkles size={11} className="text-brand-blue" />
              <span className="text-[10px] font-mono tracking-widest text-brand-lavender uppercase font-medium">03 / Academics</span>
            </div>
            <h3 className="font-clash text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Education &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-blue to-brand-lavender">Continuous Learning</span>
            </h3>
            <p className="text-text-secondary font-manrope font-light text-sm sm:text-base leading-relaxed">
              My academic journey and continuous learning path in technology and software development.
            </p>
          </div>

          {/* Vertical Timeline container */}
          <div className="relative max-w-6xl mx-auto">
            
            {/* Base timeline line (centered on desktop, left-aligned on mobile) */}
            <div className="absolute left-[31px] sm:left-[39px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-white/[0.04] -z-10" />

            {/* Glowing moving gradient line */}
            <motion.div 
              className="absolute left-[31px] sm:left-[39px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] origin-top -z-10 bg-gradient-to-b from-brand-purple via-brand-blue to-brand-purple"
              style={{
                scaleY: eduScaleY,
                boxShadow: '0 0 8px rgba(168, 85, 247, 0.4), 0 0 16px rgba(168, 85, 247, 0.2)'
              }}
            />

            {/* Timeline Milestones list */}
            <div className="space-y-16 md:space-y-24 relative z-10">
              
              {/* Milestone 1: B.E. (Featured Card, Left Side on Desktop) */}
              <div className="relative grid md:grid-cols-2 items-center">
                {/* Left side card wrapper */}
                <div className="pl-16 sm:pl-24 md:pl-0 md:pr-16 w-full">
                  <EducationCard
                    index={0}
                    year="2024 – 2028 (Pursuing)"
                    degree="B.E. Computer Science and Engineering"
                    institution="Muthayammal Engineering College"
                    location="Rasipuram, Tamil Nadu"
                    accentColor="#A855F7"
                    featured={true}
                    icon={<GraduationCap size={22} />}
                    points={[
                      "Pursuing strong foundation in software development and full stack technologies",
                      "Exploring MERN stack development and modern web technologies",
                      "Actively building real-world projects and improving problem-solving skills",
                      "Participating in technical learning, coding practice, and collaborative development"
                    ]}
                  />
                </div>
                {/* Node dot (centered on desktop, left-aligned on mobile) */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-6 flex justify-center z-20">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-8 h-8 rounded-full bg-brand-purple/20 animate-ping" />
                    <div className="w-4 h-4 rounded-full border-2 border-[#0B0B0F] bg-brand-purple shadow-[0_0_12px_#A855F7]" />
                  </div>
                </div>
              </div>

              {/* Milestone 2: HSC (Right Side on Desktop) */}
              <div className="relative grid md:grid-cols-2 items-center">
                {/* Hidden spacing block for left column on desktop */}
                <div className="hidden md:block" />
                {/* Right side card wrapper */}
                <div className="pl-16 sm:pl-24 md:pl-16 w-full">
                  <EducationCard
                    index={1}
                    year="2023 – 2024"
                    degree="Higher Secondary School Certificate (HSC)"
                    institution="Bharathiyar Matric Higher Secondary School"
                    location="Attur, Tamil Nadu"
                    accentColor="#A855F7"
                    featured={true}
                    icon={<School size={20} />}
                    points={[
                      "Developed analytical thinking and logical problem-solving abilities",
                      "Built strong fundamentals in mathematics and computer science concepts",
                      "Actively participated in academic and technical activities"
                    ]}
                  />
                </div>
                {/* Node dot (centered on desktop, left-aligned on mobile) */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-6 flex justify-center z-20">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-8 h-8 rounded-full bg-brand-purple/20 animate-ping" />
                    <div className="w-4 h-4 rounded-full border-2 border-[#0B0B0F] bg-brand-purple shadow-[0_0_12px_#A855F7]" />
                  </div>
                </div>
              </div>

              {/* Milestone 3: SSLC (Left Side on Desktop) */}
              <div className="relative grid md:grid-cols-2 items-center">
                {/* Left side card wrapper */}
                <div className="pl-16 sm:pl-24 md:pl-0 md:pr-16 w-full">
                  <EducationCard
                    index={2}
                    year="2021 – 2022"
                    degree="Secondary School Leaving Certificate (SSLC)"
                    institution="Bharathiyar Matric Higher Secondary School"
                    location="Attur, Tamil Nadu"
                    accentColor="#A855F7"
                    featured={true}
                    icon={<BookOpen size={20} />}
                    points={[
                      "Established core academic foundation and learning discipline",
                      "Developed interest in technology and computer-related fields",
                      "Participated in school activities and collaborative learning"
                    ]}
                  />
                </div>
                {/* Node dot (centered on desktop, left-aligned on mobile) */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-6 flex justify-center z-20">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-8 h-8 rounded-full bg-brand-purple/20 animate-ping" />
                    <div className="w-4 h-4 rounded-full border-2 border-[#0B0B0F] bg-brand-purple shadow-[0_0_12px_#A855F7]" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 5. Services Section */}
        <section id="services" className="py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <h2 className="font-clash text-xs tracking-[0.2em] text-brand-purple uppercase mb-4">04 / Services</h2>
              <h3 className="font-clash text-3xl sm:text-4xl font-medium tracking-tight">Premium Solutions</h3>
            </div>
            <p className="text-text-secondary max-w-md mt-4 md:mt-0 font-manrope font-light">
              Converting complex visions into elegant, stable digital products that users love and startups scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              num="01"
              badge="Web Dev"
              icon={<Code2 size={20} />}
              title="Modern Web Development"
              description="Crafting elegant, custom layouts optimized for flawless rendering speeds, extreme responsive fidelity, and top organic SEO scores."
              onClick={() => handleServiceSelect("Modern Web Development")}
            />
            <ServiceCard 
              num="02"
              badge="Full Stack"
              icon={<Layers size={20} />}
              title="Full Stack Web Development"
              description="End-to-end engineered platforms combining highly secure node backends, MongoDB schemas, and buttery reactive components."
              onClick={() => handleServiceSelect("Full Stack Web Development")}
            />
            <ServiceCard 
              num="03"
              badge="UI Design"
              icon={<Cpu size={20} />}
              title="Responsive UI Design & REST APIs"
              description="Integrating generative LLM endpoints, custom search indices, and beautifully engineered APIs to augment client layouts."
              onClick={() => handleServiceSelect("Responsive UI Design & REST API Integration")}
            />
          </div>
        </section>

        {/* 6. Skills Section — Bento Grid style */}
        <section id="skills" className="relative py-28 lg:py-36 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/5 overflow-hidden">

          {/* Spinning conic-gradient aura */}
          <div
            className="absolute top-1/2 left-1/2 w-[900px] h-[900px] rounded-full pointer-events-none opacity-[0.12] animate-spin-slow"
            style={{
              background: 'conic-gradient(from 0deg, #A855F7, #38BDF8, #C084FC, #A855F7)',
              filter: 'blur(80px)'
            }}
          />

          {/* Floating Particles */}
          {[
            { l:'8%',  t:'15%', s:3, d:5   },
            { l:'22%', t:'72%', s:2, d:7   },
            { l:'55%', t:'9%',  s:4, d:4.5 },
            { l:'78%', t:'55%', s:2, d:6   },
            { l:'91%', t:'20%', s:3, d:8   },
            { l:'38%', t:'85%', s:2, d:5.5 },
            { l:'65%', t:'78%', s:3, d:7   },
            { l:'14%', t:'45%', s:2, d:4   },
            { l:'48%', t:'35%', s:4, d:9   },
            { l:'84%', t:'88%', s:2, d:6.5 },
          ].map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-brand-purple pointer-events-none animate-float-particle"
              style={{
                left: p.l, top: p.t,
                width: p.s + 'px', height: p.s + 'px',
                animationDuration: p.d + 's',
                animationDelay: (i * 0.4) + 's'
              }}
            />
          ))}

          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-purple/25 bg-brand-purple/8 backdrop-blur-md mb-6">
              <Zap size={11} className="text-brand-blue" />
              <span className="text-[10px] font-mono tracking-[0.22em] text-brand-lavender uppercase font-medium">05 / Capabilities</span>
            </div>
            <h3 className="font-clash text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Tech Stack &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-blue to-brand-lavender">Skills</span>
            </h3>
            <p className="text-text-secondary font-manrope font-light max-w-lg mx-auto text-sm sm:text-base">
              A curated set of technologies I use to build fast, beautiful, and intelligent digital experiences.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {technicalSkills.map((skill, index) => (
              <SkillProgressCard
                key={index}
                name={skill.name}
                level={skill.level}
                accent={skill.accent}
                icon={skill.icon}
                capabilities={skill.capabilities}
                delay={index * 0.04}
              />
            ))}
          </div>
        </section>

        {/* 7. Certifications Section (New futuristic minimal certificate UI) */}
        <section id="certifications" className="py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/5 relative">
          
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-purple/20 bg-brand-purple/5 backdrop-blur-md mb-4">
              <Award size={11} className="text-brand-purple" />
              <span className="text-[10px] font-mono tracking-widest text-brand-lavender uppercase font-medium">06 / Credentials</span>
            </div>
            <h3 className="font-clash text-3xl sm:text-4xl font-semibold tracking-tight">Verified Certifications</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <CertificationCard 
              title="Meta Front-End Developer" 
              issuer="Coursera / Meta"
              date="Issued 2025" 
              credentialId="META-FED-2025"
              icon={<ShieldCheck size={20} />} 
              accent="#38BDF8"
              delay={0}
            />
            <CertificationCard 
              title="Full Stack Open" 
              issuer="University of Helsinki"
              date="Issued 2025" 
              credentialId="HEL-FSO-2025"
              icon={<ShieldCheck size={20} />} 
              accent="#EC4899"
              delay={0.08}
            />
            <CertificationCard 
              title="MongoDB Associate Developer" 
              issuer="MongoDB University"
              date="Issued 2026" 
              credentialId="MDB-ASD-2026"
              icon={<ShieldCheck size={20} />} 
              accent="#10B981"
              delay={0.16}
            />
            <CertificationCard 
              title="AWS Cloud Practitioner" 
              issuer="Amazon Web Services"
              date="Issued 2026" 
              credentialId="AWS-ACP-2026"
              icon={<ShieldCheck size={20} />} 
              accent="#F59E0B"
              delay={0.24}
            />
            <CertificationCard 
              title="Google UX Foundations" 
              issuer="Coursera / Google"
              date="Issued 2024" 
              credentialId="GGL-UXF-2024"
              icon={<ShieldCheck size={20} />} 
              accent="#C084FC"
              delay={0.32}
            />
            <CertificationCard 
              title="Hackathon Winner — DevFest" 
              issuer="Google Developer Groups"
              date="Issued 2025" 
              credentialId="GDG-DFW-2025"
              icon={<Award size={20} />} 
              accent="#A855F7"
              delay={0.4}
            />
          </div>
        </section>

        {/* 8. Contact Section */}
        <section id="contact" className="py-24 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-white/5">
          <div ref={contactFormRef} className="grid lg:grid-cols-12 gap-12 items-center bg-bg-surface border border-white/5 rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden backdrop-blur-md shadow-2xl">
            {/* Ambient Background Light inside CTA */}
            <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-brand-purple/5 blur-[80px] pointer-events-none" />

            <div className="lg:col-span-6 space-y-8">
              <div>
                {/* Live Status indicator */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/20 bg-green-500/5 backdrop-blur-md mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-[10px] font-mono tracking-wide text-green-400">Available for select contracts starting July 2026</span>
                </div>

                <h2 className="font-clash text-xs tracking-[0.2em] text-brand-purple uppercase mb-4">07 / Collaboration</h2>
                <h3 className="font-clash text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] mb-6">
                  Let's construct something unforgettable.
                </h3>
                <p className="text-text-secondary font-manrope font-light max-w-md">
                  Whether you need a high-performance website, a complex full stack architecture, or a dedicated developer to bolster your technical team — I'd love to chat.
                </p>
              </div>

              {/* Dynamic local clock & contact coordinates */}
              <div className="space-y-4 pt-6 border-t border-white/5">
                {localTime && (
                  <div className="flex items-center gap-3 text-text-secondary/60 text-xs font-mono">
                    <Clock size={14} className="text-brand-purple" />
                    <span>Local Time: <span className="text-white">{localTime}</span> (IST)</span>
                  </div>
                )}
                
                <div className="flex flex-col gap-3 font-mono text-xs sm:text-sm">
                  <a href="mailto:dhivya@example.com" className="flex items-center gap-3 text-text-secondary hover:text-brand-purple transition-colors">
                    <Mail size={16} className="text-brand-purple" />
                    dhivya@example.com
                  </a>
                  
                  {/* Action items for Resume and external links */}
                  <div className="flex flex-wrap gap-4 pt-4">
                    <button 
                      onClick={() => setIsResumeOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs rounded-lg border border-brand-purple/20 bg-brand-purple/5 text-brand-lavender hover:bg-brand-purple/10 hover:border-brand-purple/30 transition-all cursor-pointer"
                    >
                      <FileText size={14} />
                      View Resume
                      <ArrowUpRight size={12} />
                    </button>
                    
                    <a 
                      href="/resume.pdf"
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs rounded-lg border border-white/10 bg-white/5 text-text-secondary hover:text-white hover:bg-white/10 transition-all"
                    >
                      <Download size={14} />
                      Download PDF
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact form */}
            <div className="lg:col-span-6 relative">
              {formSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-brand-purple/5 border border-brand-purple/20 rounded-2xl p-8 text-center"
                >
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="inline-block"
                  >
                    <Sparkles className="text-brand-purple mx-auto mb-4" size={36} />
                  </motion.div>
                  <h4 className="font-clash text-xl font-medium text-white mb-2">Message Dispatched Successfully</h4>
                  <p className="text-text-secondary text-sm">Thank you for reaching out. I'll read your proposal and respond within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-text-secondary/70 mb-2 font-mono">Your Identity</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Founder or Hiring Manager"
                      className="w-full bg-bg-primary/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-purple/40 focus:ring-1 focus:ring-brand-purple/20 transition-all font-manrope text-white placeholder-text-secondary/30" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-text-secondary/70 mb-2 font-mono">Digital Coordinates</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. partner@innovator.com"
                      className="w-full bg-bg-primary/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-purple/40 focus:ring-1 focus:ring-brand-purple/20 transition-all font-manrope text-white placeholder-text-secondary/30" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-text-secondary/70 mb-2 font-mono">Project Scope / Invitation Details</label>
                    <textarea 
                      rows="4"
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your goals, tech stack preferences, timelines, or roles..."
                      className="w-full bg-bg-primary/40 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-purple/40 focus:ring-1 focus:ring-brand-purple/20 transition-all font-manrope text-white resize-none placeholder-text-secondary/30" 
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-white text-bg-primary font-semibold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-brand-lavender hover:text-bg-primary transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-brand-lavender/20 active:translate-y-[1px]"
                  >
                    <span>Submit Message</span>
                    <Send size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

      </div>

      {/* 9. Footer */}
      <footer className="border-t border-white/10 bg-bg-surface relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <span className="font-clash text-lg font-semibold tracking-wide">Dhivya<span className="text-brand-purple">.</span></span>
            <span className="text-xs text-text-secondary/50 font-mono">&copy; {new Date().getFullYear()} Designed with absolute intentionality. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <SocialIcon href="https://github.com" icon={<Github size={18} />} />
            <SocialIcon href="https://linkedin.com" icon={<Linkedin size={18} />} />
            <SocialIcon href="mailto:dhivya@example.com" icon={<Mail size={18} />} />
          </div>
        </div>
      </footer>
 
      {/* Resume Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsResumeOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-bg-surface border border-white/10 rounded-2xl p-6 sm:p-8 z-10 shadow-2xl space-y-6 scrollbar-thin"
            >
              {/* Header */}
              <div className="flex justify-between items-start border-b border-white/5 pb-4">
                <div>
                  <h4 className="font-clash text-2xl font-medium text-white">Dhivya</h4>
                  <p className="text-xs font-mono text-brand-lavender mt-1">Full Stack Developer & Student Explorer</p>
                </div>
                <button 
                  onClick={() => setIsResumeOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-secondary hover:text-white transition-colors cursor-pointer"
                >
                  &times;
                </button>
              </div>
 
              {/* Body */}
              <div className="space-y-6 font-manrope font-light text-sm text-text-secondary leading-relaxed">
                {/* Summary */}
                <div className="space-y-2">
                  <h5 className="font-clash text-white text-base font-medium flex items-center gap-2">
                    <Sparkles size={14} className="text-brand-purple" />
                    Professional Summary
                  </h5>
                  <p className="text-xs sm:text-sm">
                    Designer-engineer hybrid specialized in developing high-performance full stack applications and clean interfaces. Proficient in React, Node.js, and Express, with a deep understanding of layouts and rendering latency optimization.
                  </p>
                </div>
 
                {/* Experience */}
                <div className="space-y-4">
                  <h5 className="font-clash text-white text-base font-medium flex items-center gap-2">
                    <Briefcase size={14} className="text-brand-purple" />
                    Core Academic Growth
                  </h5>
                  
                  <div className="space-y-3">
                    <div className="border-l-2 border-brand-purple/30 pl-4 space-y-1">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="font-medium text-white">Full Stack Developer Student</span>
                        <span className="font-mono text-xs text-brand-lavender">2024 - Present</span>
                      </div>
                      <p className="text-[11px] sm:text-xs">Self-Directed Study / Projects</p>
                      <p className="text-[11px] text-text-secondary/80">
                        Designed custom telemetry panels, e-commerce prototypes, and candidate evaluation setups using modern full-stack architectures.
                      </p>
                    </div>
                  </div>
                </div>
 
                {/* Education & Core Skills */}
                <div className="grid sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <h5 className="font-clash text-white text-base font-medium flex items-center gap-2">
                      <GraduationCap size={14} className="text-brand-purple" />
                      Academic Credentials
                    </h5>
                    <div className="space-y-1">
                      <p className="font-medium text-white text-xs sm:text-sm">B.E. in Computer Science & Engineering</p>
                      <p className="text-[11px] text-text-secondary/80">Muthayammal Engineering College (2024 - 2028)</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h5 className="font-clash text-white text-base font-medium flex items-center gap-2">
                      <Code2 size={14} className="text-brand-purple" />
                      Strategic Proficiencies
                    </h5>
                    <p className="text-[11px]">
                      React.js, Node.js, Express.js, MongoDB, RESTful APIs, Tailwind CSS, Python, Java, and Git.
                    </p>
                  </div>
                </div>
              </div>
 
              {/* Action Buttons */}
              <div className="flex justify-between items-center border-t border-white/5 pt-4">
                <span className="text-[10px] font-mono text-text-secondary/50">IST timezone availability</span>
                <div className="flex gap-3">
                  <a 
                    href="/resume.pdf"
                    download
                    className="px-4 py-2 bg-white text-bg-primary font-medium text-xs rounded-lg flex items-center gap-2 hover:bg-brand-lavender transition-colors cursor-pointer"
                  >
                    <Download size={12} />
                    Save PDF
                  </a>
                  <button 
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium text-xs rounded-lg flex items-center gap-2 cursor-pointer"
                  >
                    Print Resume
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Live Preview Simulator Modal */}
      <AnimatePresence>
        {activePreviewProject && (
          <LiveSimulatorModal 
            project={activePreviewProject}
            onClose={() => setActivePreviewProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponents

function MagneticButton({ children, className, ...props }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({ title, description, tags, featured, github, live, onPreview }) {
  const cardRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowPos({ x, y });
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      x: ((y - cy) / cy) * -6,
      y: ((x - cx) / cx) * 6
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      onClick={onPreview}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={`cursor-pointer group bg-bg-surface border flex flex-col justify-between hover:border-brand-purple/20 transition-all duration-300 relative overflow-hidden h-full rounded-3xl ${
        featured ? 'p-8 md:p-10 border-brand-purple/10' : 'p-6 sm:p-8 border-white/5'
      }`}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        boxShadow: hovered 
          ? '0 20px 40px rgba(0,0,0,0.6), 0 0 25px rgba(168,85,247,0.1)' 
          : '0 4px 20px rgba(0,0,0,0.3)'
      }}
    >
      {/* Spotlight highlight */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(350px circle at ${glowPos.x}px ${glowPos.y}px, rgba(168,85,247,0.08), transparent 75%)`
        }}
      />

      <div>
        <div className="flex justify-between items-start mb-6">
          <div className="w-11 h-11 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-brand-purple group-hover:scale-105 transition-transform duration-300">
            <Code2 size={20} />
          </div>
          
          {/* Hover suggestion badge */}
          <span className="hidden sm:inline-block text-[10px] font-mono text-brand-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-brand-purple/5 border border-brand-purple/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-semibold animate-pulse">
            Click to Launch Live App
          </span>

          <div className="flex items-center gap-3">
            <a 
              href={github} 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={(e) => e.stopPropagation()} 
              className="text-text-secondary hover:text-white transition-colors"
            >
              <Github size={16} />
            </a>
            <a 
              href={live} 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={(e) => e.stopPropagation()} 
              className="text-text-secondary hover:text-white transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
        
        <h4 className={`font-clash font-semibold text-white group-hover:text-brand-purple transition-colors mb-3 ${
          featured ? 'text-2xl sm:text-3xl' : 'text-xl'
        }`}>{title}</h4>
        
        <p className="text-text-secondary font-manrope font-light text-sm sm:text-base leading-relaxed mb-8">{description}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag, idx) => (
          <span key={idx} className="text-[10px] font-mono tracking-wide px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 text-text-secondary/80">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ServiceCard({ num, badge, icon, title, description, onClick }) {
  const cardRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setGlowPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="relative p-8 bg-bg-surface backdrop-blur-md border border-white/5 rounded-3xl flex flex-col justify-between hover:border-brand-purple/20 transition-all duration-300 overflow-hidden cursor-pointer group hover:-translate-y-1 hover:shadow-2xl"
    >
      {/* Radial Hover Glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(350px circle at ${glowPos.x}px ${glowPos.y}px, rgba(168,85,247,0.08), transparent 80%)`
        }}
      />

      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="text-[10px] font-mono text-text-secondary/40 font-semibold flex items-center gap-2">
            <span>{num}</span>
            <div className="w-8 h-[1px] bg-white/10" />
            <span className="text-[9px] text-brand-lavender/70 font-sans tracking-wider uppercase font-medium">{badge}</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-brand-purple group-hover:scale-110 group-hover:text-brand-lavender transition-all duration-300">
            {icon}
          </div>
        </div>
        <h4 className="font-clash text-lg font-medium text-white mb-2 group-hover:text-brand-purple transition-colors">{title}</h4>
        <p className="text-text-secondary font-manrope font-light text-sm leading-relaxed mb-6">{description}</p>
      </div>

      <div className="flex items-center gap-2 text-xs font-mono text-text-secondary/80 group-hover:text-white transition-colors pt-4 border-t border-white/5 mt-4">
        <span>Inquire Service</span>
        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  );
}

function SocialIcon({ href, icon }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-text-secondary hover:text-brand-purple hover:border-brand-purple/20 hover:bg-white/10 transition-all duration-300"
    >
      {icon}
    </a>
  );
}

function SkillProgressCard({ name, level, accent, icon, capabilities, delay }) {
  const cardRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = level;
      const duration = 1.2;
      const stepTime = 16; // ~60fps
      const steps = (duration * 1000) / stepTime;
      const increment = end / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setProgress(end);
          clearInterval(timer);
        } else {
          setProgress(Math.floor(start));
        }
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [inView, level]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowPos({ x, y });
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      x: ((y - cy) / cy) * -8,
      y: ((x - cx) / cx) * 8
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className="relative rounded-3xl overflow-hidden cursor-default group border border-white/5"
      style={{
        background: 'rgba(255,255,255,0.02)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease, box-shadow 0.4s ease',
        boxShadow: hovered
          ? `0 0 30px ${accent}15, 0 15px 45px rgba(0,0,0,0.5)`
          : `0 4px 20px rgba(0,0,0,0.3)`
      }}
    >
      {/* Rotating glow flow border shimmer */}
      <div
        className="absolute top-0 left-0 right-0 h-[1.5px] rounded-t-3xl"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accent}90 40%, ${accent} 50%, ${accent}90 60%, transparent 100%)`,
          backgroundSize: '200% 100%',
          animation: hovered ? 'shimmer-border 1.5s linear infinite' : 'none'
        }}
      />

      {/* Mouse spotlight */}
      <div
        className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${glowPos.x}px ${glowPos.y}px, ${accent}10, transparent 65%)`
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col justify-between h-full min-h-[190px]">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300"
              style={{
                background: `${accent}10`,
                borderColor: `${accent}20`,
                color: accent,
                boxShadow: hovered ? `0 0 12px ${accent}30` : 'none'
              }}
            >
              {icon}
            </div>
            <h4 className="font-clash text-base font-semibold text-white leading-tight">{name}</h4>
          </div>

          {/* SVG Progress Ring */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-12 h-12 transform -rotate-90">
              <circle cx="24" cy="24" r={radius} className="stroke-white/[0.04]" strokeWidth="3" fill="transparent" />
              <circle
                cx="24"
                cy="24"
                r={radius}
                className="transition-all duration-100 ease-out"
                stroke={accent}
                strokeWidth="3"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[10px] font-mono font-semibold" style={{ color: accent }}>
              {progress}%
            </span>
          </div>
        </div>

        {/* Capabilities List */}
        <div className="mt-2 space-y-1.5">
          <p className="text-[9px] font-mono uppercase tracking-wider text-text-secondary/50">Capabilities</p>
          <div className="flex flex-wrap gap-1.5">
            {capabilities.map((cap, i) => (
              <span
                key={i}
                className="text-[10px] font-manrope font-light px-2.5 py-0.5 rounded bg-white/[0.02] border border-white/5 text-text-secondary transition-colors duration-300 group-hover:text-white"
                style={{
                  borderColor: hovered ? `${accent}15` : 'rgba(255,255,255,0.05)'
                }}
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function EducationCard({ year, degree, institution, location, points, accentColor, featured, icon, index }) {
  const cardRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowPos({ x, y });
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      x: ((y - cy) / cy) * -6,
      y: ((x - cx) / cx) * 6
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: index === 1 ? -60 : 0,
      y: index === 1 ? 0 : (index === 2 ? 45 : 50),
      scale: index === 2 ? 0.92 : 1
    },
    visible: { 
      opacity: 1, 
      x: 0,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.85, 
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.15 
      }
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className={`relative rounded-3xl overflow-hidden cursor-default transition-all duration-300 ${
        featured 
          ? 'p-[1.5px] bg-gradient-to-br from-brand-purple/40 via-brand-pink/30 to-brand-purple/10' 
          : 'border border-white/5 bg-white/[0.02]'
      }`}
      style={{
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        boxShadow: hovered
          ? `0 0 35px ${accentColor}15, 0 15px 45px rgba(0,0,0,0.5)`
          : `0 4px 24px rgba(0,0,0,0.3)`
      }}
    >
      {/* Featured border shimmer/glow */}
      {featured && (
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none opacity-[0.35] blur-[1px]"
          style={{
            background: `linear-gradient(135deg, ${accentColor}, #38BDF8, #EC4899, ${accentColor})`,
            backgroundSize: '300% 300%',
            animation: 'border-glow-flow 8s ease infinite'
          }}
        />
      )}

      {/* Mouse spotlight */}
      <div
        className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(350px circle at ${glowPos.x}px ${glowPos.y}px, ${accentColor}1c, transparent 65%)`
        }}
      />

      {/* Featured glass reflection background overlay */}
      {featured && (
        <div className="absolute inset-0 bg-[#0B0B0F]/95 rounded-3xl -z-10" />
      )}

      {/* Card Content Wrapper */}
      <div className={`relative z-10 p-7 sm:p-8 rounded-3xl h-full flex flex-col justify-between ${
        featured ? 'bg-white/[0.01]' : 'bg-transparent'
      }`}>
        
        {/* Floating Icons around featured card */}
        {featured && hovered && (
          <>
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-brand-purple/10 border border-brand-purple/20 rounded-full flex items-center justify-center text-brand-purple animate-float-icon pointer-events-none">
              <Code2 size={16} />
            </div>
            <div className="absolute top-1/2 -left-8 w-10 h-10 bg-brand-pink/10 border border-brand-pink/20 rounded-full flex items-center justify-center text-brand-pink animate-float-icon-reverse pointer-events-none">
              <Terminal size={14} />
            </div>
            <div className="absolute -bottom-4 right-1/4 w-11 h-11 bg-brand-lavender/10 border border-brand-lavender/20 rounded-full flex items-center justify-center text-brand-lavender animate-float-icon pointer-events-none">
              <Brain size={15} />
            </div>
          </>
        )}

        <div>
          {/* Header row: Year & Location */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span
              className="text-xs font-mono font-bold tracking-widest px-3.5 py-1 rounded-full uppercase"
              style={{
                background: `linear-gradient(135deg, ${accentColor}25, ${accentColor}0a)`,
                border: `1px solid ${accentColor}35`,
                color: accentColor,
                textShadow: `0 0 8px ${accentColor}30`
              }}
            >
              {year}
            </span>
            <span className="text-[11px] font-mono text-text-secondary/60 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              {location}
            </span>
          </div>

          {/* Degree & School info */}
          <div className="flex items-start gap-4 mb-6">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 border transition-all duration-300"
              style={{
                background: `${accentColor}12`,
                borderColor: `${accentColor}25`,
                color: accentColor,
                boxShadow: hovered ? `0 0 15px ${accentColor}35` : 'none'
              }}
            >
              {icon}
            </div>
            <div>
              <h4 className="font-clash text-lg sm:text-xl font-semibold text-white leading-tight mb-1 group-hover:text-brand-lavender transition-colors">
                {degree}
              </h4>
              <p className="text-sm font-manrope font-medium text-text-secondary/80 flex items-center gap-1">
                {institution}
              </p>
            </div>
          </div>

          {/* Academic Highlights */}
          <ul className="space-y-3 pt-4 border-t border-white/5">
            {points.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-manrope font-light text-text-secondary leading-relaxed">
                <span
                  className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Decorative large year watermark in background */}
      <div
        className="absolute bottom-2 right-4 text-7xl font-bold font-clash pointer-events-none select-none transition-opacity duration-500"
        style={{ color: accentColor, opacity: hovered ? 0.08 : 0.02 }}
      >
        {year.split(' ')[0]}
      </div>
    </motion.div>
  );
}

function CertificationCard({ title, issuer, date, credentialId, icon, accent, delay }) {
  const cardRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setGlowPos({ x, y });
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      x: ((y - cy) / cy) * -6,
      y: ((x - cx) / cx) * 6
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay }}
      className="relative p-6 sm:p-7 bg-bg-surface/40 backdrop-blur-md border border-white/5 rounded-3xl flex flex-col justify-between hover:border-brand-purple/20 transition-all duration-300 overflow-hidden cursor-pointer group hover:shadow-2xl"
      style={{
        transform: `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      {/* Ambient hover glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(280px circle at ${glowPos.x}px ${glowPos.y}px, ${accent}12, transparent 75%)`
        }}
      />

      <div>
        <div className="flex items-center justify-between mb-6">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300"
            style={{
              background: `${accent}12`,
              borderColor: `${accent}25`,
              color: accent,
              boxShadow: hovered ? `0 0 12px ${accent}40` : 'none'
            }}
          >
            {icon}
          </div>
          <span className="text-[10px] font-mono text-text-secondary/50 font-medium tracking-wide">
            {date}
          </span>
        </div>

        <h4 className="font-clash text-lg font-semibold text-white mb-1 group-hover:text-brand-purple transition-colors">
          {title}
        </h4>
        <p className="text-text-secondary font-manrope font-light text-xs sm:text-sm">
          {issuer}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-text-secondary/60">
        <span>ID: {credentialId}</span>
        <span className="text-brand-lavender flex items-center gap-1 group-hover:text-white transition-colors">
          Verify Cert
          <ArrowUpRight size={12} />
        </span>
      </div>
    </motion.div>
  );
}

// Live Preview Simulator Modal component
function LiveSimulatorModal({ project, onClose }) {
  const [viewportMode, setViewportMode] = useState('desktop'); // desktop, tablet, mobile
  const [iframeLoading, setIframeLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  // Force loading spinner on reload
  const handleReload = () => {
    setIframeLoading(true);
    setReloadKey(prev => prev + 1);
  };

  // Synchronously reset loading state when project, viewport, or reload key changes
  const currentKey = `${project.title}-${viewportMode}-${reloadKey}`;
  const [prevKey, setPrevKey] = useState(currentKey);

  if (currentKey !== prevKey) {
    setPrevKey(currentKey);
    setIframeLoading(true);
  }

  // Map viewport modes to sizing styles
  const getViewportStyles = () => {
    switch (viewportMode) {
      case 'mobile':
        return {
          width: '375px',
          height: '667px',
          maxWidth: '100%',
          borderWidth: '12px',
          borderColor: '#1e1e24',
          borderRadius: '36px',
        };
      case 'tablet':
        return {
          width: '768px',
          height: '1024px',
          maxWidth: '100%',
          borderWidth: '16px',
          borderColor: '#1e1e24',
          borderRadius: '24px',
        };
      case 'desktop':
      default:
        return {
          width: '100%',
          height: '100%',
          borderWidth: '0px',
          borderColor: 'transparent',
          borderRadius: '0px',
        };
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Simulator Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-5xl h-[85vh] sm:h-[80vh] bg-[#0c0c12] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col z-10"
      >
        {/* Header HUD Panel */}
        <div className="bg-[#12121a] border-b border-white/5 px-4 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-4">
          {/* Windows / Mac OS Dots */}
          <div className="flex items-center gap-2">
            <button 
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-[#ef4444] hover:bg-[#dc2626] transition-colors border border-black/10 flex items-center justify-center group cursor-pointer"
              title="Close Preview"
            >
              <X size={8} className="text-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <div className="w-3 h-3 rounded-full bg-[#f59e0b] border border-black/10" />
            <div className="w-3 h-3 rounded-full bg-[#10b981] border border-black/10" />
          </div>

          {/* Browser Address Pill */}
          <div className="flex-1 max-w-lg mx-auto">
            <div className="bg-black/40 border border-white/5 rounded-full px-4 py-1.5 text-xs text-text-secondary font-mono flex items-center gap-2 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="truncate select-all text-left block w-full">{project.live}</span>
            </div>
          </div>

          {/* Control Actions & Resizers */}
          <div className="flex items-center gap-3">
            {/* Viewport resizing toggles (desktop-only / hidden on tiny screens) */}
            <div className="hidden md:flex items-center bg-black/30 border border-white/5 rounded-xl p-0.5 gap-1">
              {[
                { mode: 'desktop', icon: <Monitor size={14} />, label: 'Desktop' },
                { mode: 'tablet', icon: <Tablet size={14} />, label: 'Tablet' },
                { mode: 'mobile', icon: <Smartphone size={14} />, label: 'Mobile' }
              ].map(item => (
                <button
                  key={item.mode}
                  onClick={() => setViewportMode(item.mode)}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-medium transition-all cursor-pointer ${
                    viewportMode === item.mode
                      ? 'bg-brand-purple/20 text-brand-lavender border border-brand-purple/35 shadow-lg shadow-brand-purple/5'
                      : 'text-text-secondary hover:text-white border border-transparent'
                  }`}
                  title={`${item.label} Viewport`}
                >
                  {item.icon}
                </button>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleReload}
                className="p-2 rounded-xl bg-white/5 border border-white/5 text-text-secondary hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                title="Reload Simulator"
              >
                <RotateCw size={14} />
              </button>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/5 border border-white/5 text-text-secondary hover:text-white hover:bg-white/10 transition-all flex items-center justify-center"
                title="Open in New Tab"
              >
                <ExternalLink size={14} />
              </a>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 border border-white/5 text-text-secondary hover:text-white hover:bg-[#ef4444]/20 hover:border-[#ef4444]/30 hover:text-[#ef4444] transition-all cursor-pointer"
                title="Close"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Project Context Summary Bar */}
        <div className="bg-[#0f0f16] border-b border-white/5 px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
          <div className="space-y-0.5">
            <span className="text-white font-semibold font-clash tracking-wide">{project.title}</span>
            <p className="text-text-secondary font-manrope font-light leading-relaxed max-w-xl truncate sm:max-w-none">
              {project.description}
            </p>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0">
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-mono text-brand-lavender hover:text-white transition-colors flex items-center gap-1"
            >
              <Github size={12} />
              Repository
            </a>
          </div>
        </div>

        {/* Iframe Viewport Container */}
        <div className="flex-1 bg-[#06060a] relative overflow-auto flex items-center justify-center p-4 md:p-6 scrollbar-thin">
          {/* Simulated Mobile Notch / Home Indicator decorator */}
          {viewportMode !== 'desktop' && (
            <div className="absolute top-8 pointer-events-none z-20 flex justify-center w-full">
              <div className="w-24 h-4 bg-[#1e1e24] rounded-b-xl border-x border-b border-white/5 shadow-md" />
            </div>
          )}

          {/* Iframe Frame Box */}
          <motion.div
            layout
            style={getViewportStyles()}
            className="bg-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden transition-all duration-300 ease-out flex flex-col relative max-h-full"
          >
            {/* Real Webpage Iframe */}
            <iframe
              key={currentKey}
              src={project.live}
              onLoad={() => setIframeLoading(false)}
              className="w-full h-full border-none bg-white"
              title={`Previewing ${project.title}`}
            />

            {/* Spinner Overlay */}
            <AnimatePresence>
              {iframeLoading && (
                <motion.div
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-[#0c0c12] flex flex-col items-center justify-center gap-4 text-xs font-mono text-text-secondary"
                >
                  {/* Glowing loading spinner */}
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-2 border-brand-purple/10" />
                    <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-purple animate-spin" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-purple animate-ping" />
                    <span>Resolving live preview frame...</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
