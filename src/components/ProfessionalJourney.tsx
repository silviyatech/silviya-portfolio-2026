
import { useState } from 'react'
import {
  ArrowDownToLine,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers3,
  Lightbulb,
  Rocket,
  Sparkles,
  X,
} from 'lucide-react'


const journey = [
  {
    year: '2024–2028',
    title: 'Bachelor of Engineering',
    category: 'Undergraduate Degree',
    description:
      'Pursuing a Bachelor of Engineering in Computer Engineering at Pillai HOC College of Engineering & Technology, Rasayani, with an Honors specialization in Artificial Intelligence and Machine Learning. Expected graduation: 2028.',
    skills: [
      'Computer Engineering',
      'Artificial Intelligence',
      'Machine Learning',
      'Pillai HOC College of Engineering & Technology',
      'Programming',
    ],
    icon: GraduationCap,
  },
  {
    year: 'Learning Journey',
    title: 'Full-Stack Development',
    category: 'Technical Growth',
    description:
      'Developing practical skills in Python, Django, React, TypeScript, REST APIs and modern web application development.',
    skills: ['Python', 'Django', 'React', 'TypeScript'],
    icon: Code2,
  },
  {
    year: 'Project Milestone',
    title: 'StockWise',
    category: 'Project',
    description:
      'Developed and deployed a retail sales and inventory management application using Django and MySQL, featuring inventory tracking, sales management and analytical dashboards.',
    skills: ['Django', 'MySQL', 'Chart.js'],
    icon: Database,
  },
  {
    year: 'Project Milestone',
    title: 'CollabX',
    category: 'Project',
    description:
      'Built and deployed a real-time team collaboration platform with task management, authentication and WebSocket-based communication.',
    skills: ['React', 'Django REST Framework', 'PostgreSQL', 'WebSockets'],
    icon: Layers3,
  },
  {
    year: 'Ongoing',
    title: 'MediCore',
    category: 'Major Project',
    description:
      'Developing a comprehensive Hospital Management System with modular backend architecture, role-based access control and database-driven healthcare workflows.',
    skills: ['Django REST Framework', 'MySQL', 'System Design'],
    icon: Rocket,
  },
]


const internships = [
  {
    organization: 'SP Financial Services',
    role: 'Full Stack Developer Intern',
    duration: '1 March – 1 September 2026',
    description:
      'Worked across frontend and backend development, building responsive web applications and gaining practical experience in API integration, database operations, debugging and software testing.',
    technologies: [
      'Frontend Development',
      'Backend Development',
      'API Integration',
      'Databases',
      'Software Testing',
    ],
  },
  {
    organization: 'UpStart Interns',
    role: 'Full Stack Development Intern',
    duration: '5 December 2026 – 4 January 2027',
    description:
      'Currently gaining practical full-stack development experience through assignments involving frontend development, API development, SQL Server database operations and application deployment.',
    technologies: [
      'Full-Stack Development',
      'Express.js',
      'SQL Server',
      'Frontend Development',
      'Deployment',
    ],
  },
  {
    organization: 'CodeAlpha',
    role: 'Python Programming Intern',
    duration: '1 August – 30 August 2026',
    description:
      'Completed a Python programming internship involving practical programming assignments and problem-solving tasks, strengthening Python development and analytical skills.',
    technologies: [
      'Python',
      'Programming',
      'Problem Solving',
      'Analytical Skills',
    ],
  },
  {
    organization: 'Oasis Infobyte',
    role: 'Python Programming Intern',
    duration: '5 September – 15 October 2026',
    description:
      'Completed the AICTE OIB-SIP Python Programming internship, gaining practical programming experience and developing analytical, technical and problem-solving skills.',
    technologies: [
      'Python',
      'Programming',
      'Problem Solving',
      'Analytical Skills',
    ],
  },
  {
    organization: 'YuvaIntern',
    role: 'Virtual Data Science with Python Apprentice',
    duration: 'Certificate issued 3 June 2026',
    description:
      'Completed an apprenticeship in Virtual Data Science with Python, gaining exposure to Python-based data science concepts and strengthening technical learning and analytical skills.',
    technologies: [
      'Python',
      'Data Science',
      'Analytical Skills',
    ],
  },
]

