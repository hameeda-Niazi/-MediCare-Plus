import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../layout/Navbar'
import Footer from '../layout/Footer'
import ScrollToTop from './ScrollToTop'
import LoadingSpinner from './LoadingSpinner'
import { ThemeProvider } from '../../context/ThemeContext'
import { AnimatePresence, motion } from 'framer-motion'

const LayoutContent = ({ children }) => {
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 250)
    return () => window.clearTimeout(timer)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-transparent text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
          {loading ? <LoadingSpinner /> : children}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

const Layout = ({ children }) => {
  return (
    <ThemeProvider>
      <LayoutContent>{children}</LayoutContent>
    </ThemeProvider>
  )
}

export default Layout
