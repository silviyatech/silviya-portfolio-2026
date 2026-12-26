
import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  Database,
  FileBarChart,
  Package,
  PieChart,
  ShoppingCart,
  Store,
  Table2,
  TrendingUp,
  Warehouse,
} from 'lucide-react'

const features = [
  {
    id: 'inventory',
    title: 'Inventory Management',
    icon: Boxes,
    description:
      'Manage product information and organize inventory through a structured database-driven system.',
    capabilities: [
      'Product management',
      'Product categories',
      'Active and inactive product status',
      'Stock information management',
      'Inventory organization',
    ],
  },
  {
    id: 'sales',
    title: 'Sales Management',
    icon: ShoppingCart,
    description:
      'Manage retail sales operations and maintain structured sales records.',
    capabilities: [
      'Sales record management',
      'Sales transaction workflows',
      'Inventory-linked operations',
      'Organized sales information',
    ],
  },
  {
    id: 'purchases',
    title: 'Purchase Management',
    icon: Store,
    description:
      'Organize purchasing operations and maintain purchase-related information.',
    capabilities: [
      'Purchase record management',
      'Purchase information tracking',
      'Database-backed records',
      'Inventory management integration',
    ],
  },
  {
    id: 'reports',
    title: 'Reports & Analytics',
    icon: FileBarChart,
    description:
      'Present business information through dashboard summaries and visual reports.',
    capabilities: [
      'Dashboard analytics',
      'Sales reporting',
      'Inventory reporting',
      'Chart-based data visualization',
    ],
  },
]

const databaseLayers = [
  {
    name: 'Accounts',
    technology: 'Django Authentication',
    icon: Store,
    description:
      'Handles user registration, login and account-related operations.',
    tables: ['User', 'Authentication'],
  },
  {
    name: 'Inventory',
    technology: 'MySQL + Django ORM',
    icon: Boxes,
    description:
      'Manages products, product categories and inventory-related information.',
    tables: ['Products', 'Categories'],
  },
  {
    name: 'Sales & Purchases',
    technology: 'Relational Data Models',
    icon: ShoppingCart,
    description:
      'Organizes sales and purchase operations through structured application data.',
    tables: ['Sales', 'Purchases'],
  },
  {
    name: 'Reports',
    technology: 'Chart.js',
    icon: BarChart3,
    description:
      'Transforms application data into dashboard visualizations and reports.',
    tables: ['Report Views', 'Dashboard Data'],
  },
]

const technologies = [
  'Python',
  'Django',
  'MySQL 8.4',
  'PyMySQL',
  'Chart.js',
  'HTML',
  'CSS',
  'JavaScript',
]

