
import { useState, type FormEvent } from 'react'
import {
  Terminal,
  Code2,
  Database,
  Server,
  Globe,
  Mail,
  Sparkles,
  X,
  Download,
} from 'lucide-react'

type SkillNode = {
  name: string
  category: string
  description: string
  x: number
  y: number
}

const skillNodes: SkillNode[] = [
  {
    name: 'Python',
    category: 'Programming',
    description: 'Used for backend development, application logic and automation.',
    x: 17,
    y: 24,
  },
  {
    name: 'React',
    category: 'Frontend',
    description: 'Building interactive, reusable and responsive user interfaces.',
    x: 50,
    y: 13,
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    description: 'Adding type safety and maintainability to React applications.',
    x: 82,
    y: 24,
  },
  {
    name: 'Django',
    category: 'Backend',
    description: 'Developing structured server-side applications using Python.',
    x: 17,
    y: 75,
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    description: 'Designing API endpoints and connecting frontend applications to backend services.',
    x: 50,
    y: 87,
  },
  {
    name: 'MySQL',
    category: 'Database',
    description: 'Working with relational databases, SQL queries and data management.',
    x: 82,
    y: 75,
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    description: 'Using PostgreSQL as the relational database for CollabX.',
    x: 17,
    y: 48,
  },
  {
    name: 'Django REST',
    category: 'Backend',
    description: 'Building RESTful backend services with Django REST Framework.',
    x: 82,
    y: 48,
  },
]

const terminalCommands: Record<string, string> = {
  help: 'Available commands: about, skills, projects, experience, github, linkedin, contact, clear',
  about:
    'I am a Computer Engineering student focused on full-stack development, backend engineering and database systems.',
  skills:
    'Python | JavaScript | TypeScript | React | Django | Django REST Framework | MySQL | PostgreSQL | SQL',
  projects:
    'MediCore - Hospital Management System | CollabX - Real-Time Team Collaboration | StockWise - Retail Inventory Management',
  experience:
    'Explore the Experience section of this portfolio for my internship information.',
  github: 'GitHub: https://github.com/silviyatech',
  linkedin: 'LinkedIn: https://www.linkedin.com/',
  contact:
    'Use the Contact section below to connect with me by email.',
}

