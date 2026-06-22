import { motion } from 'framer-motion'
import PageWrapper from '../ui/PageWrapper'

const sections = [
  {
    title: 'What Are Cookies?',
    body: 'Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to the website owner.',
  },
  {
    title: 'How We Use Cookies',
    body: 'AI Rabbits does not use tracking cookies, advertising cookies, or third-party analytics cookies. Our website is designed to work without placing any persistent cookies on your device for the purpose of tracking or profiling.',
  },
  {
    title: 'Essential Cookies',
    body: 'Some minimal session-level cookies may be set automatically by your browser or our hosting infrastructure to ensure basic site functionality such as maintaining a secure connection. These cookies do not collect personal information and are deleted when you close your browser.',
  },
  {
    title: 'Third-Party Cookies',
    body: 'We load fonts from Google Fonts CDN. Google may set performance-related cookies subject to their own privacy policy (policies.google.com/privacy). We do not control these cookies and recommend reviewing Google\'s policy for details.',
  },
  {
    title: 'Analytics',
    body: 'We do not use Google Analytics, Meta Pixel, or any other third-party analytics platform that tracks your behaviour across sites. Any usage insights we gather are aggregated and anonymous server-level logs only.',
  },
  {
    title: 'Managing Cookies',
    body: 'You can control and delete cookies through your browser settings. Disabling cookies will not affect your ability to use this website, as our core functionality does not depend on them. Refer to your browser\'s help documentation for instructions on managing cookies.',
  },
  {
    title: 'Changes to This Policy',
    body: 'We may update this Cookie Policy from time to time to reflect changes in technology or legal requirements. Any updates will be posted on this page with a revised effective date.',
  },
  {
    title: 'Contact',
    body: 'If you have any questions about our use of cookies, please contact us at Divyansh.mishra@airabbitstech.com or via the contact form on this site.',
  },
]

export default function CookiePolicy() {
  return (
    <PageWrapper>
      <section className="relative pt-36 pb-16 bg-[#F4F6F9] lg:pt-[calc(9rem+28px)]">
        <div className="absolute inset-x-0 bottom-0 section-divider-light" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag mb-5 inline-block">Legal</span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-gray-900 mb-4 leading-tight">
              Cookie Policy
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
            This Cookie Policy explains how AI Rabbits uses cookies and similar technologies on our website. We are committed to being transparent about how we handle your data and giving you control over your browsing experience.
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