function StockWiseShowcase() {
  const [activeFeature, setActiveFeature] = useState(features[0])
  const [activeLayer, setActiveLayer] = useState(0)

  const ActiveFeatureIcon = activeFeature.icon
  const ActiveLayerIcon = databaseLayers[activeLayer].icon

  return (
    <section
      id="stockwise"
      className="scroll-mt-24 overflow-hidden bg-[#fff8f2] px-6 py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">

        {/* PROJECT INTRODUCTION */}

        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#c66b4e]">
              Featured Project · 03
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#713e30] md:text-6xl">
              Stock<span className="text-[#c66b4e]">Wise.</span>
            </h2>

            <p className="mt-3 text-lg font-medium text-[#92796c]">
              Retail Sales & Inventory Management System
            </p>
          </div>

          <span className="rounded-full border border-[#dfb5a1] bg-[#f5e5d9] px-5 py-3 text-sm font-semibold text-[#713e30]">
            Completed Project
          </span>
        </div>

        {/* PROJECT OVERVIEW */}

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">

          <div>
            <h3 className="text-3xl font-bold leading-tight text-[#713e30] md:text-4xl">
              Turning business data into
              <span className="text-[#c66b4e]">
                {' '}smarter decisions.
              </span>
            </h3>

            <p className="mt-7 text-base leading-8 text-[#78645a]">
              StockWise is a retail sales and inventory management
              application developed to organize product information,
              sales operations, purchasing activities and business reports.
            </p>

            <p className="mt-5 text-base leading-8 text-[#78645a]">
              Built using Python, Django and MySQL, it combines
              database-driven application workflows with a visual
              dashboard powered by Chart.js.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="https://github.com/silviyatech/StockWise"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#713e30] px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#c66b4e] hover:shadow-lg"
              >
                View Source Code
                <ArrowUpRight size={17} />
              </a>

              <a
                href="https://stockwise-cxzf.onrender.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#c66b4e] px-6 py-3 font-semibold text-[#713e30] transition duration-300 hover:-translate-y-1 hover:bg-[#f5e5d9]"
              >
                Live Demo
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          {/* 3D PROJECT CARD */}

          <div className="group [perspective:1200px]">
            <div className="relative rounded-[2rem] border border-[#eadbd0] bg-white p-6 shadow-2xl shadow-[#713e30]/10 transition-all duration-500 group-hover:[transform:rotateY(-5deg)_rotateX(3deg)] group-hover:shadow-[#713e30]/20 md:p-8">

              <div className="absolute -right-8 -top-8 size-40 rounded-full bg-[#de9b7f]/20 blur-3xl" />

              <div className="relative">

                <div className="flex items-center justify-between border-b border-[#eadbd0] pb-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#f5e5d9] p-3 text-[#713e30]">
                      <Warehouse size={24} />
                    </div>

                    <div>
                      <p className="font-bold text-[#713e30]">
                        StockWise
                      </p>
                      <p className="text-xs text-[#92796c]">
                        Retail management dashboard
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-[#e9f5e9] px-3 py-2 text-xs font-bold text-[#39734b]">
                    Deployed
                  </span>
                </div>

                <div className="mt-7 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#92796c]">
                      Business overview
                    </p>

                    <h4 className="mt-2 text-2xl font-black text-[#713e30]">
                      Operations Hub
                    </h4>
                  </div>

                  <div className="rounded-2xl bg-[#f5e5d9] p-3 text-[#c66b4e]">
                    <PieChart size={25} />
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4">
                  {[
                    {
                      label: 'Inventory',
                      description: 'Product records',
                      icon: Package,
                    },
                    {
                      label: 'Sales',
                      description: 'Sales operations',
                      icon: ShoppingCart,
                    },
                    {
                      label: 'Purchases',
                      description: 'Purchase records',
                      icon: Store,
                    },
                    {
                      label: 'Analytics',
                      description: 'Visual reports',
                      icon: TrendingUp,
                    },
                  ].map((item) => {
                    const Icon = item.icon

                    return (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-[#eadbd0] bg-[#fff8f2] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md"
                      >
                        <Icon size={22} className="text-[#c66b4e]" />

                        <p className="mt-4 font-bold text-[#713e30]">
                          {item.label}
                        </p>

                        <p className="mt-1 text-xs text-[#92796c]">
                          {item.description}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-5 rounded-2xl bg-[#713e30] p-5 text-white">
                  <div className="flex items-center gap-3">
                    <Database size={22} className="text-[#f5c2a8]" />

                    <div>
                      <p className="text-sm font-bold">
                        MySQL Database
                      </p>
                      <p className="mt-1 text-xs text-[#eadbd0]">
                        Structured relational data management
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#f5e5d9] p-4">
                  <BarChart3 size={22} className="text-[#713e30]" />

                  <p className="text-sm font-semibold text-[#713e30]">
                    Data-driven retail operations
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
            Built around database engineering.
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

        {/* CORE FEATURES */}

        <div className="mt-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
            Core Capabilities
          </p>

          <h3 className="mt-3 text-3xl font-black text-[#713e30]">
            Managing every part of retail operations.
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
                    Explore capability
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
                  Capability Explorer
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
              {activeFeature.capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-4"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-[#de9b7f]"
                  />

                  <span className="text-sm text-[#fff8f2]">
                    {capability}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* DATABASE ARCHITECTURE */}

        <div className="mt-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c66b4e]">
            Database Engineering
          </p>

          <h3 className="mt-3 text-3xl font-black text-[#713e30]">
            Explore the application architecture.
          </h3>

          <p className="mt-4 max-w-2xl leading-8 text-[#92796c]">
            Explore the major application layers and their database
            and reporting responsibilities.
          </p>

          <div className="mt-9 grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">

            {/* LAYER SELECTOR */}

            <div className="space-y-3">
              {databaseLayers.map((layer, index) => {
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

            {/* LAYER DETAILS */}

            <div className="relative overflow-hidden rounded-3xl bg-[#713e30] p-8 text-white md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-white/10" />

              <div className="relative">
                <ActiveLayerIcon size={35} className="text-[#f5c2a8]" />

                <p className="mt-8 text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                  Architecture Layer {activeLayer + 1}
                </p>

                <h4 className="mt-3 text-2xl font-black">
                  {databaseLayers[activeLayer].name}
                </h4>

                <p className="mt-3 text-sm font-semibold text-[#de9b7f]">
                  {databaseLayers[activeLayer].technology}
                </p>

                <p className="mt-7 text-sm leading-8 text-[#eadbd0]">
                  {databaseLayers[activeLayer].description}
                </p>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#f5c2a8]">
                    Related Data Areas
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {databaseLayers[activeLayer].tables.map((table) => (
                      <span
                        key={table}
                        className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold"
                      >
                        {table}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* DATABASE NOTE */}

          <div className="mt-7 flex items-start gap-4 rounded-2xl border border-[#eadbd0] bg-white p-6">
            <Table2
              size={24}
              className="mt-1 shrink-0 text-[#c66b4e]"
            />

            <div>
              <p className="font-bold text-[#713e30]">
                Relational database foundation
              </p>

              <p className="mt-2 text-sm leading-7 text-[#92796c]">
                StockWise uses MySQL with Django's ORM and PyMySQL
                integration for database-backed application operations.
                The cards above represent application areas, not a
                verified physical database schema.
              </p>
            </div>
          </div>
        </div>

        {/* PROJECT FOOTER */}

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#f5e5d9] p-8 md:p-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#c66b4e]">
              Project 03
            </p>

            <h3 className="mt-3 text-2xl font-black text-[#713e30]">
              Data powering business operations.
            </h3>

            <p className="mt-2 text-sm text-[#92796c]">
              A database-driven solution for retail management.
            </p>
          </div>

          <a
            href="https://stockwise-cxzf.onrender.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#713e30] px-6 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#c66b4e] hover:shadow-lg"
          >
            Explore StockWise
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default StockWiseShowcase
