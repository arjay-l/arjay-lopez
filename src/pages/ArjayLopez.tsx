import Nav from "../components/layout/Nav";
import { Brush, Circle, Database, Download, FolderCheck, Heart } from "lucide-react";
import { Button } from "../components/ui/Button";
import {
  SiBootstrap,
  SiCss,
  SiFirebase,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "@icons-pack/react-simple-icons";

import Arjay from ".././assets/arjay-lopez.jpg";
import Queueease from ".././assets/queueease.png";
import PerfTracking from ".././assets/performance-tracking.png";
import Resume from ".././assets/resume.pdf";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { FaLinkedin } from "react-icons/fa";

import { motion } from "framer-motion";

export default function ArjayLopez() {
  const isMobile = window.innerWidth < 768;

  const [activeSection, setActiveSection] = useState("hero");
  const [showNav, setShowNav] = useState(true);

  useEffect(() => {
    const lenis = new Lenis();
    let lastScroll = 0;

    const updateActiveSection = () => {
      const sections = document.querySelectorAll("section");
      let current = "";

      const viewportCenter = window.innerHeight / 2;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
          current = section.id;
        }
      });

      if (current) setActiveSection(current);
    };

    lenis.on("scroll", ({ scroll }: { scroll: number }) => {
      const delta = scroll - lastScroll;

      if (Math.abs(delta) < 10) return;

      if (delta > 0 && scroll > 100) setShowNav(false);
      else setShowNav(true);

      lastScroll = scroll;

      updateActiveSection();
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const frontEnd = [
    { icon: SiHtml5, label: "HTML5", level: "advance" },
    { icon: SiCss, label: "CSS", level: "advance" },
    { icon: SiTailwindcss, label: "Tailwindcss", level: "advance" },
    { icon: SiJavascript, label: "JavaScript", level: "intermediate" },
    { icon: SiTypescript, label: "TypeScript", level: "intermediate" },
    { icon: SiReact, label: "React", level: "intermediate" },
    { icon: SiBootstrap, label: "Bootstrap", level: "intermediate" },
  ];

  const backEnd = [
    { icon: SiPhp, label: "PHP", level: "intermediate" },
    { icon: SiLaravel, label: "Laravel", level: "beginner" },
    { icon: SiFirebase, label: "Firebase", level: "intermediate" },
    { icon: SiMysql, label: "MySQL", level: "intermediate" },
    { icon: SiNodedotjs, label: "Node.js", level: "beginner" },
    { icon: SiSupabase, label: "Supabase", level: "beginner" },
  ];

  const education = [
    {
      start: "2020",
      end: "2024",
      course: "BS Information Technology",
      school: "STI College Baliuag - College",
      major: "Web & Mobile Development",
    },
    {
      start: "2018",
      end: "2020",
      course: "Information Technology",
      school: "STI College Baliuag - Senior High",
      major: "Web & Mobile Development",
    },
  ];

  const experience = [
    {
      icon: Database,
      title: "Data Annotator",
      start: "09/2024",
      end: "11/2025",
      company: "TeleworkPH",
      bullets: [
        "Accurately annotated and reviewed large volumes of data to improve AI recognition accuracy, ensuring consistency and meeting daily production targets.",
      ],
    },
    {
      icon: Brush,
      title: "Intern/OJT Graphic Designer",
      start: "03/2024",
      end: "5/2024",
      company: "Ban Kee Trading Inc.",
      bullets: [
        "Created visual assets and marketing materials such as posters, social media graphic, and banners.",
        "Collaborated with the marketing team to deliver designs on schedule.",
        "Gained hands-on experience with tool like Adobe Photoshop and SketchUp.",
      ],
    },
  ];

  const fadeLeft = {
    initial: isMobile ? { opacity: 0 } : { opacity: 0, x: -50 },
    whileInView: isMobile ? { opacity: 1 } : { opacity: 1, x: 0 },
    transition: { duration: 0.5 },
    viewport: { once: true, margin: "-150px 0px" },
  };

  const fadeRight = {
    initial: isMobile ? { opacity: 0 } : { opacity: 0, x: 50 },
    whileInView: isMobile ? { opacity: 1 } : { opacity: 1, x: 0 },
    transition: { duration: 0.5 },
    viewport: { once: true, margin: "-150px 0px" },
  };

  const fadeUp = {
    initial: isMobile ? { opacity: 0 } : { opacity: 0, y: 50 },
    whileInView: isMobile ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
    viewport: { once: true, margin: "-150px 0px" },
  };

  const fadeDown = {
    initial: isMobile ? { opacity: 0 } : { opacity: 0, y: -50 },
    whileInView: isMobile ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
    viewport: { once: true, margin: "-150px 0px" },
  };

  const fadeIn = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    transition: { duration: 0.5 },
    viewport: { once: true, margin: "-150px 0px" },
  };

  const scaleUp = {
    initial: { scale: 0 },
    whileInView: { scale: 1 },
    transition: { duration: 0.5 },
    viewport: { once: true, margin: "-150px 0px" },
  };

  const fadeInOut = {
    initial: { opacity: 0, scaleX: 0 },
    whileInView: { opacity: [1, 1, 1, 0], scaleX: [0, 1, 1, 0] },
    transition: { duration: 1, delay: 0.5 },
    viewport: { once: true, margin: "-150px 0px" },
  };

  return (
    <>
      <Nav activeSection={activeSection} showNav={showNav} />

      <section id="hero" className="relative flex items-center px-4 md:px-12 py-8 h-screen overflow-x-hidden">
        <motion.div
          {...scaleUp}
          className="top-15 -right-5 absolute bg-primary/10 blur-3xl w-3/4 max-w-150 aspect-square"
        ></motion.div>
        <motion.div
          {...scaleUp}
          className="top-80 md:top-120 right-30 md:right-80 absolute bg-tertiary/10 blur-3xl w-1/2 max-w-100 aspect-square"
        ></motion.div>

        <div className="flex flex-col gap-6 max-w-3xl">
          <p className="flex items-center gap-2 bg-dark-5 px-4 py-1 border border-outline/20 rounded-full w-fit text-xs uppercase">
            <Circle size={8} fill="var(--color-tertiary)" className="text-tertiary" />
            available for opportunities
          </p>
          <h1 className="text-label">
            Hi, I'm{" "}
            <span className="bg-primary-2 bg-clip-text bg-linear-to-r from-primary text-transparent to">
              Arjay Lopez
            </span>
            , an aspiring full-stack developer.
          </h1>

          <p className="md:text-xl">
            I build responsive websites and web applications, focusing on performance and usability. I work across both
            design and data to create practical, functional solutions.
          </p>

          <div className="flex items-center gap-4">
            <Button
              as="a"
              href="https://github.com/arjay-l"
              target="_blank"
              className="group flex justify-center p-2 hover:text-label duration-200"
            >
              <SiGithub />
            </Button>

            <Button
              as="a"
              href="https://www.linkedin.com/in/arjay-lopez-6b54643b5/"
              target="_blank"
              className="group flex justify-center p-2 hover:text-label duration-200"
            >
              <FaLinkedin size={24} />
            </Button>
          </div>

          <div className="gap-4 grid md:grid-cols-2 w-fit">
            <Button
              as="a"
              href="#project"
              size="md"
              variant="primary"
              className="flex items-center gap-2 px-8 rounded w-fit font-bold"
            >
              View Projects <FolderCheck size={16} />
            </Button>
            <Button
              as="a"
              href={Resume}
              target="_blank"
              size="md"
              variant="secondary"
              className="flex items-center gap-2 px-8 rounded w-fit font-bold"
            >
              Resume <Download size={16} strokeWidth={3} />
            </Button>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative gap-x-16 gap-y-32 md:gap-y-32 grid lg:grid-cols-2 bg-dark-3 px-4 md:px-12 py-32 duration-200"
      >
        <div className="group relative place-self-center w-full max-w-xl aspect-square">
          <motion.div {...fadeLeft} viewport={{ once: true }}>
            <img
              src={Arjay}
              className="md:grayscale group-hover:grayscale-0 rounded-2xl w-full object-cover object-top aspect-square duration-200"
            />
            <div className="hidden md:block top-0 left-0 absolute bg-linear-to-t from-dark-3 to-transparent group-hover:opacity-0 rounded-xl w-full h-full duration-200"></div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="lg:right-0 bottom-0 left-1/2 lg:left-auto absolute bg-dark-5 shadow-2xl p-6 rounded-lg -translate-x-1/2 translate-y-1/2 lg:translate-x-1/4"
          >
            <h2 className="text-tertiary">2+</h2>
            <p className="text-sm uppercase">Years of crafting</p>
          </motion.div>
        </div>
        <div className="flex flex-col justify-center gap-8 max-w-xl">
          <motion.h2 {...fadeRight} className="text-primary">
            Evolution of Craft
          </motion.h2>
          <div className="gap-6 grid">
            <motion.p {...fadeRight}>
              My journey started on the <span className="font-semibold text-label">Front-end</span>, where I built a
              strong foundation in <span className="font-semibold text-html">HTML</span>,{" "}
              <span className="font-semibold text-css">CSS</span>, and{" "}
              <span className="font-semibold text-js">JavaScript</span>. This is where I learned how to create
              interfaces that are not only functional, but intuitive and{" "}
              <span className="font-semibold text-label">User-focused</span>.
            </motion.p>

            <motion.p {...fadeRight}>
              To expand my capabilities, I moved into <span className="font-semibold text-label">Back-end</span>{" "}
              development. Working with <span className="font-semibold text-php">PHP</span> and{" "}
              <span className="font-semibold text-laravel">Laravel</span>, I gained experience in building structured
              systems, handling data, and understanding how applications work beyond the interface.
            </motion.p>

            <motion.p {...fadeRight}>
              Currently, I'm focused on refining my skills in <span className="font-semibold text-react">React</span>{" "}
              and <span className="font-semibold text-firebase">Firebase</span>, combining modern component-based
              development with real-time data handling. This allows me to build complete, responsive applications from
              front to back.
            </motion.p>

            <motion.p {...fadeRight}>
              I value learning and stay curious, taking every opportunity to expand my knowledge and improve my craft.
            </motion.p>
          </div>
        </div>

        <div className="flex lg:flex-row flex-col gap-16 lg:col-span-2">
          {/* Education */}
          <div className="gap-6 grid w-full max-w-md h-fit">
            <motion.h3 {...fadeIn} className="text-label">
              Education
            </motion.h3>
            <div className="gap-12 grid">
              {education.map((educ, index) => {
                return (
                  <motion.div
                    {...fadeLeft}
                    key={"educ" + index}
                    className="bg-dark-4 shadow-xl rounded-lg ring-outline/20 ring-2 overflow-hidden"
                  >
                    <div className="gap-2 grid p-6 border-tertiary border-l-5">
                      <p className="font-bold text-tertiary">
                        {educ.start} — {educ.end}
                      </p>
                      <p className="font-bold text-label text-xl">{educ.course}</p>
                      <p>{educ.school}</p>
                      <p className="bg-dark-5 px-4 py-1 rounded-full w-fit font-medium text-xs">{educ.major}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Professional Path */}
          <div className="gap-12 grid">
            <motion.h3 {...fadeIn} className="text-label">
              Professional Path
            </motion.h3>

            <div>
              <div className="pl-4">
                {experience.map((exp, index) => {
                  const Icon = exp.icon;
                  const py = index == 0 ? "pb-8" : index == experience.length - 1 ? "pt-8" : "py-8";

                  return (
                    <div key={"exp" + index} className={`relative pl-8 ${py} border-l-2 border-secondary`}>
                      <motion.div {...fadeUp} className="top-12 left-0 z-1 absolute -translate-x-1/2">
                        <Icon size={26} className="bg-dark-5 p-1 rounded ring-2 text-secondary" />
                      </motion.div>
                      {index == experience.length - 1 && (
                        <div className="bottom-0 left-0 absolute bg-linear-to-t from-dark-3 to-transparent w-2 h-full -translate-x-1/2"></div>
                      )}
                      <motion.div
                        {...fadeUp}
                        className="gap-4 grid bg-dark-4 shadow-xl p-4 md:p-8 rounded-lg ring-outline/20 ring-2"
                      >
                        <div className="flex md:flex-row flex-col justify-between">
                          <p className="font-bold text-label text-xl md:text-2xl">{exp.title}</p>
                          <p className="flex items-center bg-secondary/10 px-3 py-1 rounded-full w-fit text-secondary text-xs">
                            {exp.start} - {exp.end}
                          </p>
                        </div>
                        <p className="font-medium text-primary">{exp.company}</p>
                        <ul className="pl-4 list-disc">
                          {exp.bullets.map((bullet, index) => {
                            return <li key={"bullet" + index}>{bullet}</li>;
                          })}
                        </ul>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="gap-16 grid px-4 md:px-12 py-32">
        <motion.div {...fadeIn} className="gap-4 grid">
          <h3 className="text-label">The Technical Ecosystem</h3>
          <p>A curated list of tools and technologies I use to bring complex ideas to life.</p>
        </motion.div>
        <div className="gap-20 grid">
          <div className="gap-8 grid">
            <motion.p {...fadeIn} className="font-semibold text-primary text-sm uppercase tracking-wider">
              client-side mastery
            </motion.p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              {frontEnd.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    {...fadeLeft}
                    transition={{ delay: (frontEnd.length - index) / 8 }}
                    key={"frontend" + index}
                    className="gap-2 grid bg-dark-4 shadow-primary/10 hover:shadow-xl p-6 rounded-2xl ring-primary/10 hover:ring-2 w-[calc(50%-16px)] md:w-58 duration-200"
                  >
                    <Icon className="text-primary" />
                    <p className="font-semibold text-label">{item.label}</p>
                    <div className="flex items-center gap-2 text-[10px] uppercase">
                      <Circle size={6} fill="var(--color-tertiary)" className="text-tertiary" />
                      {item.level}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="gap-8 grid">
            <motion.p {...fadeIn} className="font-semibold text-secondary text-sm uppercase tracking-wider">
              server-side logic
            </motion.p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              {backEnd.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    {...fadeRight}
                    transition={{ delay: index / 8 }}
                    key={"backend" + index}
                    className="gap-2 grid bg-dark-4 shadow-secondary/10 hover:shadow-xl p-6 rounded-2xl ring-secondary/10 hover:ring-2 w-[calc(50%-16px)] md:w-58 duration-200"
                  >
                    <Icon className="text-secondary" />
                    <p className="font-semibold text-label">{item.label}</p>
                    <div className="flex items-center gap-2 text-[10px] uppercase">
                      <Circle size={6} fill="var(--color-tertiary)" className="text-tertiary" />
                      {item.level}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="project" className="gap-16 grid bg-dark-2 px-4 md:px-12 py-32 overflow-x-hidden">
        <motion.div {...fadeIn} className="flex flex-col gap-5">
          <h2 className="font-grotesk">Featured Work</h2>
          <p className="line-left self-end bg-dark-2 px-2 uppercase -translate-y-1/2">2 selected case studies</p>
        </motion.div>

        <div className="gap-12 grid md:grid-cols-2">
          <motion.div {...fadeLeft} className="gap-4 grid">
            <div
              className="before:absolute relative before:inset-0 flex items-end gap-2 before:bg-linear-to-t before:from-dark-2/90 before:to-dark-2/30 bg-no-repeat bg-center hover:before:opacity-70 p-4 before-rounded-2xl rounded-2xl bg-size-[auto_100%] hover:bg-size-[auto_110%] aspect-video text-primary text-xs before:transition-opacity duration-200 before:duration-200"
              style={{
                backgroundImage: `url(${Queueease})`,
              }}
            >
              <p className="z-1 flex items-center gap-1 bg-primary/20 px-2 py-1 rounded-full w-fit h-fit">
                <Circle size={6} fill="var(--color-tertiary)" /> React
              </p>
              <p className="z-1 flex items-center gap-1 bg-primary/20 px-2 py-1 rounded-full w-fit h-fit">
                <Circle size={6} fill="var(--color-tertiary)" /> Firebase
              </p>
            </div>

            <p className="mt-5 font-grotesk font-bold text-label text-2xl">QueueEase</p>
            <p>
              A high-efficiency system designed to streamline customer flow and reduce wait times using real-time
              queueing system.
            </p>
            <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="flex gap-4">
              <Button
                as="a"
                href="https://queue-ease-lyart.vercel.app/"
                target="_blank"
                variant="primary"
                size="sm"
                className="px-4 rounded font-bold"
              >
                Live Demo
              </Button>
              <Button
                as="a"
                href="https://github.com/arjay-l/queue-ease"
                target="_blank"
                variant="secondary"
                size="sm"
                className="px-4 rounded font-bold"
              >
                Source Code
              </Button>
            </motion.div>
          </motion.div>

          <motion.div {...fadeRight} className="gap-4 grid">
            <div
              className="before:absolute relative before:inset-0 flex items-end gap-2 before:bg-linear-to-t before:from-dark-2/90 before:to-dark-2/30 bg-no-repeat bg-center hover:before:opacity-70 p-4 before-rounded-2xl rounded-2xl bg-size-[auto_100%] hover:bg-size-[auto_110%] aspect-video text-tertiary text-xs before:transition-opacity duration-200 before:duration-200"
              style={{
                backgroundImage: `url(${PerfTracking})`,
              }}
            >
              <p className="z-1 flex items-center gap-1 bg-tertiary/20 px-2 py-1 rounded-full w-fit h-fit">
                <Circle size={6} fill="var(--color-tertiary)" /> GAS
              </p>
              <p className="z-1 flex items-center gap-1 bg-tertiary/20 px-2 py-1 rounded-full w-fit h-fit">
                <Circle size={6} fill="var(--color-tertiary)" /> Firebase
              </p>
              <p className="z-1 flex items-center gap-1 bg-tertiary/20 px-2 py-1 rounded-full w-fit h-fit">
                <Circle size={6} fill="var(--color-tertiary)" /> Google Sheet
              </p>
            </div>

            <p className="mt-5 font-grotesk font-bold text-label text-2xl">Performance Tracking</p>
            <p>
              A simple dashboard for monitoring team and individual performance metrics, with a built-in accuracy
              calculator and tally counter.
            </p>
            <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="flex gap-4">
              <Button
                as="a"
                href="https://script.google.com/macros/s/AKfycbwSymsK1w8b7292Scs-jvw-NxbHV5EH0oNhUycvJYEElnRRL5dQ2A-XZEZDHxwWKhR2/exec?page=guestTool"
                target="_blank"
                variant="primary"
                size="sm"
                className="px-4 rounded font-bold"
              >
                Live Demo
              </Button>
              <Button
                as="a"
                href="https://github.com/arjay-l/tracking-tool"
                target="_blank"
                variant="secondary"
                size="sm"
                className="px-4 rounded font-bold"
              >
                Source Code
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        id="contact"
        className="relative place-items-center gap-16 grid px-4 md:px-12 py-32 h-screen overflow-hidden"
      >
        <div className="top-1/2 left-1/2 absolute bg-tertiary/5 blur-3xl rounded-full w-3/4 max-w-150 aspect-square -translate-x-1/2 -translate-y-1/2"></div>

        <div className="z-1 flex flex-col items-center gap-8 text-center">
          <motion.h1 {...fadeDown} className="max-w-5xl text-label">
            Let's build something{" "}
            <span className="relative text-tertiary">
              remarkable
              <motion.span {...fadeInOut} className="bottom-0 left-0 absolute bg-tertiary w-full h-1"></motion.span>
            </span>{" "}
            together.
          </motion.h1>
          <motion.p {...fadeIn} className="line-right line-left relative font-light text-tertiary">
            arjay.lopez.ph@gmail.com
          </motion.p>
          <motion.div {...fadeIn} className="py-6">
            <Button
              as="a"
              href="mailto:arjay.lopez.ph@gmail.com"
              className="hover:bg-tertiary/30! px-12 py-6 rounded ring-outline ring hover:ring-tertiary font-bold text-label! duration-400!"
            >
              ESTABLISH CONNECTION
            </Button>
          </motion.div>
          <div className="flex justify-center items-center gap-4">
            <Button
              as="a"
              href="https://github.com/arjay-l"
              target="_blank"
              className="group flex justify-center px-1 py-2 w-25 duration-200"
            >
              <motion.div {...fadeLeft}>
                <span className="group-hover:text-tertiary">[</span>
                <span className="after:bottom-0 after:left-1/2 after:absolute relative after:bg-label mx-0.5 group-hover:mx-2 after:w-0 group-hover:after:w-full after:h-0.5 group-hover:text-label after:-translate-x-1/2 duration-300 after:duration-200">
                  GitHub
                </span>
                <span className="group-hover:text-tertiary">]</span>
              </motion.div>
            </Button>

            <Button
              as="a"
              href="https://www.linkedin.com/in/arjay-lopez-6b54643b5/"
              target="_blank"
              className="group flex justify-center px-1 py-2 w-25 duration-200"
            >
              <motion.div {...fadeRight}>
                <span className="group-hover:text-tertiary">[</span>
                <span className="after:bottom-0 after:left-1/2 after:absolute relative after:bg-label mx-0.5 group-hover:mx-2 after:w-0 group-hover:after:w-full after:h-0.5 group-hover:text-label after:-translate-x-1/2 duration-300 after:duration-200">
                  LinkedIn
                </span>
                <span className="group-hover:text-tertiary">]</span>
              </motion.div>
            </Button>
          </div>
          <motion.p
            {...fadeIn}
            className="flex items-center gap-2 bg-dark-2 px-4 py-1 rounded-xl font-mono text-tertiary text-xs"
          >
            <span className="relative">
              <Circle size={8} fill="var(--color-tertiary)" className="text-tertiary animate-ping" />
              <Circle size={8} fill="var(--color-tertiary)" className="top-0 left-0 absolute text-tertiary" />
            </span>
            SYSTEM_STATUS: SECURE_LINE_ESTABLISHED
          </motion.p>
          <div>
            <p className="flex justify-center items-center gap-1 text-white/10 text-xs">@ 2026 ARJAY LOPEZ</p>
            <p className="flex justify-center items-center gap-1 text-white/10 text-xs">
              Build with <Heart size={14} className="fill-current" /> using React and TailwindCss
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
