import {
  FiActivity,
  FiHeart,
  FiShield,
  FiCpu,
  FiUsers,
  FiZap,
  FiSmile,
  FiCheckCircle,
  FiCrosshair,
  FiStar,
} from 'react-icons/fi'

export const services = [
  {
    title: 'General Medicine',
    description: 'Preventive care, health screenings, and expert treatment plans tailored to your lifestyle.',
    icon: FiActivity,
  },
  {
    title: 'Cardiology',
    description: 'Advanced heart diagnostics and recovery-focused care for chronic and acute conditions.',
    icon: FiHeart,
  },
  {
    title: 'Pediatrics',
    description: 'Gentle, evidence-based care for infants, children, and teens from routine visits to urgent concerns.',
    icon: FiUsers,
  },
  {
    title: 'Dermatology',
    description: 'Skin, hair, and nail care with personalized treatment for health and confidence.',
    icon: FiSmile,
  },
  {
    title: 'Gynecology',
    description: 'Comprehensive women’s health services including wellness visits and specialist support.',
    icon: FiShield,
  },
  {
    title: 'Orthopedics',
    description: 'Musculoskeletal care, surgical planning, and physical recovery for stronger movement.',
    icon: FiCrosshair,
  },
  {
    title: 'Neurology',
    description: 'Precision evaluations for neurological symptoms, stroke care, and long-term management.',
    icon: FiCpu,
  },
  {
    title: 'Dental Care',
    description: 'Routine and cosmetic dentistry delivered with comfort, clarity, and modern techniques.',
    icon: FiCheckCircle,
  },
  {
    title: 'Laboratory',
    description: 'Fast, accurate diagnostics supported by experienced technicians and streamlined results.',
    icon: FiCpu,
  },
  {
    title: 'Emergency Care',
    description: 'Rapid-response treatment for urgent needs with coordinated follow-up and compassionate support.',
    icon: FiZap,
  },
]

export const departments = [
  {
    title: 'Primary Care',
    description: 'A coordinated first-stop clinic experience for day-to-day wellness and preventive medical guidance.',
  },
  {
    title: "Women's Health",
    description: 'Specialized services focused on reproductive care, hormonal health, and ongoing wellness support.',
  },
  {
    title: 'Pediatric Wellness',
    description: 'A warm and reassuring space for children’s checkups, vaccines, and developmental care.',
  },
  {
    title: 'Cardiac Center',
    description: 'Advanced monitoring and rehabilitation pathways for heart health and long-term recovery.',
  },
]

export const doctors = [
  {
    name: 'Dr. Maya Chen',
    specialization: 'Internal Medicine',
    qualification: 'MD, FACP',
    experience: '15 years',
    availability: 'Available Today',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Dr. Daniel Brooks',
    specialization: 'Cardiology',
    qualification: 'MD, MPH',
    experience: '12 years',
    availability: 'Next Available: 2 PM',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Dr. Sofia Alvarez',
    specialization: 'Pediatrics',
    qualification: 'MD, FAAP',
    experience: '10 years',
    availability: 'Open Tomorrow',
    rating: '5.0',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=400&q=80',
  },
]

export const stats = [
  { value: 25, label: 'Years of trusted service', suffix: '+' },
  { value: 98, label: 'Patient satisfaction', suffix: '%' },
  { value: 20, label: 'Specialized clinics', suffix: '+' },
  { value: 24, label: 'Hour emergency support', suffix: '/7' },
]

export const testimonials = [
  {
    name: 'Jennifer L.',
    role: 'Cardiology patient',
    quote: 'The care felt personal from the first phone call. Every step was explained clearly and calmly.',
  },
  {
    name: 'Marcus T.',
    role: 'Pediatric care parent',
    quote: 'Our children feel comfortable and well cared for. The clinic always feels welcoming and organized.',
  },
  {
    name: 'Alicia P.',
    role: 'Wellness visit',
    quote: 'Excellent staff, thoughtful guidance, and a premium experience without the stress.',
  },
]

export const blogPosts = [
  {
    title: 'How to build a healthy routine that actually lasts',
    description: 'Simple habits that support energy, sleep, and stress resilience.',
    category: 'Wellness',
  },
  {
    title: 'When to seek medical care for persistent fatigue',
    description: 'Notice the warning signs and understand which symptoms deserve prompt attention.',
    category: 'Health Tips',
  },
  {
    title: 'Inside our new preventive screening program',
    description: 'Explore the early-detection tools our clinical team uses to support long-term health.',
    category: 'Clinic News',
  },
]

export const faqItems = [
  {
    question: 'How do I schedule a visit?',
    answer: 'You can book online through the appointment page or call our care team directly for same-day guidance.',
  },
  {
    question: 'Do you offer urgent appointments?',
    answer: 'Yes. Our urgent care team can help with same-day concerns and coordinate follow-up care when needed.',
  },
  {
    question: 'Can I request a specific doctor?',
    answer: 'Absolutely. We encourage patients to request their preferred specialist when available.',
  },
]

export const trustBadges = ['Board-certified clinicians', 'Same-day care options', 'Patient-first experience']