const achievements = [
  {
    number: '01',
    title: 'Full-Stack Application Development',
    description:
      'Designed, developed and deployed CollabX, a team collaboration platform using React, TypeScript, Django REST Framework and PostgreSQL.',
    icon: Code2,
  },
  {
    number: '02',
    title: 'Database-Driven Application Development',
    description:
      'Built and deployed StockWise, a retail sales and inventory management system featuring product management, sales, purchases, stock tracking and analytical dashboards using Django and MySQL.',
    icon: Database,
  },
  {
    number: '03',
    title: 'Enterprise Backend Engineering',
    description:
      'Developing MediCore, a comprehensive Hospital Management System with modular Django REST APIs, custom authentication, role-based permissions and MySQL database architecture.',
    icon: Layers3,
  },
  {
    number: '04',
    title: 'Real-Time Application Engineering',
    description:
      'Implemented real-time task collaboration and WebSocket communication using Django Channels, Redis and React in CollabX.',
    icon: Sparkles,
  },
]


const careerFocus = [
  'Full-Stack Development',
  'Software Engineering',
  'Backend Development',
  'Python Development',
  'SQL & Database Development',
  'REST API Engineering',
]

type Certificate = {
  title: string
  issuer: string
  date: string
  image: string
  credentialUrl?: string
}

const certificates: Certificate[] = [
  {
    title: 'Python Programming',
    issuer: 'Course Completion Certificate',
    date: 'Course completed',
    image: '/certificates/certifications/python-programming-certificate.jpeg',
  },
  {
    title: 'Django Development',
    issuer: 'Course Completion Certificate',
    date: 'Course completed',
    image: '/certificates/certifications/django-development-certificate.jpeg',
  },
]

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-4xl font-black leading-tight text-[#713e30] md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-lg leading-8 text-[#78645a]">
          {description}
        </p>
      )}
    </div>
  )
}

