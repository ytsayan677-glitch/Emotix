'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface TimelineStepProps {
  step: number
  title: string
  description: string
  icon: string
  delay: number
}

function TimelineStep({ step, title, description, icon, delay }: TimelineStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      className="relative"
    >
      <div className="flex gap-6 md:gap-8">
        {/* Timeline Dot and Line */}
        <div className="flex flex-col items-center">
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg md:text-xl shadow-glow-purple"
          >
            {step}
          </motion.div>
          {step < 3 && (
            <div className="w-1 h-24 md:h-32 bg-gradient-to-b from-primary-purple to-secondary-blue mt-2 opacity-30" />
          )}
        </div>

        {/* Content */}
        <div className="pb-12 md:pb-16 pt-2">
          <div className="text-3xl md:text-4xl mb-3">{icon}</div>
          <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white">{title}</h3>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function HowItWorksSection() {
  const steps = [
    {
      step: 1,
      title: 'Tell Us How You Feel',
      description: 'Share your current mood and emotions in natural language. Whether you&apos;re stressed, excited, bored, or anything in between, EmotiX understands.',
      icon: '💭',
    },
    {
      step: 2,
      title: 'AI Analyzes Your Emotions',
      description: 'Our advanced AI engine processes your input, detecting emotions, context, and preferences with remarkable accuracy.',
      icon: '🧠',
    },
    {
      step: 3,
      title: 'Get Personalized Recommendations',
      description: 'Receive curated recommendations across games, movies, anime, music, travel, books, and activities tailored to your mood.',
      icon: '✨',
    },
  ]

  return (
    <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-balance">
            How EmotiX <span className="gradient-text">Works</span>
          </h2>
          <p className="text-lg text-gray-300">
            A seamless, intuitive three-step process to discover your next favorite experience
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line Background */}
          <div className="absolute left-6 md:left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-purple via-secondary-blue to-accent-orange opacity-30" />

          {/* Steps */}
          <div className="space-y-8 md:space-y-12">
            {steps.map((step, idx) => (
              <TimelineStep key={idx} {...step} delay={idx * 0.2} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 text-center"
        >
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-primary rounded-full text-white font-bold text-lg shadow-glow-purple hover:shadow-glow-blue transition-all duration-300 group">
            Start Your Journey Now
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