export default function InteractiveExperience() {
  const [command, setCommand] = useState('')
  const [terminalHistory, setTerminalHistory] = useState<
    { input: string; output: string }[]
  >([
    {
      input: '',
      output: 'Welcome to SilviyaOS v1.0. Type "help" to explore available commands.',
    },
  ])

  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(skillNodes[0])

  const runCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const normalized = command.trim().toLowerCase()

    if (!normalized) return

    if (normalized === 'clear') {
      setTerminalHistory([])
      setCommand('')
      return
    }

    const output =
      terminalCommands[normalized] ??
      `Command not found: "${normalized}". Type "help" to see available commands.`

    setTerminalHistory((previous) => [
      ...previous,
      { input: normalized, output },
    ])

    setCommand('')
  }

  const connections = skillNodes.map((skill, index) => {
    const next = skillNodes[(index + 1) % skillNodes.length]

    return {
      x1: skill.x,
      y1: skill.y,
      x2: next.x,
      y2: next.y,
    }
  })

  return (
    <div className="overflow-hidden">
      {/* INTERACTIVE TERMINAL */}
      <section
        id="terminal"
        className="scroll-mt-24 bg-[#fff8f2] px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
              Developer Playground
            </p>
            <h2 className="mt-4 text-4xl font-black text-[#713e30] md:text-5xl">
              A little command-line magic.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#78645a]">
              Curious about my work? Open the terminal and try a few commands
              to explore my developer profile.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-[#4c3830] bg-[#211a18] shadow-2xl shadow-[#713e30]/20">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#302521] px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#e58c78]" />
                <span className="h-3 w-3 rounded-full bg-[#e8bd79]" />
                <span className="h-3 w-3 rounded-full bg-[#8ebc91]" />
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#d9b9a8]">
                <Terminal size={15} />
                silviya@portfolio:~
              </div>
              <button
                type="button"
                onClick={() => setTerminalHistory([])}
                aria-label="Clear terminal"
                className="text-[#d9b9a8] transition hover:text-white"
              >
                <X size={17} />
              </button>
            </div>

            <div className="min-h-[310px] max-h-[420px] space-y-4 overflow-y-auto p-5 font-mono text-sm md:p-8">
              {terminalHistory.map((entry, index) => (
                <div key={`${index}-${entry.input}`} className="space-y-2">
                  {entry.input && (
                    <p className="break-all text-[#f5c2a8]">
                      <span className="text-[#8ebc91]">visitor@silviya</span>
                      <span className="text-white">:~$ </span>
                      {entry.input}
                    </p>
                  )}
                  <p className="whitespace-pre-wrap break-words leading-7 text-[#eadbd0]">
                    {entry.output}
                  </p>
                </div>
              ))}
            </div>

            <form
              onSubmit={runCommand}
              className="flex items-center gap-3 border-t border-white/10 bg-[#302521] px-5 py-5 md:px-8"
            >
              <span className="hidden whitespace-nowrap font-mono text-sm text-[#8ebc91] sm:inline">
                visitor@silviya:~$
              </span>
              <input
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                placeholder="Type a command..."
                aria-label="Terminal command"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-[#92796c]"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#c66b4e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#de9b7f]"
              >
                Run
              </button>
            </form>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {['help', 'about', 'skills', 'projects', 'github'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  const output = terminalCommands[item]
                  setTerminalHistory((previous) => [
                    ...previous,
                    { input: item, output },
                  ])
                }}
                className="rounded-full border border-[#d9b9a8] bg-white px-4 py-2 font-mono text-xs font-semibold text-[#713e30] transition hover:border-[#c66b4e] hover:bg-[#f5e5d9]"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS CONSTELLATION */}
      <section
        id="constellation"
        className="scroll-mt-24 bg-white px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
              Skills Network
            </p>
            <h2 className="mt-4 text-4xl font-black text-[#713e30] md:text-5xl">
              Explore my technical universe.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#78645a]">
              Every technology is connected to a bigger picture. Select a
              node to explore the tools and concepts I work with.
            </p>
          </div>

          <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.5fr_0.5fr]">
            <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-[#eadbd0] bg-[#fff8f2] p-3 sm:min-h-[480px] sm:p-6">
              <div className="pointer-events-none absolute inset-0 opacity-40">
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d9b9a8]" />
                <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#d9b9a8]" />
              </div>

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {connections.map((line, index) => (
                  <line
                    key={index}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                    stroke="#d9b9a8"
                    strokeWidth="0.35"
                    strokeDasharray="1.5 1.5"
                  />
                ))}
                {skillNodes.map((skill) => (
                  <line
                    key={skill.name}
                    x1="50"
                    y1="50"
                    x2={skill.x}
                    y2={skill.y}
                    stroke="#c66b4e"
                    strokeWidth="0.3"
                    opacity="0.65"
                  />
                ))}
              </svg>

              <div className="absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white bg-[#713e30] text-white shadow-xl sm:h-24 sm:w-24">
                <Code2 size={24} />
                <span className="mt-1 text-[10px] font-bold">MY SKILLS</span>
              </div>

              {skillNodes.map((skill) => {
                const active = selectedSkill.name === skill.name

                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    aria-pressed={active}
                    style={{
                      left: `${skill.x}%`,
                      top: `${skill.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute z-20 max-w-[115px] rounded-xl border px-2 py-2 text-center text-[10px] font-bold shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:max-w-none sm:px-4 sm:py-3 sm:text-xs ${
                      active
                        ? 'border-[#713e30] bg-[#713e30] text-white ring-4 ring-[#c66b4e]/20'
                        : 'border-[#eadbd0] bg-white text-[#713e30] hover:border-[#c66b4e]'
                    }`}
                  >
                    {skill.name}
                  </button>
                )
              })}
            </div>

            <div className="rounded-3xl border border-[#eadbd0] bg-[#fff8f2] p-7 md:p-8">
              <div className="inline-flex rounded-2xl bg-[#f5e5d9] p-4 text-[#713e30]">
                {selectedSkill.category === 'Database' ? (
                  <Database size={28} />
                ) : selectedSkill.category === 'Backend' ? (
                  <Server size={28} />
                ) : selectedSkill.category === 'Frontend' ? (
                  <Globe size={28} />
                ) : (
                  <Code2 size={28} />
                )}
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
                {selectedSkill.category}
              </p>
              <h3 className="mt-3 text-3xl font-black text-[#713e30]">
                {selectedSkill.name}
              </h3>
              <p className="mt-5 leading-8 text-[#78645a]">
                {selectedSkill.description}
              </p>

              <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#c66b4e]">
                <Sparkles size={17} />
                Part of my engineering toolkit
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* QUICK PROFILE LINKS */}
      <section className="bg-[#f5e5d9]/50 px-6 py-16 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-3xl bg-[#713e30] p-8 text-white md:flex-row md:items-center md:p-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f5c2a8]">
              Let's Connect
            </p>

            <h2 className="mt-3 text-3xl font-black">
              Have an interesting opportunity?
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#eadbd0]">
              Explore my work and connect with me professionally.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {/* VIEW RESUME */}
            <a
              href="/resume/SilviyaResume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#f5c2a8] px-5 py-3 text-sm font-bold text-[#713e30] transition hover:-translate-y-1 hover:bg-white"
            >
              <Download size={17} />
              View Resume
            </a>

            {/* DOWNLOAD RESUME */}
            <a
              href="/resume/SilviyaResume.pdf"
              download="Silviya_Vellappan_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              <Download size={17} />
              Download Resume
            </a>

            {/* GITHUB */}
            <a
              href="https://github.com/silviyatech"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#fff8f2] px-5 py-3 text-sm font-bold text-[#713e30] transition hover:-translate-y-1"
            >
              <span className="font-bold text-sm">GH</span>
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/silviya2006/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              <span className="font-bold text-sm">in</span>
            </a>

            {/* EMAIL */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              <Mail size={17} />
              Email
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
