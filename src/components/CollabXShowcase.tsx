
import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Code2,
  Database,
  Layers3,
  LayoutDashboard,
  ListTodo,
  LockKeyhole,
  Radio,
  Server,
  Zap,
} from 'lucide-react'

const features = [
  {
    id: 'boards',
    title: 'Project Boards',
    icon: LayoutDashboard,
    description:
      'Organize team projects through structured boards and task workflows.',
    details: [
      'Centralized project workspaces',
      'Task organization and tracking',
      'Status-based task management',
      'Persistent project data',
    ],
  },
  {
    id: 'realtime',
    title: 'Real-Time Collaboration',
    icon: Radio,
    description:
      'WebSocket-powered communication for collaborative team workflows.',
    details: [
      'Django Channels integration',
      'WebSocket communication',
      'Real-time task updates',
      'Collaborative workspace experience',
    ],
  },
  {
    id: 'analytics',
    title: 'Project Analytics',
    icon: Activity,
    description:
      'Track project progress through task statistics and visual insights.',
    details: [
      'Task completion statistics',
      'Pending and overdue tracking',
      'Progress percentage',
      'Project activity overview',
    ],
  },
  {
    id: 'security',
    title: 'Authentication & Security',
    icon: LockKeyhole,
    description:
      'Secure API access and authentication using JWT-based workflows.',
    details: [
      'JWT authentication',
      'Protected API endpoints',
      'User authentication workflows',
      'Backend permission controls',
    ],
  },
]

const architecture = [
  {
    name: 'Frontend',
    technology: 'React + TypeScript',
    icon: LayoutDashboard,
    description:
      'Interactive user interface built with React and TypeScript.',
  },
  {
    name: 'Backend',
    technology: 'Django + DRF',
    icon: Server,
    description:
      'REST API architecture powered by Django and Django REST Framework.',
  },
  {
    name: 'Real-Time Layer',
    technology: 'Django Channels + WebSockets',
    icon: Radio,
    description:
      'Asynchronous communication for real-time collaboration features.',
  },
  {
    name: 'Database',
    technology: 'PostgreSQL',
    icon: Database,
    description:
      'Relational database for persistent application and project data.',
  },
]

const metrics = [
  { value: '13', label: 'Total Tasks', icon: ListTodo },
  { value: '4', label: 'Completed', icon: CheckCircle2 },
  { value: '6', label: 'In Progress', icon: Clock3 },
  { value: '3', label: 'Pending', icon: Layers3 },
]