export default function ProfessionalJourney() {
  const [activeMilestone, setActiveMilestone] = useState(0)
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null)

  return (
    <div className="overflow-hidden">
      {/* ENGINEERING JOURNEY */}
      <section
        id="journey"
        className="scroll-mt-24 bg-white px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="My Journey"
            title="Every step builds the engineer I am becoming."
            description="A look at my education, technical growth and hands-on software development journey."
          />

          <div className="relative mt-16 max-w-4xl">
            <div className="absolute bottom-8 left-[21px] top-8 w-px bg-[#e8c9b8] md:left-[27px]" />

            <div className="space-y-7">
              {journey.map((item, index) => {
                const Icon = item.icon
                const isActive = activeMilestone === index

                return (
                  <div key={item.title} className="relative pl-14 md:pl-16">
                    <div
                      className={`absolute left-0 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-2xl border-4 border-white transition md:h-14 md:w-14 ${
                        isActive
                          ? 'bg-[#713e30] text-white shadow-lg'
                          : 'bg-[#f5e5d9] text-[#713e30]'
                      }`}
                    >
                      <Icon size={22} />
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveMilestone(isActive ? -1 : index)}
                      aria-expanded={isActive}
                      className="w-full rounded-3xl border border-[#eadbd0] bg-[#fff8f2] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-[#c66b4e] hover:shadow-xl md:p-8"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="rounded-full bg-[#f5e5d9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#713e30]">
                          {item.category}
                        </span>
                        <span className="text-sm font-semibold text-[#c66b4e]">
                          {item.year}
                        </span>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-4">
                        <h3 className="text-xl font-bold text-[#713e30] md:text-2xl">
                          {item.title}
                        </h3>
                        <ChevronDown
                          size={21}
                          className={`shrink-0 text-[#c66b4e] transition ${
                            isActive ? 'rotate-180' : ''
                          }`}
                        />
                      </div>

                      {isActive && (
                        <div className="mt-5 border-t border-[#eadbd0] pt-5">
                          <p className="leading-7 text-[#78645a]">
                            {item.description}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#713e30]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
          <p className="mt-8 text-sm text-[#92796c]">
            Select any milestone to explore the details.
          </p>
        </div>
      </section>

      {/* INTERNSHIP EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-24 bg-[#f5e5d9]/50 px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Experience"
            title="Learning through real-world work."
            description="Internship experiences and practical opportunities that help me strengthen my development skills."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {internships.map((internship, index) => (
              <article
                key={internship.organization}
                className="group flex flex-col rounded-3xl border border-[#eadbd0] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#c66b4e] hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-[#f5e5d9] p-4 text-[#713e30] transition group-hover:bg-[#713e30] group-hover:text-white">
                    <BriefcaseBusiness size={25} />
                  </div>
                  <span className="text-sm font-bold text-[#c66b4e]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-bold text-[#713e30]">
                  {internship.organization}
                </h3>
                <p className="mt-2 font-semibold text-[#c66b4e]">
                  {internship.role}
                </p>

                <div className="mt-4 flex items-center gap-2 text-sm text-[#92796c]">
                  <CalendarDays size={16} />
                  {internship.duration}
                </div>

                <p className="mt-5 flex-1 text-sm leading-7 text-[#78645a]">
                  {internship.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {internship.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-[#fff8f2] px-3 py-2 text-xs font-semibold text-[#713e30]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL ACHIEVEMENTS */}
      <section
        id="achievements"
        className="scroll-mt-24 bg-white px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Technical Achievements"
            title="Turning knowledge into working software."
            description="Practical engineering experience demonstrated through the applications and features I've built."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {achievements.map((achievement) => {
              const Icon = achievement.icon

              return (
                <article
                  key={achievement.number}
                  className="group rounded-3xl border border-[#eadbd0] bg-[#fff8f2] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-2xl bg-[#f5e5d9] p-4 text-[#713e30] transition group-hover:bg-[#713e30] group-hover:text-white">
                      <Icon size={26} />
                    </div>
                    <span className="text-sm font-black text-[#d6ad99]">
                      {achievement.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#713e30]">
                    {achievement.title}
                  </h3>
                  <p className="mt-3 leading-7 text-[#78645a]">
                    {achievement.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section
        id="certifications"
        className="scroll-mt-24 bg-[#fff8f2] px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Certifications"
            title="Learning never stops."
            description="Professional courses and certifications that document my continuous learning."
          />

          {certificates.length > 0 ? (
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((certificate) => (
                <article
                  key={certificate.title}
                  className="rounded-3xl border border-[#eadbd0] bg-white p-6 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5e5d9] text-[#713e30]">
                    <Award size={28} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#713e30]">
                    {certificate.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#78645a]">
                    {certificate.issuer}
                  </p>
                  <p className="mt-2 text-xs text-[#92796c]">
                    {certificate.date}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-[#c66b4e] hover:text-[#713e30]"
                  >
                    View Certificate <ExternalLink size={16} />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-3xl border border-dashed border-[#d9b9a8] bg-white p-9 text-center md:p-14">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5e5d9] text-[#713e30]">
                <Award size={30} />
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#713e30]">
                Your certifications will appear here
              </h3>
              <p className="mx-auto mt-3 max-w-lg leading-7 text-[#92796c]">
                Add your genuine certificate titles, issuing organizations,
                completion dates and certificate images to display them here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* RESUME */}
      <section
        id="resume"
        className="scroll-mt-24 bg-[#713e30] px-6 py-24 text-white lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f5c2a8]">
              My Resume
            </p>
            <h2 className="mt-5 text-4xl font-black leading-tight md:text-5xl">
              Let's take a closer look at my work.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[#eadbd0]">
              Explore my technical skills, project experience, education
              and professional journey in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
  <a
    href="/resume/SilviyaResume.pdf"
    download="Silviya-Vellappan-Resume.pdf"
    className="inline-flex items-center gap-2 rounded-full bg-[#fff8f2] px-7 py-4 font-bold text-[#713e30] transition hover:-translate-y-1 hover:bg-[#f5e5d9]"
  >
    <ArrowDownToLine size={18} />
    Download Resume
  </a>

  <a
    href="/resume/SilviyaResume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
  >
    <FileText size={18} />
    View Resume
  </a>
</div>

            <p className="mt-5 text-xs text-[#eadbd0]/75">
              Add your final PDF as public/resume.pdf to activate these links.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rotate-6 rounded-[2rem] bg-[#de9b7f]/30" />
            <div className="relative rounded-[2rem] bg-[#fff8f2] p-8 text-[#713e30] shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-[#f5e5d9] p-3">
                  <FileText size={28} />
                </div>
                <Sparkles className="text-[#c66b4e]" size={23} />
              </div>
              <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
                Professional Profile
              </p>
              <h3 className="mt-3 text-3xl font-black">
                Silviya Vellappan
              </h3>
              <p className="mt-2 text-sm text-[#78645a]">
                Full-Stack Developer · Backend Engineering · SQL
              </p>
              <div className="my-7 h-px bg-[#eadbd0]" />
              {['Education', 'Technical Skills', 'Projects', 'Experience'].map(
                (item) => (
                  <div key={item} className="mb-4 flex items-center gap-3">
                    <CheckCircle2 size={17} className="text-[#c66b4e]" />
                    <span className="text-sm font-semibold">{item}</span>
                  </div>
                ),
              )}
              <div className="mt-7 rounded-xl bg-[#f5e5d9] p-4 text-center text-xs font-bold uppercase tracking-widest">
                Resume Preview
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER FOCUS */}
      <section
        id="career-focus"
        className="scroll-mt-24 bg-white px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What's Next"
            title="Focused on building what's next."
            description="Areas of software engineering I am actively exploring and developing my skills in."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {careerFocus.map((focus) => (
              <div
                key={focus}
                className="group flex items-center gap-4 rounded-2xl border border-[#eadbd0] bg-[#fff8f2] p-5 transition hover:-translate-y-1 hover:border-[#c66b4e] hover:shadow-lg"
              >
                <div className="rounded-xl bg-[#f5e5d9] p-3 text-[#713e30] transition group-hover:bg-[#713e30] group-hover:text-white">
                  <Lightbulb size={21} />
                </div>
                <span className="font-bold text-[#713e30]">{focus}</span>
                <ArrowRight
                  size={17}
                  className="ml-auto text-[#c66b4e] transition group-hover:translate-x-1"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATE PREVIEW MODAL */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#35251f]/80 p-5 backdrop-blur-sm"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-3xl bg-white p-5 md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate preview"
              className="absolute right-5 top-5 rounded-full bg-[#f5e5d9] p-2 text-[#713e30]"
            >
              <X size={20} />
            </button>
            <h3 className="pr-12 text-2xl font-bold text-[#713e30]">
              {selectedCertificate.title}
            </h3>
            <p className="mt-2 text-sm text-[#78645a]">
              {selectedCertificate.issuer} · {selectedCertificate.date}
            </p>
            <img
              src={selectedCertificate.image}
              alt={`${selectedCertificate.title} certificate`}
              className="mt-6 max-h-[65vh] w-full rounded-xl border border-[#eadbd0] object-contain"
            />
            {selectedCertificate.credentialUrl && (
              <a
                href={selectedCertificate.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-[#c66b4e]"
              >
                Verify Credential <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
