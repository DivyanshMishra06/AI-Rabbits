import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import PageWrapper from '../ui/PageWrapper'
import CTA from '../sections/CTA'
import { industries } from '../../data/industries'

function IndustryCard({ industry, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const Icon = industry.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
    >
      <Link
        to={`/who-we-serve/${industry.id}`}
        className={`block rounded-2xl border bg-gradient-to-br ${industry.color} ${industry.border} p-8 flex flex-col gap-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-250 group h-full`}
      >
        <div className="flex items-start gap-5">
          <div className={`w-14 h-14 rounded-xl border flex items-center justify-center shrink-0 ${industry.iconBg} group-hover:scale-105 transition-transform duration-200`}>
            <Icon className={`w-7 h-7 ${industry.accent}`} />
          </div>
          <div>
            <p className={`text-xs font-mono font-bold uppercase tracking-widest mb-1 ${industry.accent}`}>
              {industry.subtitle}
            </p>
            <h2 className="font-display font-bold text-2xl text-gray-900 group-hover:text-brand-500 transition-colors">{industry.title}</h2>
          </div>
        </div>

        <p className="text-gray-600 leading-relaxed text-sm">{industry.heroDesc}</p>

        <ul className="space-y-2">
          {industry.solutions.slice(0, 5).map((s) => (
            <li key={s.title} className="flex items-center gap-2.5 text-sm text-gray-700">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${industry.accentBg}`} />
              {s.title}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4 border-t border-gray-200/60 flex items-center justify-between">
          <span className={`inline-flex items-center gap-2 text-sm font-semibold ${industry.accent} group-hover:gap-3 transition-all duration-200`}>
            Explore {industry.title}
            <FiArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

export default function WhoWeServe() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="relative bg-[#0A0A0F] pt-40 pb-20 overflow-hidden">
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[10px] font-mono font-bold text-brand-400 tracking-[0.25em] uppercase mb-5 flex items-center justify-center gap-2"
          >
            <span className="w-5 h-0.5 bg-brand-500 rounded-full inline-block" />
            Industries We Serve
            <span className="w-5 h-0.5 bg-brand-500 rounded-full inline-block" />
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[3.2rem] text-white leading-tight tracking-tight mb-6"
          >
            Serving the Industries That{' '}
            <span className="text-brand-400">Shape the World</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            We bring deep domain knowledge and technical excellence to every engagement — building solutions that address the unique challenges of your industry.
          </motion.p>
        </div>
      </section>

      {/* Industry grid */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {industries.map((industry, i) => (
              <IndustryCard key={industry.id} industry={industry} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </PageWrapper>
  )
}
