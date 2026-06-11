'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Volume2 } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  const floatingEmojis = ['🎮', '🎬', '🎌', '🎵', '✈️', '📚', '😊', '🌟']

  const floatVariants = {
    float: {
      y: [0, -25, 0],
      rotate: [0, 8, -8, 0],
      x: [0, 15, -15, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  const pulseVariants = {
    pulse: {
      scale: [1, 1.3, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  const orbitVariants = {
    orbit: (idx: number) => ({
      rotate: [0, 360],
      transition: {
        duration: 20 + idx * 2,
        repeat: Infinity,
        ease: 'linear',
      },
    }),
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-600 to-blue-600 opacity-20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/3 -left-40 w-80 h-80 bg-gradient-to-br from-blue-600 to-pink-600 opacity-15 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-72 h-72 bg-gradient-to-br from-orange-500 to-pink-600 opacity-10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.1, 0.25, 0.1],
        }}
        transition={{ duration: 12, repeat: Infinity, delay: 2 }}
      />

      <motion.div
        className="relative z-10 max-w-6xl w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div className="space-y-8">
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 text-sm md:text-base text-purple-400 font-semibold w-fit"
            >
              <Sparkles className="w-5 h-5" />
              AI-Powered Mood Discovery
            </motion.div>

            {/* Main Title */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-balance leading-tight">
                <span className="text-white">Turn</span>
                <br />
                <span className="gradient-text">Emotions Into</span>
                <br />
                <span className="text-white">Experiences</span>
              </h1>
              <p className="text-lg md:text-xl text-white text-opacity-75 max-w-lg leading-relaxed">
                EmotiX understands your mood and recommends the perfect games, anime, movies, music, travel destinations, and books—all tailored just for you.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4 relative z-20"
            >
              <Link href="/dashboard" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-5 h-5" />
                  Start Exploring
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <motion.button
                onClick={() => alert('Demo video coming soon!')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-500/30 to-blue-500/30 border-2 border-white border-opacity-40 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 hover:from-purple-500/50 hover:to-blue-500/50 hover:border-opacity-60 transition-all cursor-pointer active:scale-95"
              >
                <Volume2 className="w-5 h-5" />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-white border-opacity-10"
            >
              {[
                { value: '10K+', label: 'Happy Users' },
                { value: '500+', label: 'Recommendations' },
                { value: '98%', label: 'Match Rate' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-white text-opacity-60 mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Interactive Visualization */}
          <motion.div
            variants={itemVariants}
            className="relative h-full min-h-96 lg:min-h-screen flex items-center justify-center"
          >
            {/* Animated Background Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="absolute w-80 h-80 md:w-96 md:h-96 rounded-full border border-purple-500 border-opacity-20" />
              <div className="absolute w-96 h-96 md:w-[28rem] md:h-[28rem] rounded-full border border-blue-500 border-opacity-10" />
            </motion.div>

            {/* Central Circular Logo */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 flex items-center justify-center z-20"
            >
              <motion.div
                whileHover={{ scale: 1.15 }}
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden ring-2 ring-purple-500 ring-opacity-60 shadow-2xl shadow-purple-600/50 cursor-pointer"
              >
                <Image
                  src="/logo-circle.png"
                  alt="EmotiX Logo"
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Glow effect */}
                <motion.div
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 opacity-20 rounded-full"
                />
              </motion.div>
            </motion.div>

            {/* Floating Emojis in Large Circular Orbit Around Logo */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {floatingEmojis.map((emoji, idx) => {
                const angle = (idx / floatingEmojis.length) * Math.PI * 2
                const radius = 280
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius

                return (
                  <motion.div
                    key={idx}
                    className="absolute text-5xl md:text-6xl cursor-pointer select-none pointer-events-auto"
                    animate={{
                      x: [x, x + Math.cos(angle + Math.PI / 4) * 50, x],
                      y: [y, y + Math.sin(angle + Math.PI / 4) * 50, y],
                      scale: [0.7, 1.6, 0.7],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 10 + idx * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.25,
                    }}
                  >
                    <motion.span
                      animate={{ 
                        rotate: [0, 360],
                        textShadow: [
                          '0 0 0px rgba(168,85,247,0)',
                          '0 0 35px rgba(168,85,247,1), 0 0 50px rgba(99,102,241,0.8)',
                          '0 0 0px rgba(168,85,247,0)'
                        ]
                      }}
                      transition={{
                        duration: 6 + idx * 0.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="inline-block hover:scale-200 transition-transform duration-300 filter drop-shadow-2xl"
                    >
                      {emoji}
                    </motion.span>
                  </motion.div>
                )
              })}
            </div>

            {/* Floating Particles */}
            {[...Array(5)].map((_, idx) => (
              <motion.div
                key={`particle-${idx}`}
                className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-60"
                animate={{
                  x: [0, Math.random() * 200 - 100, 0],
                  y: [0, Math.random() * 200 - 100, 0],
                }}
                transition={{
                  duration: 8 + idx * 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  left: `${30 + idx * 10}%`,
                  top: `${20 + idx * 15}%`,
                }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
