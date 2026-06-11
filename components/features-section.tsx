'use client'

import { motion } from 'framer-motion'
import { Gamepad2, Film, Compass, Music, Plane, BookOpen } from 'lucide-react'

interface FeatureCardProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  delay: number
}

function FeatureCard({ icon: Icon, title, description, delay }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-morph p-6 md:p-8 rounded-2xl group cursor-pointer"
    >
      <motion.div
        whileHover={{ scale: 1.2, rotate: 10 }}
        className="w-12 h-12 md:w-14 md:h-14 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:shadow-glow-purple transition-shadow"
      >
        <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
      </motion.div>
      <h3 className="text-xl md:text-2xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-gray-300 text-sm md:text-base leading-relaxed">{description}</p>
    </motion.div>
  )
}

export default function FeaturesSection() {
  const features = [
    {
      icon: Gamepad2,
      title: '🎮 Games',
      description: 'Discover games that match your current mood and playstyle perfectly.',
    },
    {
      icon: Film,
      title: '🎬 Movies',
      description: 'Get movie recommendations tailored to your emotional state.',
    },
    {
      icon: Compass,
      title: '🎌 Anime',
      description: 'Explore anime series that resonate with your feelings today.',
    },
    {
      icon: Music,
      title: '🎵 Music',
      description: 'Find the perfect soundtrack for your current mood.',
    },
    {
      icon: Plane,
      title: '✈️ Travel',
      description: 'Discover destinations that suit your travel vibe and mood.',
    },
    {
      icon: BookOpen,
      title: '📚 Books',
      description: 'Find stories that match your emotional journey.',
    },
  ]

  return (
    <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-balance">
            Your Mood, <span className="gradient-text">Your Way</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            EmotiX delivers personalized recommendations across all your favorite content categories
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} delay={idx * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
