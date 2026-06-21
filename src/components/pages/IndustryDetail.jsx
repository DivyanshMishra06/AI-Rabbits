import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiArrowLeft, FiCheckCircle } from 'react-icons/fi'
import PageWrapper from '../ui/PageWrapper'
import CTA from '../sections/CTA'
import { getIndustry, industries } from '../../data/industries'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
})

export default function IndustryDetail() {
  const { slug } = useParams()
  const industry = getIndustry(slug)

  if (!industry) return <Navigate to="/who-we-serve" replace />

  const Icon = industry.icon

  return (
    <PageWrapper>
      {/* ── Hero ── */}
      <section className="relative bg-[#0A0A0F] pt-40 lg:pt-[calc(9rem+28px)] pb-24 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),' +
              'linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <motion.div {...fade(0)} className="flex items-center gap-2 mb-10">
            <Link
              to="/who-we-serve"
              className="flex items-center gap-1.5 text-gray-500 hover:text-brand-400 text-sm transition-colors"
            >
              <FiArrowLeft className="w-3.5 h-3.5" />
              Who We Serve
            </Link>
            <span className="text-gray-700">/</span>
            <span className="text-gray-300 text-sm">{industry.title}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Left */}
            <div>
              <motion.div {...fade(0.05)} className="flex items-center gap-3 mb-6">
                <div className={`w-14 h-14 rounded-xl border flex items-center justify-center ${industry.iconBg}`}>
                  <Icon className={`w-7 h-7 ${industry.accent}`} />
                </div>
                <p className={`text-xs font-mono font-bold uppercase tracking-[0.2em] ${industry.accent}`}>
                  {industry.subtitle}
                </p>
              </motion.div>

              <motion.h1 {...fade(0.1)} className="font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight tracking-tight mb-6">
                {industry.title}
              </motion.h1>

              <motion.p {...fade(0.15)} className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
                {industry.heroDesc}
              </motion.p>

              <motion.div {...fade(0.2)} className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-accent flex items-center gap-2 px-7 py-3.5">
                  Talk to an Expert
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/who-we-serve" className="px-7 py-3.5 text-sm font-semibold text-white border border-white/20 rounded-lg hover:bg-white/8 transition-colors">
                  All Industries
                </Link>
              </motion.div>
            </div>

            {/* Right — stats */}
            <motion.div {...fade(0.2)} className="grid grid-cols-3 gap-4">
              {industry.stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-2xl border bg-gradient-to-br ${industry.color} ${industry.border} p-6 text-center`}
                >
                  <p className={`font-display font-extrabold text-3xl ${industry.accent} mb-1`}>{stat.value}</p>
                  <p className="text-gray-400 text-xs leading-snug">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Challenges ── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fade(0)} className="mb-12">
            <p className="text-[10px] font-mono font-bold text-brand-500 tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-brand-500 rounded-full inline-block" />
              Industry Challenges
            </p>
            <h2 className="font-display font-bold text-3xl text-gray-900">
              Challenges We Solve
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industry.challenges.map((ch, i) => {
              const CIcon = ch.icon
              return (
                <motion.div
                  key={ch.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:shadow-md transition-shadow"
                >
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${industry.iconBg}`}>
                    <CIcon className={`w-5 h-5 ${industry.accent}`} />
                  </div>
                  <h3 className="font-display font-semibold text-gray-900 mb-2">{ch.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{ch.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Solutions ── */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fade(0)} className="mb-12">
            <p className="text-[10px] font-mono font-bold text-brand-500 tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-0.5 bg-brand-500 rounded-full inline-block" />
              Our Capabilities
            </p>
            <h2 className="font-display font-bold text-3xl text-gray-900">
              Solutions We Deliver
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industry.solutions.map((sol, i) => {
              const SIcon = sol.icon
              return (
                <motion.div
                  key={sol.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className={`p-6 rounded-2xl border bg-gradient-to-br ${industry.color} ${industry.border} group hover:shadow-lg transition-all duration-200`}
                >
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${industry.iconBg} group-hover:scale-105 transition-transform`}>
                    <SIcon className={`w-6 h-6 ${industry.accent}`} />
                  </div>
                  <h3 className="font-display font-semibold text-gray-900 mb-2">{sol.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{sol.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Why AI Rabbits ── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[10px] font-mono font-bold text-brand-500 tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-0.5 bg-brand-500 rounded-full inline-block" />
                Why AI Rabbits
              </p>
              <h2 className="font-display font-bold text-3xl text-gray-900 mb-6">
                Your Technology Partner for the{' '}
                <span className="text-brand-500">{industry.title}</span> Sector
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                We combine deep domain understanding with modern engineering practices to deliver solutions that are secure, scalable, and built for your industry's unique demands.
              </p>
              <ul className="space-y-3">
                {[
                  'Domain-aware engineers who understand your business context',
                  'Agile delivery with transparent project management',
                  'End-to-end ownership from design to deployment',
                  'Post-launch support, monitoring, and continuous improvement',
                  'Security-first architecture meeting industry compliance standards',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-gray-700">
                    <FiCheckCircle className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Other industries */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="font-display font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wide">
                Explore Other Industries
              </p>
              <div className="space-y-2">
                {industries
                  .filter((ind) => ind.id !== industry.id)
                  .map((ind) => {
                    const IndIcon = ind.icon
                    return (
                      <Link
                        key={ind.id}
                        to={`/who-we-serve/${ind.id}`}
                        className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-brand-500/30 hover:bg-gray-50 transition-all group"
                      >
                        <div className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${ind.iconBg}`}>
                          <IndIcon className={`w-5 h-5 ${ind.accent}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-gray-900 group-hover:text-brand-500 transition-colors">{ind.title}</p>
                          <p className="text-gray-400 text-xs truncate">{ind.subtitle}</p>
                        </div>
                        <FiArrowRight className="w-4 h-4 text-gray-300 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </Link>
                    )
                  })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
    </PageWrapper>
  )
}
