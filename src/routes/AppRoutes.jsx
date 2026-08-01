import { Routes, Route } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'
import DoctorsPage from '../pages/DoctorsPage'
import ServicesPage from '../pages/ServicesPage'
import DepartmentsPage from '../pages/DepartmentsPage'
import AppointmentPage from '../pages/AppointmentPage'
import BlogPage from '../pages/BlogPage'
import ContactPage from '../pages/ContactPage'
import NotFoundPage from '../pages/NotFoundPage'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/doctors" element={<DoctorsPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/departments" element={<DepartmentsPage />} />
      <Route path="/appointment" element={<AppointmentPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes
