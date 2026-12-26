import { useState } from 'react'
import {
    Activity,
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Bell,
    Boxes,
    BriefcaseMedical,
    CalendarDays,
    CheckCircle2,
    ChevronRight,
    Code2,
    Database,
    FlaskConical,
    HeartPulse,
    Hospital,
    Layers3,
    LockKeyhole,
    Pill,
    Server,
    Users,
    Wallet,
} from 'lucide-react'



const modules = [
    {
        id: 'accounts',
        name: 'Accounts & Authentication',
        icon: LockKeyhole,
        status: 'Implemented',
        description: 'Custom user authentication, email-based login, JWT tokens and role-based permissions.',
        technology: 'Django · SimpleJWT · DRF',
        capabilities: [
            'Custom user model',
            'Email-based authentication',
            'JWT access and refresh tokens',
            'Role-based permissions',
            'Protected API endpoints',
        ],
        engineering: 'Custom Django user model with email authentication, JWT security and reusable permission classes.',
    },
    {
        id: 'patients',
        name: 'Patient Management',
        icon: Users,
        status: 'Implemented',
        description: 'Patient profiles and structured patient information management.',
        technology: 'Django · DRF · MySQL',
        capabilities: [
            'Patient profile management',
            'Structured patient information',
            'Patient record identification',
            'Role-aware patient data access',
            'Appointment workflow integration',
        ],
        engineering: 'Relational Django models, REST API endpoints and permission-controlled patient data access.',
    },
    {
        id: 'staff',
        name: 'Staff Management',
        icon: BriefcaseMedical,
        status: 'Implemented',
        description: 'Staff profiles, doctor information, roles and availability management.',
        technology: 'Django · DRF',
        capabilities: [
            'Staff profile management',
            'Doctor profiles',
            'Department and specialization information',
            'Doctor availability',
            'Staff role management',
        ],
        engineering: 'Structured staff and doctor profile models with role-aware API access and availability management.',
    },
    {
        id: 'appointments',
        name: 'Appointments',
        icon: CalendarDays,
        status: 'Implemented',
        description: 'Appointment booking, scheduling, rescheduling, leave management and queue workflows.',
        technology: 'Django · DRF · REST APIs',
        capabilities: [
            'Appointment booking',
            'Schedule conflict validation',
            'Appointment rescheduling',
            'Doctor leave management',
            'Patient check-in',
            'Queue management',
            'Consultation status tracking',
        ],
        engineering: 'Business-rule validation, appointment history, doctor availability checks and queue-state transitions.',
    },
    {
        id: 'records',
        name: 'Medical Records',
        icon: HeartPulse,
        status: 'Implemented',
        description: 'Role-aware medical record management for authorized healthcare staff and patients.',
        technology: 'Django · DRF · Permissions',
        capabilities: [
            'Medical record management',
            'Patient-linked records',
            'Role-based record access',
            'Doctor access controls',
            'Patient-specific record visibility',
        ],
        engineering: 'DRF permission classes and role-aware queryset filtering for controlled medical record access.',
    },
    {
        id: 'laboratory',
        name: 'Laboratory',
        icon: FlaskConical,
        status: 'Implemented',
        description: 'Lab categories, test orders, sample tracking, results and verification workflows.',
        technology: 'Django · DRF · MySQL',
        capabilities: [
            'Laboratory categories',
            'Lab test management',
            'Test order creation',
            'Sample identification and tracking',
            'Sample history',
            'Lab result management',
            'Result verification',
        ],
        engineering: 'Relational laboratory models, order and sample workflows, result verification and structured API operations.',
    },
    {
        id: 'pharmacy',
        name: 'Pharmacy',
        icon: Pill,
        status: 'Implemented',
        description: 'Medicine inventory, batches, dispensing, suppliers and stock alerts.',
        technology: 'Django · DRF · MySQL',
        capabilities: [
            'Medicine management',
            'Medicine categories',
            'Supplier management',
            'Batch-level inventory',
            'Medicine dispensing',
            'Stock alerts',
            'Purchase orders',
            'Stock movement tracking',
        ],
        engineering: 'Inventory models, batch tracking, stock movement records, dispensing workflows and stock alert management.',
    },
    {
        id: 'billing',
        name: 'Billing & Payments',
        icon: Wallet,
        status: 'In progress',
        description: 'Invoice management, service pricing, payments, transactions and refunds.',
        technology: 'Django · DRF · MySQL',
        capabilities: [
            'Service price management',
            'Invoice creation',
            'Invoice item management',
            'Invoice calculations',
            'Payment workflows',
            'Payment transaction tracking',
            'Refund management',
        ],
        engineering: 'Invoice total recalculation, payment status management, transaction records and refund validation. Implementation is in progress.',
    },
    {
        id: 'inpatient',
        name: 'Inpatient Management',
        icon: Hospital,
        status: 'Planned',
        description: 'Designed for inpatient admission and hospital stay management.',
        technology: 'Planned module',
        capabilities: [
            'Patient admission',
            'Bed allocation',
            'Inpatient stay management',
            'Discharge workflows',
        ],
        engineering: 'Planned functionality. Implementation has not started.',
    },
    {
        id: 'notifications',
        name: 'Notifications',
        icon: Bell,
        status: 'Planned',
        description: 'Designed for hospital-related alerts and notification workflows.',
        technology: 'Planned module',
        capabilities: [
            'Appointment notifications',
            'Hospital alerts',
            'Operational updates',
            'Notification history',
        ],
        engineering: 'Planned functionality. Implementation has not started.',
    },
    {
        id: 'analytics',
        name: 'Analytics & Reports',
        icon: Activity,
        status: 'Planned',
        description: 'Designed for operational insights and hospital reporting.',
        technology: 'Planned module',
        capabilities: [
            'Hospital activity summaries',
            'Appointment reports',
            'Laboratory reports',
            'Pharmacy inventory reports',
            'Billing summaries',
        ],
        engineering: 'Planned functionality. Implementation has not started.',
    },
]


