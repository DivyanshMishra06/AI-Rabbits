import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect, useState, lazy, Suspense } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/ui/ScrollProgress'
import BackToTop from './components/ui/BackToTop'
import WhatsAppButton from './components/ui/WhatsAppButton'
import LoadingScreen from './components/ui/LoadingScreen'

const Home         = lazy(() => import('./components/pages/Home'))
const Services     = lazy(() => import('./components/pages/Services'))
const About        = lazy(() => import('./components/pages/About'))
const Contact      = lazy(() => import('./components/pages/Contact'))
const WhoWeServe   = lazy(() => import('./components/pages/WhoWeServe'))
const IndustryDetail  = lazy(() => import('./components/pages/IndustryDetail'))
const ServiceDetail   = lazy(() => import('./components/pages/ServiceDetail'))
const AboutDetail     = lazy(() => import('./components/pages/AboutDetail'))
const Privacy         = lazy(() => import('./components/pages/Privacy'))
const Terms           = lazy(() => import('./components/pages/Terms'))
const CookiePolicy    = lazy(() => import('./components/pages/CookiePolicy'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F6F9] px-4 text-center">
      <p className="text-brand-500 font-mono font-bold text-sm tracking-widest uppercase mb-4">404</p>
      <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-gray-900 mb-4">Page Not Found</h1>
      <p className="text-gray-500 text-lg mb-8 max-w-md">The page you're looking for doesn't exist or has been moved.</p>
      <a href="/" className="btn-accent px-8 py-3">Back to Home</a>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <Suspense fallback={null}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/:slug" element={<AboutDetail />} />
          <Route path="/who-we-serve" element={<WhoWeServe />} />
          <Route path="/who-we-serve/:slug" element={<IndustryDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <BrowserRouter>
          <ScrollToTop />
          <div className="noise min-h-screen bg-surface-900">
            <ScrollProgress />
            <Navbar />
            <main>
              <AnimatedRoutes />
            </main>
            <Footer />
            <BackToTop />
            <WhatsAppButton />
          </div>
        </BrowserRouter>
      )}
    </>
  )
}
