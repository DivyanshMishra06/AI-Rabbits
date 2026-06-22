import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import PageWrapper from '../ui/PageWrapper'

const projectTypes = [
  'Business Website', 'Landing Page', 'Web Application', 'E-Commerce Store',
  'SaaS Product', 'Dashboard / Admin Panel', 'Custom Software', 'Website Redesign', 'Other',
]

const budgets = [
  '< $600',
  '$600 – $2,500',
  '$2,500 – $6,000',
  '$6,000 – $12,000',
  '$12,000+',
  "Let's Discuss",
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', company: '', projectType: '', budget: '', message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitting(true)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `New Inquiry from ${form.name} — AI Rabbits`,
          from_name: form.name,
          email: form.email,
          phone: form.phone || 'Not provided',
          company: form.company || 'Not provided',
          project_type: form.projectType || 'Not specified',
          budget: form.budget || 'Not specified',
          message: form.message,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
      } else {
        alert('Something went wrong. Please try again.')
      }
    } catch {
      alert('Network error. Please check your connection and try again.')
    }
    setSubmitting(false)
  }

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const inputClass = (field) =>
    `w-full border ${errors[field] ? 'border-red-400' : 'border-gray-200'} rounded-lg px-4 py-3 text-gray-900 text-sm placeholder-gray-400 font-body focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 transition-all duration-200 bg-white`

  return (
    <PageWrapper>
      {/* Single unified section — heading + form visible on first load */}
      <section ref={ref} className="min-h-screen bg-white pt-32 pb-20 lg:pt-[calc(9rem+28px)] flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <span className="tag mb-4 inline-block">Get In Touch</span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-3 leading-tight">
              Let's Build Something{' '}
              <span className="gradient-text">Amazing</span>
            </h1>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Have a project in mind? Send us a message and we'll get back to you within 24 hours.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              className="space-y-4"
            >
              {/* Contact cards */}
              {[
                {
                  icon: <FiMail className="w-5 h-5 text-brand-500" />,
                  label: 'Email',
                  value: 'Divyansh.mishra@airabbitstech.com',
                  href: 'mailto:Divyansh.mishra@airabbitstech.com',
                },
                {
                  icon: <FaWhatsapp className="w-5 h-5 text-emerald-600" />,
                  label: 'WhatsApp',
                  value: '+91 92369 09926',
                  href: 'https://wa.me/919236909926',
                },
                {
                  icon: <FiPhone className="w-5 h-5 text-purple-600" />,
                  label: 'Phone',
                  value: '+91 92369 09926',
                  href: 'tel:+919236909926',
                },
                {
                  icon: <FiMapPin className="w-5 h-5 text-orange-600" />,
                  label: 'Location',
                  value: 'India (Remote Worldwide)',
                  href: null,
                },
              ].map((contact) => (
                <div
                  key={contact.label}
                  className="glass-card p-4 flex items-center gap-4 shadow-sm border-l-4"
                  style={{ borderLeftColor: 'rgba(227,24,55,0.4)' }}
                >
                  <div className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center shrink-0">
                    {contact.icon}
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs font-mono">{contact.label}</p>
                    {contact.href ? (
                      <a href={contact.href} className="text-gray-900 text-sm hover:text-brand-500 transition-colors font-medium">
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-gray-900 text-sm font-medium">{contact.value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Availability */}
              <div className="glass-card p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-emerald-700 text-sm font-mono font-medium">Available for Projects</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We're currently accepting new projects. Typical response time is <strong className="text-gray-900">under 24 hours</strong>.
                </p>
              </div>

              {/* Social */}
              <div className="glass-card p-5 shadow-sm">
                <h3 className="font-display font-semibold text-gray-900 text-sm mb-4">Connect on Social</h3>
                <div className="flex gap-2">
                  {[
                    { icon: FiGithub,   href: '#', label: 'GitHub' },
                    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
                    { icon: FiTwitter,  href: '#', label: 'Twitter' },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="flex-1 py-2.5 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-brand-500 hover:bg-brand-500/8 hover:border-brand-500/30 transition-all"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="glass-card p-10 text-center h-full flex flex-col items-center justify-center min-h-[400px] shadow-sm"
                >
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-5">
                    <FiCheck className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">Message Sent!</h3>
                  <p className="text-gray-600 leading-relaxed max-w-sm">
                    Thank you for reaching out! Our team will review your project details and get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name:'',email:'',phone:'',company:'',projectType:'',budget:'',message:'' }) }}
                    className="mt-6 btn-secondary text-sm"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card p-7 space-y-5 shadow-sm">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 text-xs font-mono mb-1.5">Full Name *</label>
                      <input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={e => handleChange('name', e.target.value)}
                        className={inputClass('name')}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-gray-700 text-xs font-mono mb-1.5">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        value={form.email}
                        onChange={e => handleChange('email', e.target.value)}
                        className={inputClass('email')}
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-gray-700 text-xs font-mono mb-1.5">Phone Number</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 92369 09926"
                        value={form.phone}
                        onChange={e => handleChange('phone', e.target.value)}
                        className={inputClass('phone')}
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-gray-700 text-xs font-mono mb-1.5">Company Name</label>
                      <input
                        id="company"
                        type="text"
                        placeholder="Your Company"
                        value={form.company}
                        onChange={e => handleChange('company', e.target.value)}
                        className={inputClass('company')}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="projectType" className="block text-gray-700 text-xs font-mono mb-1.5">Project Type</label>
                      <select
                        id="projectType"
                        value={form.projectType}
                        onChange={e => handleChange('projectType', e.target.value)}
                        className={`${inputClass('projectType')} appearance-none`}
                      >
                        <option value="">Select a type...</option>
                        {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="budget" className="block text-gray-700 text-xs font-mono mb-1.5">Budget Range</label>
                      <select
                        id="budget"
                        value={form.budget}
                        onChange={e => handleChange('budget', e.target.value)}
                        className={`${inputClass('budget')} appearance-none`}
                      >
                        <option value="">Select budget...</option>
                        {budgets.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 text-xs font-mono mb-1.5">Project Details *</label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Tell us about your project — what you want to build, your goals, timeline, and any specific requirements..."
                      value={form.message}
                      onChange={e => handleChange('message', e.target.value)}
                      className={`${inputClass('message')} resize-none`}
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-accent w-full flex items-center justify-center gap-2 py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-gray-400 text-xs text-center">
                    By submitting, you agree that we may contact you about your project per our{' '}
                    <Link to="/privacy" className="underline hover:text-brand-500 transition-colors">
                      Privacy Policy
                    </Link>
                    . No spam, ever.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}

