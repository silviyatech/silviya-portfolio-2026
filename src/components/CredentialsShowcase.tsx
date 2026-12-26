
import {
  Award,
  BriefcaseBusiness,
  ExternalLink,
  FileBadge,
  Star,
  MessageSquareQuote,
} from 'lucide-react'

const internships = [
  {
    company: 'SP Financial Services',
    role: 'Full Stack Developer Intern',
    duration: '6 Months',
    period: '1 March 2026 – 1 September 2026',
    description:
      'Worked across frontend and backend development, responsive web applications, API integration, databases, debugging and software testing.',
    skills: ['Frontend', 'Backend', 'API Integration', 'Databases', 'Testing'],
    certificate: '/certificates/internships/sp-financial-services.pdf',
  },
  {
    company: 'CodeAlpha',
    role: 'Python Programming Intern',
    duration: '1 Month',
    period: '1 August 2026 – 30 August 2026',
    description:
      'Completed a virtual Python Programming internship, developing programming and problem-solving skills.',
    skills: ['Python', 'Programming', 'Problem Solving'],
    certificate: '/certificates/internships/codealpha-python.pdf',
  },
  {
    company: 'Oasis Infobyte',
    role: 'Python Programming Intern',
    duration: '1 Month',
    period: '5 September 2026 – 15 October 2026',
    description:
      'Completed the AICTE OIB-SIP internship in Python Programming.',
    skills: ['Python', 'Programming', 'Analytical Skills'],
    certificate: '/certificates/internships/oasis-infobyte-python.pdf',
  },
  {
    company: 'UpStart Interns',
    role: 'Intern',
    duration: 'See certificate',
    period: 'As stated on certificate',
    description:
      'Completed an internship and gained practical exposure to assigned technical tasks and professional development.',
    skills: ['Technical Learning', 'Practical Experience'],
    certificate: '/certificates/internships/upstart-intern.pdf',
  },
  {
    company: 'YuvaIntern',
    role: 'Intern',
    duration: 'See certificate',
    period: 'As stated on certificate',
    description:
      'Completed an internship focused on practical learning and developing professional skills.',
    skills: ['Technical Learning', 'Practical Experience'],
    certificate: '/certificates/internships/yuva-intern.pdf',
  },
]

const achievements = [
  {
    title: 'Star Performer',
    organization: 'AICTE Oasis Infobyte Internship',
    date: '15 October 2026',
    description:
      'Recognized for exceptional dedication and outstanding contributions during the internship.',
    icon: Star,
    certificate: '/certificates/recognition/oasis-appreciation.pdf',
  },
]

const recommendations = [
  {
    organization: 'CodeAlpha',
    title: 'Letter of Recommendation',
    description:
      'A professional recommendation recognizing analytical skills, adaptability, productivity and collaboration during the Python Programming internship.',
    document: '/certificates/recognition/codealpha-lor.pdf',
  },
  {
    organization: 'Oasis Infobyte',
    title: 'Letter of Recommendation',
    description:
      'A professional recommendation highlighting technical proficiency, commitment, problem-solving, project contributions and teamwork.',
    document: '/certificates/recognition/oasis-infobyte-lor.pdf',
  },
]

