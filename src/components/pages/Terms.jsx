import { motion } from 'framer-motion'
import PageWrapper from '../ui/PageWrapper'

const sections = [
  {
    title: 'Acceptance of Terms',
    body: 'By accessing or using the AI Rabbits website (airabbits.com) you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use this website.',
  },
  {
    title: 'Services',
    body: 'AI Rabbits provides custom web development, web application development, SaaS product development, e-commerce, staff augmentation, and related IT services. All services are subject to a separate written agreement between AI Rabbits and the client.',
  },
  {
    title: 'Intellectual Property',
    body: 'All content on this website — including text, graphics, logos, images, and code — is the property of AI Rabbits and protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.',
  },
  {
    title: 'User Conduct',
    body: 'You agree not to use this website for any unlawful purpose, to transmit harmful or offensive content, to attempt to gain unauthorised access to any systems, or to interfere with the normal operation of the site.',
  },
  {
    title: 'Project Work & Ownership',
    body: 'Ownership of deliverables produced under a client engagement is governed by the signed project agreement. Until full payment is received, AI Rabbits retains all rights to the work product. Upon receipt of final payment, agreed intellectual property rights are transferred to the client as specified in the contract.',
  },
  {
    title: 'Limitation of Liability',
    body: 'AI Rabbits shall not be liable for any indirect, incidental, special, or consequential damages arising out of your use of this website or our services. Our total liability in any matter arising under these terms shall not exceed the amount paid by you for the specific service in question.',
  },
  {
    title: 'Third-Party Links',
    body: 'This website may contain links to third-party websites. These links are provided for your convenience only. AI Rabbits has no control over the content of those sites and accepts no responsibility for them or for any loss or damage that may arise from your use of them.',
  },
  {
    title: 'Disclaimer of Warranties',
    body: 'This website is provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability or fitness for a particular purpose.',
  },
  {
    title: 'Governing Law',
    body: 'These Terms of Use are governed by and construed in accordance with the laws of India. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of India.',
  },
  {
    title: 'Changes to These Terms',
    body: 'We reserve the right to update these Terms of Use at any time. Changes take effect immediately upon posting to this page. Continued use of the website after changes are posted constitutes your acceptance of the revised terms.',
  },
  {
    title: 'Contact',
    body: 'Questions about these Terms of Use can be sent to Divyansh.mishra@airabbitstech.com or via the contact form on this site.',
  },
]

export default function Terms() {
  return (
    <PageWrapper>
      <section className="relative pt-36 pb-16 bg-[#F4F6F9] lg:pt-[calc(9rem+28px)]">
        <div className="absolute inset-x-0 bottom-0 section-divider-light" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag mb-5 inline-block">Legal</span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-gray-900 mb-4 leading-tight">
              Terms of Use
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
            Please read these Terms of Use carefully before using the AI Rabbits website or engaging our services. These terms govern your access to and use of our website and describe the rights and responsibilities of both parties.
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
