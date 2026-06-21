import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiArrowLeft, FiArrowRight, FiCheck,
  FiMonitor, FiCode, FiShoppingBag, FiLayers, FiCpu, FiTool, FiUserPlus,
} from 'react-icons/fi'
import PageWrapper from '../ui/PageWrapper'
import CTA from '../sections/CTA'
import { services } from '../../data'

const iconMap = { FiMonitor, FiCode, FiShoppingBag, FiLayers, FiCpu, FiTool, FiUserPlus }

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay },
})

export default function ServiceDetail() {
  const { id } = useParams()
  const service = services.find((s) => s.id === id)

  if (!service) return <Navigate to="/services" replace />

  const Icon = iconMap[service.icon]

  return (
    <PageWrapper>
      {/* Hero */}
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
              to="/services"
              className="flex items-center gap-1.5 text-gray-500 hover:text-brand-400 text-sm transition-colors"
            >
              <FiArrowLeft className="w-3.5 h-3.5" />
              All Services
            </Link>
            <span className="text-gray-700">/</span>
            <span className="text-gray-300 text-sm">{service.title}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Left */}
            <div>
              <motion.div {...fade(0.05)} className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl border border-brand-500/30 bg-brand-500/10 flex items-center justify-center">
                  {Icon && <Icon className="w-7 h-7 text-brand-400" />}
                </div>
                {service.tag && (
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-brand-400">
                    {service.tag}
                  </span>
                )}
              </motion.div>

              <motion.h1 {...fade(0.1)} className="font-display font-extrabold text-4xl sm:text-5xl text-white leading-tight tracking-tight mb-6">
                {service.title}
              </motion.h1>

              <motion.p {...fade(0.15)} className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
                {service.description}
              </motion.p>

              <motion.div {...fade(0.2)} className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-accent flex items-center gap-2 px-7 py-3.5">
                  Get a Quote
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/services" className="px-7 py-3.5 text-sm font-semibold text-white border border-white/20 rounded-lg hover:bg-white/8 transition-colors">
                  All Services
                </Link>
              </motion.div>
            </div>

            {/* Right — service image */}
            <motion.div {...fade(0.25)} className="relative hidden lg:block">
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-72 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features / Benefits / Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10">

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 rounded-2xl p-7 border border-gray-100"
            >
              <h2 className="font-display font-bold text-lg text-gray-900 mb-5 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-brand-500" />
                Features
              </h2>
              <ul className="space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-gray-600">
                    <FiCheck className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gray-50 rounded-2xl p-7 border border-gray-100"
            >
              <h2 className="font-display font-bold text-lg text-gray-900 mb-5 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-brand-500" />
                Benefits
              </h2>
              <ul className="space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-brand-500 font-bold leading-none mt-0.5">→</span>
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Process */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gray-50 rounded-2xl p-7 border border-gray-100"
            >
              <h2 className="font-display font-bold text-lg text-gray-900 mb-5 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-brand-500" />
                Our Process
              </h2>
              <ol className="space-y-3">
                {service.process.map((p, i) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="w-6 h-6 rounded-full bg-brand-500/10 border border-brand-500/25 flex items-center justify-center text-[11px] font-mono font-bold text-brand-500 shrink-0">
                      {i + 1}
                    </span>
                    {p}
                  </li>
                ))}
              </ol>
            </motion.div>

          </div>

          {/* CTA strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 bg-brand-500/5 border border-brand-500/20 rounded-2xl px-8 py-6"
          >
            <div>
              <p className="font-display font-bold text-gray-900 text-lg">Ready to get started?</p>
              <p className="text-gray-500 text-sm mt-0.5">Let's discuss your project — free 30-min consultation.</p>
            </div>
            <Link to="/contact" className="btn-accent flex items-center gap-2 px-7 py-3 shrink-0">
              Start a Project
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <CTA />
    </PageWrapper>
  )
}