function CertificateLink({
  href,
  label = 'View Certificate',
}: {
  href: string
  label?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-[#713e30] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#96543f]"
    >
      <FileBadge size={16} />
      {label}
      <ExternalLink size={14} />
    </a>
  )
}

export default function CredentialsShowcase() {
  return (
    <section
      id="credentials"
      className="relative overflow-hidden bg-[#fff8f2] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c66b4e]/20 bg-[#f5e5d9] px-4 py-2 text-sm font-semibold text-[#713e30]">
            <Award size={16} />
            Professional Credentials
          </span>

          <h2 className="text-4xl font-bold tracking-tight text-[#713e30] md:text-5xl">
            Experience & Recognition
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#80695e]">
            My professional journey through internships, practical
            experience and achievements.
          </p>
        </div>

        {/* INTERNSHIP CERTIFICATES */}

        <div className="mb-20">
          <div className="mb-9 flex items-center gap-3">
            <div className="rounded-2xl bg-[#f5e5d9] p-3 text-[#a6533d]">
              <BriefcaseBusiness size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#713e30]">
                Internship Certificates
              </h3>
              <p className="mt-1 text-sm text-[#927b6f]">
                Certificates from five internship organizations
              </p>
            </div>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">
            {internships.map((internship, index) => (
              <article
                key={internship.company}
                className="group rounded-3xl border border-[#ead8cc] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#c66b4e]">
                      {String(index + 1).padStart(2, '0')} / INTERNSHIP
                    </p>

                    <h4 className="mt-2 text-xl font-bold text-[#713e30]">
                      {internship.company}
                    </h4>

                    <p className="mt-1 text-sm font-medium text-[#80695e]">
                      {internship.role}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-[#f5e5d9] px-3 py-2 text-xs font-semibold text-[#713e30]">
                    {internship.duration}
                  </span>
                </div>

                <p className="mb-4 text-sm font-medium text-[#927b6f]">
                  {internship.period}
                </p>

                <p className="min-h-20 text-sm leading-7 text-[#80695e]">
                  {internship.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {internship.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#ead8cc] px-3 py-1.5 text-xs font-medium text-[#8c5947]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-7 border-t border-[#f0e4dc] pt-6">
                  <CertificateLink href={internship.certificate} />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* AWARDS AND RECOGNITION */}

        <div>
          <div className="mb-9 flex items-center gap-3">
            <div className="rounded-2xl bg-[#f5e5d9] p-3 text-[#a6533d]">
              <Award size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#713e30]">
                Awards & Recognition
              </h3>
              <p className="mt-1 text-sm text-[#927b6f]">
                Recognition for dedication and contributions
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {achievements.map((achievement) => {
              const Icon = achievement.icon

              return (
                <article
                  key={achievement.title}
                  className="rounded-3xl border border-[#ead8cc] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5e5d9] text-[#b76a42]">
                    <Icon size={24} />
                  </div>

                  <h4 className="text-xl font-bold text-[#713e30]">
                    {achievement.title}
                  </h4>

                  <p className="mt-2 text-sm font-semibold text-[#c66b4e]">
                    {achievement.organization}
                  </p>

                  <p className="mt-2 text-xs text-[#927b6f]">
                    {achievement.date}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-[#80695e]">
                    {achievement.description}
                  </p>

                  <div className="mt-7">
                    <CertificateLink href={achievement.certificate} />
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        {/* RECOMMENDATION LETTERS */}

        <div className="mt-20">
          <div className="mb-9 flex items-center gap-3">
            <div className="rounded-2xl bg-[#f5e5d9] p-3 text-[#a6533d]">
              <MessageSquareQuote size={23} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#713e30]">
                Recommendations & Letters of Appreciation
              </h3>
              <p className="mt-1 text-sm text-[#927b6f]">
                Professional recommendations received during my internships
              </p>
            </div>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {recommendations.map((recommendation) => (
              <article
                key={recommendation.organization}
                className="group rounded-3xl border border-[#ead8cc] bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5e5d9] text-[#b76a42]">
                  <FileBadge size={24} />
                </div>

                <p className="text-sm font-semibold uppercase tracking-wider text-[#c66b4e]">
                  {recommendation.organization}
                </p>

                <h4 className="mt-2 text-xl font-bold text-[#713e30]">
                  {recommendation.title}
                </h4>

                <p className="mt-4 text-sm leading-7 text-[#80695e]">
                  {recommendation.description}
                </p>

                <div className="mt-7 border-t border-[#f0e4dc] pt-6">
                  <CertificateLink
                    href={recommendation.document}
                    label="View Recommendation"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* FUTURE ACHIEVEMENTS */}

        <div className="mt-16 rounded-3xl border border-dashed border-[#c66b4e]/40 bg-[#f5e5d9]/50 p-8 text-center">
          <Award className="mx-auto mb-4 text-[#b76a42]" size={30} />

          <h3 className="text-xl font-bold text-[#713e30]">
            More Achievements Coming Soon
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#80695e]">
            Continuously learning, earning new certifications and
            expanding my technical expertise.
          </p>
        </div>
      </div>
    </section>
  )
}
