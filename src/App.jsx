import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown, ExternalLink, MapPin, Moon, Sun, Code2, Server, Cloud, Shield } from "lucide-react";

const PROFILE = {
  name: "Andrew Miller",
  title: "Full-Stack Software Engineer",
  location: "Sacramento, CA (Remote)",
  email: "andrew.nickolas.miller@gmail.com",
  phone: "(843) 864-9508",
  linkedin: "https://www.linkedin.com/in/miller-dev",
  github: "https://github.com/andrew-n-miller",
  photoUrl: "https://pub-389d99b423884e7eb35f407965fa8f32.r2.dev/My%20Portfolio%20Picture.webp",
  resumeUrl: "https://pub-389d99b423884e7eb35f407965fa8f32.r2.dev/Andrew%20Miller%20Resume%202026.pdf",
};

const SKILLS = [
  { label: "Java", icon: <Code2 className="h-5 w-5" /> },
  { label: "Python", icon: <Code2 className="h-5 w-5" /> },
  { label: "JavaScript", icon: <Code2 className="h-5 w-5" /> },
  { label: "React", icon: <Code2 className="h-5 w-5" /> },
  { label: "HTML5/CSS3", icon: <Code2 className="h-5 w-5" /> },
  { label: "Struts 2.0", icon: <Code2 className="h-5 w-5" /> },
  { label: "Apache NiFi", icon: <Server className="h-5 w-5" /> },
  { label: "PostgreSQL", icon: <Server className="h-5 w-5" /> },
  { label: "MS SQL Server", icon: <Server className="h-5 w-5" /> },
  { label: "REST APIs", icon: <Server className="h-5 w-5" /> },
  { label: "AWS", icon: <Cloud className="h-5 w-5" /> },
  { label: "Docker", icon: <Cloud className="h-5 w-5" /> },
  { label: "Kubernetes", icon: <Cloud className="h-5 w-5" /> },
  { label: "Git / SVN", icon: <Code2 className="h-5 w-5" /> },
  { label: "Jenkins", icon: <Server className="h-5 w-5" /> },
  { label: "Jira", icon: <Code2 className="h-5 w-5" /> },
  { label: "Linux / Bash", icon: <Server className="h-5 w-5" /> },
  { label: "Windows / PowerShell", icon: <Server className="h-5 w-5" /> },
  { label: "VMware", icon: <Server className="h-5 w-5" /> },
  { label: "WebLogic", icon: <Server className="h-5 w-5" /> },
  { label: "SonarQube", icon: <Shield className="h-5 w-5" /> },
  { label: "RMF / DISA STIGs", icon: <Shield className="h-5 w-5" /> },
  { label: "Tenable Security Center", icon: <Shield className="h-5 w-5" /> },
  { label: "Automated Testing", icon: <Code2 className="h-5 w-5" /> },
];

const PROJECTS = [
  {
    name: "DOEHRS Web Application Enhancements",
    desc:
      "Develop and sustain mission-critical Java web application capabilities for DHA users, improving platform stability and performance through root-cause analysis, feature development, and close collaboration with database and test engineering teams.",
    stack: ["Java", "Struts 2.0", "JavaScript", "PostgreSQL", "SVN"],
    links: [
      { href: "#", label: "Case Study" },
    ],
  },
  {
    name: "Data Integration Pipelines",
    desc:
      "Developed six data integrations to automate ingest and egress pipelines across enterprise systems using Apache NiFi, Java, Bash, and RESTful APIs.",
    stack: ["Apache NiFi", "Java", "Bash", "REST"],
    links: [
      { href: "#", label: "Architecture" },
    ],
  },
  {
    name: "Portfolio Website (This Site)",
    desc:
      "Responsive, accessible portfolio built with React + Tailwind, animated with Framer Motion, and designed for automated deployment to Cloudflare Pages.",
    stack: ["React", "TailwindCSS", "Framer Motion", "Automated Deployment"],
    links: [
      { href: "#", label: "Source" },
      { href: "#", label: "Live" },
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "Frontier Strategies LLC",
    time: "Feb 2026 – Present",
    bullets: [
      "Develop and sustain mission-critical Java capabilities for the Defense Occupational and Environmental Health Readiness System (DOEHRS) supporting DHA users.",
      "Improve platform stability and performance through root-cause analysis and complex feature development within Agile/Scrum cycles.",
      "Collaborate with stakeholders, database engineers, and test teams to integrate code into the enterprise architecture while adhering to production and release standards.",
    ],
  },
  {
    role: "Software Developer",
    company: "B.E.A.T LLC",
    time: "Oct 2023 – Aug 2025",
    bullets: [
      "Developed and sustained mission-critical Java capabilities for DOEHRS supporting DHA users.",
      "Investigated application defects and delivered production fixes, enhancements, and architectural improvements through Agile sprint cycles.",
      "Streamlined QA and release cycles with database and test engineering teams, improving deployment frequency and reliability.",
    ],
  },
  {
    role: "Software Integration Lead",
    company: "NIWC Atlantic",
    time: "Dec 2022 – Oct 2023",
    bullets: [
      "Led a three-member software integration team developing patches, coordinating builds, and supporting releases for an enterprise software-defined radio system.",
      "Supported IV&V activities with the PMO, investigating defects, providing technical support, and verifying software readiness.",
      "Maintained disaster-recovery and configuration-management documentation in CMPro to support controlled releases and operational continuity.",
      "Championed secure software decisions to mitigate vulnerabilities and increase system resilience.",
      "Coordinated developers, cybersecurity personnel, testers, and system administrators throughout the release lifecycle and reported technical status to stakeholders.",
    ],
  },
  {
    role: "Software Developer",
    company: "NIWC Atlantic",
    time: "Mar 2020 – Dec 2022",
    bullets: [
      "Developed six data integrations (Apache NiFi, Java, Bash, RESTful APIs) to automate ingest and egress pipelines.",
      "Conducted code reviews with SonarQube, identifying security risks and improving maintainability.",
      "Enhanced automated testing procedures, reducing release errors and improving CI/CD reliability.",
    ],
  },
  {
    role: "Cyber Security Analyst",
    company: "NIWC Atlantic",
    time: "Dec 2018 – Mar 2020",
    bullets: [
      "Assessed and hardened systems using Tenable Security Center and DISA STIG checklists, reducing the identified attack surface by 86%.",
      "Supported the DoD RMF lifecycle with POA&Ms, System Security Plans, security-control evidence, disaster-recovery plans, and configuration-management documentation.",
      "Monitored emerging cybersecurity threats and implemented countermeasures to protect system confidentiality, integrity, and availability.",
    ],
  },
];

const EDUCATION = [
  { label: "M.S., Computer Engineering – Clemson University (Dec 2022)" },
  { label: "B.S., Computer Science – College of Charleston (May 2018)" },
  { label: "AWS Certified Cloud Practitioner" },
  { label: "CompTIA Security+" },
];

// ---- UI helpers ----
function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-200/60 dark:bg-zinc-800/80">
      {children}
    </span>
  );
}

