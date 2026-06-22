import { motion } from 'framer-motion'
import PageWrapper from '../ui/PageWrapper'

const sections = [
  {
    title: 'Information We Collect',
    body: 'When you submit the contact form we collect your name, email address, phone number (optional), company name (optional), project type, budget range, and project description. We do not collect any information automatically beyond standard server logs.',
  },
  {
    title: 'How We Use Your Information',
    body: 'We use your contact details solely to respond to your project inquiry, send a quote, and schedule follow-up calls if you consent to them. We do not use your information for unrelated marketing.',
  },
  {
    title: 'Data Storage & Processing',
    body: 'Form submissions are processed by Web3Forms (web3forms.com) and delivered to our team email. We do not maintain a separate database of contact form submissions beyond what our email provider retains.',
  },
  {
    title: 'Data Sharing',
    body: 'We do not sell, trade, or rent your personal information to third parties. We do not share your data with advertisers or analytics platforms.',
  },
  {
    title: 'Data Retention',
    body: 'We retain your inquiry details for as long as necessary to complete the project or for a maximum of 2 years, whichever comes first. You may request deletion at any time.',
  },
  {
    title: 'Your Rights',
    body: 'You have the right to access, correct, or delete any personal information we hold about you. To exercise these rights, email us at Divyansh.mishra@airabbitstech.com and we will respond within 7 business days.',
  },
  {
    title: 'Cookies',
    body: 'This website does not use tracking cookies or third-party analytics. Google Fonts is loaded from Google\'s CDN which may set performance cookies subject to Google\'s own privacy policy.',
  },
  {
    title: 'Changes to This Policy',
    body: 'We may update this policy from time to time. Material changes will be noted with an updated effective date at the top of this page.',
  },
  {
    title: 'Contact',
    body: 'If you have questions about this policy, contact us at Divyansh.mishra@airabbitstech.com or via the contact form on this site.',
  },
]

export default function Privacy() {
  return (
    <PageWrapper>
      <section className="relative pt-36 pb-16 bg-[#F4F6F9] lg:pt-[calc(9rem+28px)]">
        <div className="absolute inset-x-0 bottom-0 section-divider-light" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag mb-5 inline-block">Legal</span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-gray-900 mb-4 leading-tight">
              Privacy Policy
            </h1>
            <p className="text-gray-500 text-sm font-mono">Effective date: 1 June 2025</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gray-600 leading-relaxed mb-10"
          >
            AI Rabbits ("we", "us", "our") is committed to protecting your privacy. This policy explains
            what personal information we collect when you use this website and contact us, how we use it,
            and your rights regarding it.
          </motion.p>

          <div className="space-y-8">
            {sections.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="glass-card p-6 border-l-4"
                style={{ borderLeftColor: 'rgba(227,24,55,0.4)' }}
              >
                <h2 className="font-display font-bold text-gray-900 mb-2">{s.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