function CollabXShowcase() {
  const [activeFeature, setActiveFeature] = useState(features[0])
  const [activeLayer, setActiveLayer] = useState(0)

  const ActiveFeatureIcon = activeFeature.icon
  const ActiveLayerIcon = architecture[activeLayer].icon

  return (
    <section
      id="collabx"
      className="scroll-mt-24 overflow-hidden bg-[#fff8f2] px-6 py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">

        {/* PROJECT INTRODUCTION */}

        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#c66b4e]">
              Featured Project · 02
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#713e30] md:text-6xl">
              Collab<span className="text-[#c66b4e]">X.</span>
            </h2>

            <p className="mt-3 text-lg font-medium text-[#92796c]">
              Real-Time Team Collaboration Platform
            </p>
          </div>

          <span className="rounded-full border border-[#dfb5a1] bg-[#f5e5d9] px-5 py-3 text-sm font-semibold text-[#713e30]">
            Deployed Project
          </span>
        </div>

        {/* PROJECT OVERVIEW */}

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">

          <div>
            <h3 className="text-3xl font-bold leading-tight text-[#713e30] md:text-4xl">
              Bringing teams
              <span className="text-[#c66b4e]">
                {' '}together through technology.
              </span>
            </h3>

            <p className="mt-7 text-base leading-8 text-[#78645a]">
              CollabX is a real-time team collaboration and project
              management platform designed to help teams organize
              tasks, coordinate workflows and monitor project progress.
            </p>

            <p className="mt-5 text-base leading-8 text-[#78645a]">
              Built using Django, React, PostgreSQL and WebSocket
              technology, the application combines structured task
              management with real-time collaboration capabilities.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="https://github.com/silviyatech/collabx"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#713e30] px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#c66b4e] hover:shadow-lg"
              >
                <Code2 size={18} />
                Source Code
                <ArrowUpRight size={16} />
              </a>

              <a
                href="https://collabx-5gtb4b7hz-collab-x3.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#c66b4e] px-6 py-3 font-semibold text-[#713e30] transition duration-300 hover:-translate-y-1 hover:bg-[#f5e5d9]"
              >
                Live Demo
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* 3D PROJECT CARD */}

          <div className="group [perspective:1200px]">
            <div className="relative rounded-[2rem] border border-[#eadbd0] bg-white p-5 shadow-2xl shadow-[#713e30]/10 transition-all duration-500 group-hover:[transform:rotateY(-5deg)_rotateX(3deg)] group-hover:shadow-[#713e30]/20 md:p-7">

              <div className="absolute -right-5 -top-5 size-32 rounded-full bg-[#de9b7f]/20 blur-3xl" />

              <div className="relative">

                <div className="flex items-center justify-between border-b border-[#eadbd0] pb-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#f5e5d9] p-3 text-[#713e30]">
                      <Layers3 size={24} />
                    </div>

                    <div>
                      <p className="font-bold text-[#713e30]">CollabX</p>
                      <p className="text-xs text-[#92796c]">
                        Project workspace
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-[#e9f5e9] px-3 py-2 text-xs font-bold text-[#39734b]">
                    Live
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#92796c]">
                      Workspace overview
                    </p>
                    <p className="mt-2 text-2xl font-black text-[#713e30]">
                      Project Progress
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#f5e5d9] p-3 text-[#c66b4e]">
                    <Activity size={25} />
                  </div>
                </div>

                <div className="mt-7 rounded-2xl bg-[#fff8f2] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#713e30]">
                      Overall completion
                    </span>
                    <span className="text-lg font-black text-[#c66b4e]">
                      30.77%
                    </span>
                  </div>

                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#eadbd0]">
                    <div className="h-full w-[30.77%] rounded-full bg-[#c66b4e]" />
                  </div>

                  <div className="mt-3 flex justify-between text-xs text-[#92796c]">
                    <span>4 completed</span>
                    <span>13 total tasks</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {metrics.map((metric) => {
                    const Icon = metric.icon

                    return (
                      <div
                        key={metric.label}
                        className="rounded-2xl border border-[#eadbd0] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-md"
                      >
                        <Icon size={19} className="text-[#c66b4e]" />
                        <p className="mt-3 text-2xl font-black text-[#713e30]">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs text-[#92796c]">
                          {metric.label}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#713e30] p-4 text-white">
                  <Zap size={21} className="text-[#f5c2a8]" />
                  <p className="text-sm font-semibold">
                    Built for collaborative workflows
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TECHNOLOGY STACK */}

        <div className="mt-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
            Technology Stack
          </p>

          <h3 className="mt-3 text-3xl font-black text-[#713e30]">
            Engineering the collaboration experience.
          </h3>

          <div className="mt-7 flex flex-wrap gap-3">
            {[
              'Python',
              'Django',
              'Django REST Framework',
              'React',
              'TypeScript',
              'PostgreSQL',
              'Django Channels',
              'WebSockets',
              'SimpleJWT',
            ].map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-[#eadbd0] bg-white px-5 py-3 text-sm font-semibold text-[#713e30] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c66b4e] hover:shadow-md"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* CORE FEATURES */}

        <div className="mt-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
            Core Capabilities
          </p>

          <h3 className="mt-3 text-3xl font-black text-[#713e30]">
            More connected. More productive.
          </h3>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon
              const active = activeFeature.id === feature.id

              return (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveFeature(feature)}
                  aria-pressed={active}
                  className={`group rounded-3xl border p-6 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                    active
                      ? 'border-[#c66b4e] bg-[#f5e5d9] shadow-md'
                      : 'border-[#eadbd0] bg-white'
                  }`}
                >
                  <div className="inline-flex rounded-2xl bg-[#f5e5d9] p-4 text-[#713e30] transition duration-300 group-hover:rotate-6 group-hover:bg-[#713e30] group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <h4 className="mt-5 font-bold text-[#713e30]">
                    {feature.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#92796c]">
                    {feature.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#c66b4e]">
                    Explore feature
                    <ArrowRight size={15} />
                  </span>
                </button>
              )
            })}
          </div>

          {/* FEATURE DETAILS */}

          <div className="mt-7 rounded-3xl bg-[#713e30] p-7 text-white md:p-9">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-white/10 p-4 text-[#f5c2a8]">
                <ActiveFeatureIcon size={29} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                  Feature Explorer
                </p>
                <h4 className="mt-1 text-xl font-black">
                  {activeFeature.title}
                </h4>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-[#eadbd0]">
              {activeFeature.description}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {activeFeature.details.map((detail) => (
                <div
                  key={detail}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#de9b7f]"
                  />
                  <span className="text-sm text-[#fff8f2]">
                    {detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SYSTEM ARCHITECTURE */}

        <div className="mt-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
            Under The Hood
          </p>

          <h3 className="mt-3 text-3xl font-black text-[#713e30]">
            Explore the system architecture.
          </h3>

          <p className="mt-4 max-w-2xl leading-8 text-[#92796c]">
            A layered full-stack architecture connecting the frontend,
            backend services, real-time communication and relational database.
          </p>

          <div className="mt-9 grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">

            {/* ARCHITECTURE SELECTOR */}

            <div className="space-y-3">
              {architecture.map((layer, index) => {
                const Icon = layer.icon
                const active = activeLayer === index

                return (
                  <button
                    key={layer.name}
                    type="button"
                    onClick={() => setActiveLayer(index)}
                    aria-pressed={active}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-5 text-left transition duration-300 ${
                      active
                        ? 'border-[#c66b4e] bg-[#f5e5d9] shadow-md'
                        : 'border-[#eadbd0] bg-white hover:border-[#c66b4e]'
                    }`}
                  >
                    <div className="rounded-xl bg-[#713e30] p-3 text-white">
                      <Icon size={22} />
                    </div>

                    <div className="flex-1">
                      <p className="font-bold text-[#713e30]">
                        {layer.name}
                      </p>
                      <p className="mt-1 text-xs text-[#92796c]">
                        {layer.technology}
                      </p>
                    </div>

                    <ArrowRight size={18} className="text-[#c66b4e]" />
                  </button>
                )
              })}
            </div>

            {/* ARCHITECTURE DETAILS */}

            <div className="relative overflow-hidden rounded-3xl bg-[#713e30] p-8 text-white md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-white/10" />

              <div className="relative">
                <ActiveLayerIcon size={35} className="text-[#f5c2a8]" />

                <p className="mt-8 text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                  Architecture Layer {activeLayer + 1}
                </p>

                <h4 className="mt-3 text-2xl font-black">
                  {architecture[activeLayer].name}
                </h4>

                <p className="mt-3 text-sm font-semibold text-[#de9b7f]">
                  {architecture[activeLayer].technology}
                </p>

                <p className="mt-7 text-sm leading-8 text-[#eadbd0]">
                  {architecture[activeLayer].description}
                </p>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                    System Design
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#eadbd0]">
                    Each layer has a defined responsibility, supporting
                    modular development and separation of concerns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PROJECT FOOTER */}

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#f5e5d9] p-8 md:p-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#c66b4e]">
              Project 02
            </p>

            <h3 className="mt-3 text-2xl font-black text-[#713e30]">
              Collaboration powered by code.
            </h3>

            <p className="mt-2 text-sm text-[#92796c]">
              A full-stack application built around connected team workflows.
            </p>
          </div>

          <a
            href="https://collabx-5gtb4b7hz-collab-x3.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#713e30] px-6 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#c66b4e] hover:shadow-lg"
          >
            Explore CollabX
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default CollabXShowcase