function useDarkMode() {
  const [dark, setDark] = useState(true);
  React.useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);
  return { dark, setDark };
}

export default function Portfolio() {
  const { dark, setDark } = useDarkMode();
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-sky-950/70 dark:supports-[backdrop-filter]:bg-zinc-950/70 border-b border-zinc-200/50 dark:border-zinc-800/60 text-zinc-100 dark:text-zinc-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-semibold">{PROFILE.name}</a>
          <nav className="hidden sm:flex gap-6 text-sm">
            <a href="#projects" className="hover:opacity-80">Projects</a>
            <a href="#experience" className="hover:opacity-80">Experience</a>
            <a href="#skills" className="hover:opacity-80">Skills</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={PROFILE.github} className="p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
            <a href={PROFILE.linkedin} className="p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
            <button
              onClick={() => setDark((d) => !d)}
              className="p-2 rounded-xl hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-20 sm:pb-28 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {PROFILE.location}
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight">
              Building secure, scalable web apps.
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              I’m a full-stack software engineer with 7+ years of experience developing, integrating, securing,
              and sustaining mission-critical DHA and DoD systems. Currently a Software Developer at Frontier
              Strategies LLC, I specialize in enterprise Java applications, Tier III troubleshooting, Agile
              delivery, and secure production releases.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium bg-sky-800 text-white dark:bg-white dark:text-zinc-900 hover:opacity-90"
              >
                View Projects <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <FileDown className="h-4 w-4" /> Download Résumé
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <Mail className="h-4 w-4" /> Contact
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="order-first md:order-last justify-self-center"
          >
            <div className="w-44 h-44 sm:w-56 sm:h-56 md:w-60 md:h-60 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white dark:border-zinc-800 shadow-lg ring-1 ring-zinc-200 dark:ring-zinc-700">
              <img
                src={PROFILE.photoUrl}
                alt={`Portrait of ${PROFILE.name}`}
                width={2048}
                height={1365}
                className="w-full h-full object-cover object-[56%_center] scale-[1.45] origin-[50%_38%]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <Section id="skills" title="Skills">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i, 11) * 0.03 }}
              className="flex items-center gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 px-3 py-2"
            >
              <span className="shrink-0">{s.icon}</span>
              <span className="min-w-0 break-words text-sm font-medium">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" title="Projects">
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p, idx) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 hover:shadow-lg/40 shadow-sm"
            >
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                  >
                    {l.label} <ExternalLink className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" title="Experience">
        <div className="space-y-6">
          {EXPERIENCE.map((e) => (
            <div key={`${e.company}-${e.role}-${e.time}`} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-lg font-semibold">{e.role} · {e.company}</h3>
                <span className="text-sm text-zinc-600 dark:text-zinc-400">{e.time}</span>
              </div>
              <ul className="mt-3 list-disc pl-5 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
                {e.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* EDUCATION & CERTIFICATIONS */}
      <Section id="education" title="Education & Certifications">
        <div className="grid sm:grid-cols-2 gap-3">
          {EDUCATION.map((e) => (
            <div key={e.label} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 px-4 py-3 text-sm font-medium">
              {e.label}
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Get in touch">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <p className="text-zinc-600 dark:text-zinc-400">
              I’m open to remote opportunities—especially roles building secure, scalable web applications.
              Reach out and let’s build something great.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium bg-sky-800 text-white dark:bg-white dark:text-zinc-900 hover:opacity-90">
                <Mail className="h-4 w-4" /> Email
              </a>
              <a href={PROFILE.linkedin} className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6 text-sm">
            <p className="font-medium">Quick facts</p>
            <ul className="mt-2 space-y-2 text-zinc-600 dark:text-zinc-400">
              <li className="flex items-center gap-2"><Code2 className="h-4 w-4" /> 7+ years of software and cybersecurity experience</li>
              <li className="flex items-center gap-2"><Server className="h-4 w-4" /> REST APIs, PostgreSQL, CI/CD</li>
              <li className="flex items-center gap-2"><Cloud className="h-4 w-4" /> AWS, Docker, Kubernetes</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4" /> CompTIA Security+ certified</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between text-sm">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href={PROFILE.github} className="inline-flex items-center gap-2 hover:underline"><Github className="h-4 w-4" /> GitHub</a>
            <a href={PROFILE.linkedin} className="inline-flex items-center gap-2 hover:underline"><Linkedin className="h-4 w-4" /> LinkedIn</a>
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 hover:underline"><Mail className="h-4 w-4" /> Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

