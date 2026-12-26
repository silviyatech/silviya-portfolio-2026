
import { useState } from 'react'
import MediCoreShowcase from './components/MediCoreShowcase'
import CollabXShowcase from './components/CollabXShowcase'
import StockWiseShowcase from './components/StockWiseShowcase'
import ProfessionalJourney from './components/ProfessionalJourney'
import InteractiveExperience from './components/InteractiveExperience'
import CredentialsShowcase from './components/CredentialsShowcase'
import {
  ArrowDown,
  ArrowRight,
  Mail,
  Code2,
  Database,
  Menu,
  X,
  GraduationCap,
  BriefcaseBusiness,
  Server,
  Monitor,
  GitBranch,
  BrainCircuit,
  Sparkles,
} from 'lucide-react'

const skills = [
  {
    title: 'Programming Languages',
    description: 'Writing logic and building application functionality.',
    icon: Code2,
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Frontend Development',
    description: 'Creating responsive and interactive user interfaces.',
    icon: Monitor,
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    description: 'Building server-side applications and APIs.',
    icon: Server,
    items: ['Django', 'Django REST Framework', 'REST APIs', 'JWT Authentication'],
  },
  {
    title: 'Databases',
    description: 'Working with relational databases and data management.',
    icon: Database,
    items: ['MySQL', 'PostgreSQL', 'Database Design', 'SQL Queries'],
  },
  {
    title: 'Tools & Platforms',
    description: 'Tools used for development and collaboration.',
    icon: GitBranch,
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
  {
    title: 'Core Engineering',
    description: 'Fundamental concepts used to build reliable software.',
    icon: BrainCircuit,
    items: ['OOP', 'Data Structures', 'API Integration', 'Problem Solving'],
  },
]

const floatingTech = [
  { name: 'Python', className: 'float-one', position: 'top-8 -left-7' },
  { name: 'React', className: 'float-two', position: 'top-28 -right-9' },
  { name: 'Django', className: 'float-three', position: 'bottom-32 -left-10' },
  { name: 'SQL', className: 'float-four', position: 'bottom-12 -right-6' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Education', '#education'],
  ['Skills', '#skills'],
  ['Journey', '#journey'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Credentials', '#credentials'],
  ['Terminal', '#terminal'],
  ['Skills Network', '#constellation'],
  ['Contact', '#contact'],
]

  return (
    <div className="min-h-screen bg-[#fff8f2] text-[#35251f]">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#eadbd0] bg-[#fff8f2]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
          <a href="#home" className="text-2xl font-black tracking-tight text-[#713e30]">
            SV<span className="text-[#c66b4e]">.</span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                className="text-sm font-medium text-[#715b50] transition hover:text-[#c66b4e]"
              >
                {name}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-[#713e30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c66b4e] md:block"
          >
            Let's Talk <ArrowRight size={15} className="ml-2 inline" />
          </a>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-[#eadbd0] px-6 py-6 md:hidden">
            {navLinks.map(([name, link]) => (
              <a
                key={name}
                href={link}
                onClick={() => setMenuOpen(false)}
                className="font-medium"
              >
                {name}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative scroll-mt-24 overflow-hidden px-6 py-24 md:py-32 lg:px-12"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#f5e5d9] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#de9b7f]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-[1.3fr_0.7fr]">
            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#e8c9b8] bg-[#f5e5d9] px-4 py-2 text-sm font-medium text-[#713e30]">
                <span className="h-2 w-2 rounded-full bg-[#c66b4e]" />
                Aspiring Software Engineer
              </div>

              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#c66b4e]">
                Hello, I'm Silviya Vellappan
              </p>

              <h1 className="max-w-3xl text-5xl font-black leading-[1.12] tracking-tight text-[#713e30] md:text-7xl">
                Building ideas into
                <span className="text-[#c66b4e]"> real-world </span>
                software.
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-[#78645a]">
                I build practical applications through full-stack development,
                backend engineering and database design. Passionate about
                turning complex problems into meaningful digital solutions.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-[#713e30] px-7 py-4 font-semibold text-white shadow-lg shadow-[#713e30]/15 transition hover:-translate-y-1 hover:bg-[#c66b4e]"
                >
                  Explore My Work <ArrowRight className="ml-2 inline" size={17} />
                </a>

                <a
                  href="#contact"
                  className="rounded-full border border-[#c9a99a] px-7 py-4 font-semibold text-[#713e30] transition hover:bg-[#f5e5d9]"
                >
                  Get In Touch
                </a>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-5">
                <a
                  href="https://github.com/silviyatech"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="font-bold text-[#713e30] hover:text-[#c66b4e]"
                >
                  GH
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="font-bold text-[#713e30] hover:text-[#c66b4e]"
                >
                  in
                </a>

                <a href="#contact" aria-label="Email" className="text-[#713e30] hover:text-[#c66b4e]">
                  <Mail size={23} />
                </a>

                <span className="h-6 w-px bg-[#ddc8bb]" />

                <span className="text-sm text-[#92796c]">
                  Open to internship opportunities
                </span>
              </div>
            </div>

            
{/* FLOATING HERO PROFILE WITH PERSONAL PHOTO */}
<div className="relative mx-auto w-full max-w-sm px-3 py-8 sm:px-5">
  <div className="absolute inset-8 rounded-full bg-[#de9b7f]/30 blur-3xl" />
  <div className="absolute -inset-2 rotate-6 rounded-[2.5rem] bg-[#de9b7f]/40" />
  <div className="absolute -inset-2 -rotate-3 rounded-[2.5rem] border border-[#c66b4e]/20" />

  <div className="profile-card relative z-10 overflow-hidden rounded-[2rem] border border-[#eadbd0] bg-white p-3 shadow-2xl shadow-[#713e30]/15">
    <div className="relative overflow-hidden rounded-[1.5rem] bg-[#f5e5d9]">
      <img
        src="/profile.webp"
        alt="Silviya Vellappan"
        className="h-[420px] w-full object-cover object-center"
        onError={() => {
          console.error("Unable to load /profile.webp. Check the public folder and filename.")
        }}
      />

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#35251f]/80 to-transparent p-6 pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5c2a8]">
          Aspiring Software Engineer
        </p>
        <h3 className="mt-2 text-2xl font-bold text-white">
          Silviya Vellappan
        </h3>
        <p className="mt-1 text-sm text-white/80">
          Full-Stack Developer · Backend Engineer
        </p>
      </div>
    </div>

    <div className="flex items-center justify-between px-3 py-4">
      <span className="text-sm font-bold text-[#713e30]">
        Building. Learning. Growing.
      </span>
      <Sparkles className="text-[#c66b4e]" size={20} />
    </div>
  </div>

  {/* FLOATING TECHNOLOGY BADGES */}
  {floatingTech.map((tech) => (
    <div
      key={tech.name}
      className={`tech-float ${tech.className} absolute ${tech.position} z-20`}
    >
      <div className="rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-xl shadow-[#713e30]/10 backdrop-blur">
        <span className="text-sm font-bold tracking-wide text-[#713e30]">
          {tech.name}
        </span>
      </div>
    </div>
  ))}
</div>


              <div className="sparkle-float absolute -right-1 top-2 z-20 rounded-full bg-[#713e30] p-3 text-white shadow-lg">
                <Sparkles size={19} />
              </div>

                            <div className="sparkle-float absolute -right-1 top-2 z-20 rounded-full bg-[#713e30] p-3 text-white shadow-lg">
                <Sparkles size={19} />
              </div>

                            <div className="sparkle-float absolute -right-1 top-2 z-20 rounded-full bg-[#713e30] p-3 text-white shadow-lg">
                <Sparkles size={19} />
              

                            <div className="sparkle-float-delay absolute -bottom-1 left-5 z-20 rounded-full border border-[#eadbd0] bg-white p-3 text-[#c66b4e] shadow-lg">
                <Code2 size={19} />
              </div>
            </div>
          </div>

          <div className="mx-auto mt-20 flex max-w-7xl items-center gap-3 text-sm text-[#92796c]">
            <ArrowDown size={17} />
            Scroll to discover
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="scroll-mt-24 bg-white px-6 py-24 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
                About Me
              </p>
              <h2 className="mt-5 text-4xl font-black leading-tight text-[#713e30] md:text-5xl">
                Curious mind.
                <br />
                <span className="text-[#c66b4e]">Creative engineer.</span>
              </h2>

              <p className="mt-7 text-lg leading-8 text-[#78645a]">
                I'm a Computer Engineering student passionate about building
                useful and meaningful software applications.
              </p>

              <p className="mt-5 text-base leading-8 text-[#92796c]">
                My interests span full-stack development, backend engineering
                and relational database management. I enjoy transforming
                ideas into working applications, exploring new technologies
                and solving practical engineering problems through code.
              </p>

              <p className="mt-5 text-base leading-8 text-[#92796c]">
                Through hands-on projects, I've gained experience developing
                applications with Python, Django, React, TypeScript, MySQL
                and PostgreSQL. I continuously work on strengthening my
                technical knowledge and software development skills.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-[#f5e5d9] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <Code2 size={30} className="text-[#c66b4e]" />
                <h3 className="mt-6 text-xl font-bold text-[#713e30]">Build</h3>
                <p className="mt-2 text-sm leading-6 text-[#78645a]">Creating practical software applications.</p>
              </div>

              <div className="mt-10 rounded-3xl bg-[#713e30] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <Database size={30} className="text-[#f5c2a8]" />
                <h3 className="mt-6 text-xl font-bold text-white">Design</h3>
                <p className="mt-2 text-sm leading-6 text-[#eadbd0]">Structuring databases and backend systems.</p>
              </div>

              <div className="-mt-10 rounded-3xl bg-[#fff1e7] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <BrainCircuit size={30} className="text-[#c66b4e]" />
                <h3 className="mt-6 text-xl font-bold text-[#713e30]">Explore</h3>
                <p className="mt-2 text-sm leading-6 text-[#78645a]">Learning technologies and engineering concepts.</p>
              </div>

              <div className="rounded-3xl border border-[#eadbd0] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                <BriefcaseBusiness size={30} className="text-[#c66b4e]" />
                <h3 className="mt-6 text-xl font-bold text-[#713e30]">Grow</h3>
                <p className="mt-2 text-sm leading-6 text-[#78645a]">Developing professional engineering skills.</p>
              </div>
            </div>
          </div>
        </section>

       
{/* EDUCATION SECTION */}
<section
  id="education"
  className="scroll-mt-24 bg-[#fff8f2] px-6 py-24 lg:px-12"
>
  <div className="mx-auto max-w-7xl">
    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
      My Education
    </p>

    <h2 className="mt-4 text-4xl font-black text-[#713e30] md:text-5xl">
      Learning to engineer the future.
    </h2>

    <p className="mt-5 max-w-2xl leading-8 text-[#92796c]">
      My academic journey reflects a strong foundation in science,
      engineering and emerging technologies.
    </p>

    <div className="mt-12 grid gap-6 lg:grid-cols-3">

      {/* SSC */}
      <article className="rounded-3xl border border-[#eadbd0] bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5e5d9] text-[#713e30]">
          <GraduationCap size={28} />
        </div>

        <p className="mt-6 text-sm font-bold uppercase tracking-wider text-[#c66b4e]">
          Secondary Education
        </p>

        <h3 className="mt-3 text-2xl font-bold text-[#713e30]">
          SSC – 10th Standard
        </h3>

        <p className="mt-2 text-sm text-[#92796c]">
          Secondary School Certificate
        </p>

        <div className="mt-7 rounded-2xl bg-[#fff8f2] p-5">
          <p className="text-sm text-[#92796c]">Academic Score</p>
          <p className="mt-1 text-4xl font-black text-[#c66b4e]">
            88.20%
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#eadbd0] pt-5">
          <span className="text-sm text-[#92796c]">Passing Year</span>
          <span className="font-bold text-[#713e30]">2022</span>
        </div>
      </article>

      {/* HSC */}
      <article className="rounded-3xl border border-[#eadbd0] bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5e5d9] text-[#713e30]">
          <GraduationCap size={28} />
        </div>

        <p className="mt-6 text-sm font-bold uppercase tracking-wider text-[#c66b4e]">
          Higher Secondary Education
        </p>

        <h3 className="mt-3 text-2xl font-bold text-[#713e30]">
          HSC – 12th Standard
        </h3>

        <p className="mt-2 text-sm text-[#92796c]">
          Science Stream · Physics, Chemistry & Mathematics
        </p>

        <div className="mt-7 rounded-2xl bg-[#fff8f2] p-5">
          <p className="text-sm text-[#92796c]">Academic Score</p>
          <p className="mt-1 text-4xl font-black text-[#c66b4e]">
            81.50%
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#eadbd0] pt-5">
          <span className="text-sm text-[#92796c]">Passing Year</span>
          <span className="font-bold text-[#713e30]">2024</span>
        </div>
      </article>

      {/* BACHELOR'S DEGREE */}
      <article className="rounded-3xl border border-[#eadbd0] bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5e5d9] text-[#713e30]">
          <GraduationCap size={28} />
        </div>

        <p className="mt-6 text-sm font-bold uppercase tracking-wider text-[#c66b4e]">
          Undergraduate Degree
        </p>

        <h3 className="mt-3 text-2xl font-bold text-[#713e30]">
          Bachelor of Engineering
        </h3>

        <p className="mt-2 font-medium text-[#78645a]">
          Computer Engineering
        </p>

        <p className="mt-3 text-sm leading-6 text-[#92796c]">
          Pillai HOC College of Engineering & Technology
        </p>

        <div className="mt-6 rounded-2xl bg-[#fff8f2] p-5">
          <p className="text-sm text-[#92796c]">Academic Period</p>
          <p className="mt-1 text-2xl font-black text-[#c66b4e]">
            2024–2028
          </p>
          <p className="mt-1 text-xs font-semibold text-[#92796c]">
            Currently Pursuing
          </p>
        </div>

        <div className="mt-6 border-t border-[#eadbd0] pt-5">
          <p className="text-sm font-bold uppercase tracking-wider text-[#c66b4e]">
            Honors Specialization
          </p>

          <h4 className="mt-2 text-lg font-bold text-[#713e30]">
            Artificial Intelligence & Machine Learning
          </h4>

          <p className="mt-2 text-sm leading-7 text-[#92796c]">
            Exploring intelligent systems, machine learning concepts
            and emerging AI technologies alongside my core engineering
            education.
          </p>
        </div>
      </article>

    </div>
  </div>
</section>


        {/* TECHNICAL SKILLS SECTION */}
        <section id="skills" className="scroll-mt-24 bg-[#f5e5d9]/50 px-6 py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
              Technical Expertise
            </p>
            <h2 className="mt-4 text-4xl font-black text-[#713e30] md:text-5xl">
              My technical toolkit.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#78645a]">
              Technologies and engineering concepts I use to develop
              applications, build backend systems and manage data.
            </p>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => {
                const Icon = skill.icon

                return (
                  <div
                    key={skill.title}
                    className="group rounded-3xl border border-[#eadbd0] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#c66b4e] hover:shadow-xl hover:shadow-[#713e30]/10"
                  >
                    <div className="inline-flex rounded-2xl bg-[#f5e5d9] p-4 text-[#713e30] transition group-hover:bg-[#713e30] group-hover:text-white">
                      <Icon size={27} />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-[#713e30]">{skill.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#92796c]">{skill.description}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#fff8f2] px-3 py-2 text-xs font-semibold text-[#713e30]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <MediCoreShowcase />
        <CollabXShowcase />
        <StockWiseShowcase />

        <ProfessionalJourney />
        <InteractiveExperience />
        <CredentialsShowcase />
      </main>

      {/* CONTACT FOOTER */}
      <footer id="contact" className="scroll-mt-24 bg-[#713e30] px-6 py-14 text-center text-white lg:px-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f5c2a8]">
          Get In Touch
        </p>
        <h2 className="mt-4 text-3xl font-bold md:text-4xl">
          Let's build something meaningful.
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-[#eadbd0]">
          Have an opportunity or project in mind? I'd love to connect
          and explore new possibilities.
        </p>

        
        <a
          href="mailto:silviya16tech@gmail.com"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#fff8f2] px-7 py-4 font-semibold text-[#713e30] transition hover:bg-[#f5e5d9]"
        >
          <Mail size={18} />
          Email Me
        </a>

        <div className="mt-10 flex justify-center gap-6">
          <a
            href="https://github.com/silviyatech"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#f5c2a8] hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/silviya2006/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#f5c2a8] hover:text-white"
          >
            LinkedIn
          </a>
        </div>

        <p className="mt-12 border-t border-white/20 pt-7 text-sm text-[#ddc8bb]">
          © 2026 Silviya Vellappan. Built with React & TypeScript.
        </p>

      </footer>
    </div>
  )
}

export default App