const technologies = [
    'Python',
    'Django',
    'Django REST Framework',
    'MySQL',
    'JWT Authentication',
    'REST APIs',
]

const features = [
    {
        icon: LockKeyhole,
        title: 'Role-Based Access',
        description:
            'Custom authentication and permission-controlled access.',
    },
    {
        icon: CalendarDays,
        title: 'Appointment Workflows',
        description:
            'Scheduling, rescheduling, leave and queue management.',
    },
    {
        icon: FlaskConical,
        title: 'Laboratory Workflows',
        description:
            'Test orders, sample tracking and result verification.',
    },
    {
        icon: Boxes,
        title: 'Inventory Management',
        description:
            'Medicine batches, dispensing and stock alerts.',
    },
]

const architectureLayers = [
    {
        icon: Code2,
        title: 'Frontend',
        subtitle: 'Presentation Layer',
        description: 'React + TypeScript',
        state: 'Planned',
    },
    {
        icon: Server,
        title: 'Backend',
        subtitle: 'Application Layer',
        description: 'Django REST Framework',
        state: 'In development',
    },
    {
        icon: Database,
        title: 'Database',
        subtitle: 'Data Layer',
        description: 'MySQL',
        state: 'Configured',
    },
]

function MediCoreShowcase() {
    const [selectedModule, setSelectedModule] = useState(modules[0])

    const implementedCount = modules.filter(
        (module) => module.status === 'Implemented'
    ).length

    

    const SelectedIcon = selectedModule.icon

    return (
        <section
            id="medicore"
            className="scroll-mt-24 overflow-hidden bg-[#fff8f2] px-6 py-24 lg:px-12"
        >
            <div className="mx-auto max-w-7xl">

                {/* PROJECT INTRODUCTION */}

                <div className="flex flex-wrap items-center justify-between gap-5">
                    <div>
                        <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#c66b4e]">
                            Featured Project · 01
                        </p>

                        <h2 className="mt-4 text-4xl font-black text-[#713e30] md:text-6xl">
                            Medi<span className="text-[#c66b4e]">Core.</span>
                        </h2>

                        <p className="mt-3 text-lg font-medium text-[#92796c]">
                            Complete Hospital Management System
                        </p>
                    </div>

                    <span className="rounded-full border border-[#dfb5a1] bg-[#f5e5d9] px-5 py-3 text-sm font-semibold text-[#713e30]">
                        Flagship Project
                    </span>
                </div>

                {/* PROJECT OVERVIEW */}

                <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
                    <div>
                        <h3 className="text-3xl font-bold leading-tight text-[#713e30] md:text-4xl">
                            Engineering a connected
                            <span className="text-[#c66b4e]">
                                {' '}healthcare ecosystem.
                            </span>
                        </h3>

                        <p className="mt-7 text-base leading-8 text-[#78645a]">
                            MediCore is a comprehensive hospital management system designed
                            to organize healthcare operations through integrated modules,
                            structured data management and role-based access control.
                        </p>

                        <p className="mt-5 text-base leading-8 text-[#78645a]">
                            The system brings together patient management, staff,
                            appointments, medical records, laboratory operations, pharmacy
                            and billing into a unified application.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <a
                                href="https://github.com/silviyatech"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-[#713e30] px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#c66b4e] hover:shadow-lg"
                            >
                                <Code2 size={18} />
                                GitHub Profile
                                <ArrowUpRight size={16} />
                            </a>
                        </div>

                        <p className="mt-3 text-xs text-[#92796c]">
                            The MediCore repository and live demo links will be added when
                            they are available.
                        </p>
                    </div>

                    {/* PROJECT VISUAL */}

                    <div className="relative">
                        <div className="absolute -inset-4 rounded-[2.5rem] bg-[#de9b7f]/20 blur-2xl" />

                        <div className="relative overflow-hidden rounded-[2rem] border border-[#eadbd0] bg-white p-7 shadow-2xl shadow-[#713e30]/10 transition duration-500 hover:-translate-y-2 hover:shadow-[#713e30]/20">

                            <div className="flex items-center justify-between border-b border-[#eadbd0] pb-5">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-[#f5e5d9] p-3 text-[#713e30]">
                                        <Hospital size={25} />
                                    </div>

                                    <div>
                                        <p className="font-bold text-[#713e30]">MediCore</p>
                                        <p className="text-xs text-[#92796c]">
                                            System overview
                                        </p>
                                    </div>
                                </div>

                                <span className="flex items-center gap-2 rounded-full bg-[#e9f5e9] px-3 py-2 text-xs font-semibold text-[#39734b]">
                                    <span className="relative flex size-2">
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#39734b] opacity-50" />
                                        <span className="relative inline-flex size-2 rounded-full bg-[#39734b]" />
                                    </span>
                                    Development
                                </span>
                            </div>

                            <div className="mt-7 grid grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-[#fff8f2] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
                                    <Database className="text-[#c66b4e]" size={24} />

                                    <p className="mt-4 text-3xl font-black text-[#713e30]">
                                        {modules.length}
                                    </p>

                                    <p className="mt-1 text-xs text-[#92796c]">
                                        Architecture modules
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-[#fff8f2] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
                                    <CheckCircle2 className="text-[#c66b4e]" size={24} />

                                    <p className="mt-4 text-3xl font-black text-[#713e30]">
                                        {implementedCount}
                                    </p>

                                    <p className="mt-1 text-xs text-[#92796c]">
                                        Implemented modules
                                    </p>
                                </div>

                                <div className="col-span-2 rounded-2xl bg-[#713e30] p-6 text-white">
                                    <p className="text-xs font-semibold uppercase tracking-widest text-[#f5c2a8]">
                                        Technology foundation
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {['Python', 'Django', 'DRF', 'MySQL'].map((item) => (
                                            <span
                                                key={item}
                                                className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold transition hover:bg-white/20"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#f5e5d9] p-4">
                                <Layers3 className="shrink-0 text-[#713e30]" size={23} />
                                <p className="text-sm font-medium text-[#713e30]">
                                    Modular backend architecture
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* TECHNOLOGY STACK */}

                <div className="mt-24">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
                        Built With
                    </p>

                    <h3 className="mt-3 text-3xl font-black text-[#713e30]">
                        Technology stack.
                    </h3>

                    <div className="mt-7 flex flex-wrap gap-3">
                        {technologies.map((technology) => (
                            <span
                                key={technology}
                                className="rounded-full border border-[#eadbd0] bg-white px-5 py-3 text-sm font-semibold text-[#713e30] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c66b4e] hover:shadow-md"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>
                </div>

                {/* ENGINEERING HIGHLIGHTS */}

                <div className="mt-24">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
                        Engineering Highlights
                    </p>

                    <h3 className="mt-3 text-3xl font-black text-[#713e30]">
                        More than a basic CRUD application.
                    </h3>

                    <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => {
                            const Icon = feature.icon

                            return (
                                <div
                                    key={feature.title}
                                    className="group rounded-3xl border border-[#eadbd0] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#c66b4e] hover:shadow-xl"
                                >
                                    <div className="inline-flex rounded-2xl bg-[#f5e5d9] p-4 text-[#713e30] transition duration-300 group-hover:rotate-6 group-hover:bg-[#713e30] group-hover:text-white">
                                        <Icon size={25} />
                                    </div>

                                    <h4 className="mt-5 text-lg font-bold text-[#713e30]">
                                        {feature.title}
                                    </h4>

                                    <p className="mt-3 text-sm leading-7 text-[#92796c]">
                                        {feature.description}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* INTERACTIVE ARCHITECTURE EXPLORER */}

                <div className="mt-28">
                    <div className="max-w-3xl">
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
                            Explore The System
                        </p>

                        <h3 className="mt-4 text-3xl font-black text-[#713e30] md:text-5xl">
                            Inside MediCore's architecture.
                        </h3>

                        <p className="mt-5 leading-8 text-[#92796c]">
                            Explore the system modules. Select a module to understand its
                            responsibilities and technology foundation.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-7 lg:grid-cols-[1fr_0.9fr]">

                        {/* MODULE SELECTOR */}

                        <div className="rounded-3xl border border-[#eadbd0] bg-white p-5 shadow-sm md:p-7">
                            <div className="mb-5 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <Server className="text-[#c66b4e]" size={23} />
                                    <h4 className="font-bold text-[#713e30]">
                                        System Modules
                                    </h4>
                                </div>

                                <span className="rounded-full bg-[#f5e5d9] px-3 py-1 text-xs font-bold text-[#713e30]">
                                    {modules.length} Modules
                                </span>
                            </div>

                            <div className="space-y-2">
                                {modules.map((module) => {
                                    const Icon = module.icon
                                    const active = selectedModule.id === module.id

                                    return (
                                        <button
                                            key={module.id}
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => setSelectedModule(module)}
                                            className={`group flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${active
                                                    ? 'scale-[1.01] border-[#c66b4e] bg-[#f5e5d9] shadow-md shadow-[#713e30]/10'
                                                    : 'border-transparent bg-[#fff8f2] hover:translate-x-1 hover:border-[#eadbd0] hover:bg-[#fdf0e8]'
                                                }`}
                                        >
                                            <div
                                                className={`rounded-xl p-3 transition-all duration-300 ${active
                                                        ? 'bg-[#713e30] text-white shadow-lg'
                                                        : 'bg-white text-[#c66b4e] group-hover:bg-[#713e30] group-hover:text-white'
                                                    }`}
                                            >
                                                <Icon size={20} />
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <p className="text-sm font-bold text-[#713e30]">
                                                    {module.name}
                                                </p>

                                                <p className="mt-1 text-xs text-[#92796c]">
                                                    {module.status}
                                                </p>
                                            </div>

                                            <ChevronRight
                                                size={18}
                                                className={`shrink-0 transition-all duration-300 ${active
                                                        ? 'translate-x-1 text-[#c66b4e]'
                                                        : 'text-[#b8a094] group-hover:translate-x-1'
                                                    }`}
                                            />
                                        </button>
                                    )
                                })}
                            </div>
                        </div>


                        {/* MODULE DETAILS */}

                        <div
                            key={selectedModule.id}
                            className="relative overflow-hidden rounded-3xl bg-[#713e30] p-7 text-white shadow-xl transition-all duration-500 md:p-9"
                        >
                            {/* Decorative background */}

                            <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-white/10" />
                            <div className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full border border-white/10" />

                            <div className="relative">

                                {/* HEADER */}

                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5c2a8]">
                                        Module Documentation
                                    </span>

                                    <Activity size={23} className="text-[#f5c2a8]" />
                                </div>

                                {/* MODULE IDENTITY */}

                                <div className="mt-8 flex items-center gap-4">
                                    <div className="rounded-2xl bg-white/10 p-5 text-[#f5c2a8]">
                                        <SelectedIcon size={32} />
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-widest text-[#f5c2a8]">
                                            MediCore System Module
                                        </p>

                                        <h4 className="mt-2 text-xl font-black md:text-2xl">
                                            {selectedModule.name}
                                        </h4>
                                    </div>
                                </div>

                                {/* STATUS */}

                                <div className="mt-5">
                                    <span
                                        className={`inline-flex rounded-full px-4 py-2 text-xs font-bold ${selectedModule.status === 'Implemented'
                                                ? 'bg-[#d9f2df] text-[#245d36]'
                                                : selectedModule.status === 'In progress'
                                                    ? 'bg-[#ffe3b3] text-[#795016]'
                                                    : 'bg-white/15 text-[#f5c2a8]'
                                            }`}
                                    >
                                        {selectedModule.status}
                                    </span>
                                </div>

                                {/* OVERVIEW */}

                                <div className="mt-8 border-t border-white/15 pt-6">
                                    <p className="text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                                        01 / Module Overview
                                    </p>

                                    <p className="mt-4 text-sm leading-8 text-[#eadbd0]">
                                        {selectedModule.description}
                                    </p>
                                </div>

                                {/* CAPABILITIES */}

                                <div className="mt-8 border-t border-white/15 pt-6">
                                    <p className="text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                                        02 / Key Capabilities
                                    </p>

                                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                        {selectedModule.capabilities.map((capability: string) => {
                                            return (
                                                <div
                                                    key={capability}
                                                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3 transition duration-300 hover:border-[#de9b7f]/60 hover:bg-white/10"
                                                >
                                                    <CheckCircle2
                                                        size={17}
                                                        className="mt-0.5 shrink-0 text-[#de9b7f]"
                                                    />

                                                    <span className="text-xs leading-6 text-[#fff8f2]">
                                                        {capability}
                                                    </span>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>

                                {/* TECHNOLOGY */}

                                <div className="mt-8 border-t border-white/15 pt-6">
                                    <p className="text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                                        03 / Technology Stack
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {selectedModule.technology.split(' · ').map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* ENGINEERING DETAILS */}

                                <div className="mt-8 border-t border-white/15 pt-6">
                                    <p className="text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                                        04 / Engineering Details
                                    </p>

                                    <div className="mt-4 rounded-2xl border border-[#de9b7f]/20 bg-[#5e3027] p-5">
                                        <div className="flex items-center gap-3">
                                            <Layers3 size={20} className="text-[#de9b7f]" />

                                            <span className="text-sm font-bold text-[#f5c2a8]">
                                                Implementation Approach
                                            </span>
                                        </div>

                                        <p className="mt-4 text-sm leading-8 text-[#eadbd0]">
                                            {selectedModule.engineering}
                                        </p>
                                    </div>
                                </div>

                                {/* FOOTER */}

                                <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5">
                                    <span className="text-xs font-semibold tracking-wider text-[#de9b7f]">
                                        MEDICORE / {selectedModule.id.toUpperCase()}
                                    </span>

                                    <span className="text-xs text-[#f5c2a8]">
                                        System Architecture
                                    </span>
                                </div>
</div>
                            </div>
                        </div>
                    </div>
                    {/* HIGH-LEVEL ARCHITECTURE */}

                    <div className="relative mt-20 overflow-hidden rounded-3xl border border-[#eadbd0] bg-white p-7 shadow-sm md:p-10">
                        <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[#de9b7f]/10 blur-3xl" />

                        <div className="relative">
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
                                High-Level Architecture
                            </p>

                            <h3 className="mt-3 text-2xl font-black text-[#713e30] md:text-3xl">
                                How the system is structured.
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-[#92796c]">
                                A layered architecture connecting the presentation, application
                                and data layers.
                            </p>

                            <div className="mt-10 grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">

                                {architectureLayers.map((layer, index) => {
                                    const Icon = layer.icon

                                    return (
                                        <div key={layer.title} className="contents">

                                            {/* ARCHITECTURE NODE */}

                                            <div className="group relative overflow-hidden rounded-2xl border border-[#eadbd0] bg-[#fff8f2] p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-[#c66b4e] hover:shadow-xl">
                                                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#c66b4e] transition-transform duration-500 group-hover:scale-x-100" />

                                                <div className="relative mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#f5e5d9] text-[#713e30] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#713e30] group-hover:text-white">
                                                    <Icon size={29} />
                                                </div>

                                                <h4 className="mt-5 text-lg font-bold text-[#713e30]">
                                                    {layer.title}
                                                </h4>

                                                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#c66b4e]">
                                                    {layer.subtitle}
                                                </p>

                                                <p className="mt-4 text-sm font-medium text-[#78645a]">
                                                    {layer.description}
                                                </p>

                                                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#713e30]">
                                                    <span
                                                        className={`size-2 rounded-full ${layer.state === 'Configured'
                                                                ? 'bg-[#39734b]'
                                                                : layer.state === 'In development'
                                                                    ? 'animate-pulse bg-[#c66b4e]'
                                                                    : 'bg-[#b8a094]'
                                                            }`}
                                                    />
                                                    {layer.state}
                                                </span>
                                            </div>

                                            {/* CONNECTION */}

                                            {index < architectureLayers.length - 1 && (
                                                <>
                                                    <div className="flex justify-center text-[#c66b4e] md:hidden">
                                                        <ArrowDown
                                                            size={25}
                                                            className="animate-bounce"
                                                        />
                                                    </div>

                                                    <div className="hidden items-center justify-center text-[#c66b4e] md:flex">
                                                        <div className="relative flex w-12 items-center">
                                                            <div className="h-[2px] w-full bg-[#e8c8b8]" />
                                                            <div className="absolute left-0 size-2 animate-ping rounded-full bg-[#c66b4e]" />
                                                            <ArrowRight
                                                                size={20}
                                                                className="absolute -right-1"
                                                            />
                                                        </div>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>

                            <div className="mt-8 flex flex-wrap items-center justify-center gap-5 border-t border-[#eadbd0] pt-6 text-xs text-[#92796c]">
                                <span className="flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-[#39734b]" />
                                    Configured
                                </span>

                                <span className="flex items-center gap-2">
                                    <span className="size-2 animate-pulse rounded-full bg-[#c66b4e]" />
                                    In development
                                </span>

                                <span className="flex items-center gap-2">
                                    <span className="size-2 rounded-full bg-[#b8a094]" />
                                    Planned
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* PROJECT FOOTER */}

                    <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#f5e5d9] p-8 md:p-10">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-[#c66b4e]">
                                Project 01
                            </p>

                            <h3 className="mt-3 text-2xl font-black text-[#713e30]">
                                Built with engineering in mind.
                            </h3>

                            <p className="mt-2 text-sm text-[#92796c]">
                                A modular approach to healthcare application development.
                            </p>
                        </div>

                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 rounded-full bg-[#713e30] px-6 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#c66b4e] hover:shadow-lg"
                        >
                            Get In Touch
                            <ArrowUpRight size={17} />
                        </a>
                    </div>

                </div> {/* Closes max-w-7xl */}
        </section>
    )
}

export default MediCoreShowcase