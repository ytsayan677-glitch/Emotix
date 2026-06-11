'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-dark-gray bg-opacity-30 border-b border-white border-opacity-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.15, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-purple-500 ring-opacity-50 shadow-lg hover:shadow-purple-500/50 transition-shadow"
            >
              <Image
                src="/logo.png"
                alt="EmotiX Logo"
                width={48}
                height={48}
                className="w-full h-full object-cover"
                priority
              />
            </motion.div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg gradient-text block">
                EmotiX
              </span>
              <span className="text-xs text-white text-opacity-50">
                Turn Emotions into Experiences
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-white text-opacity-70 hover:text-opacity-100 transition-all duration-300"
            >
              Home
            </Link>
            <Link
              href="/dashboard"
              className="text-white text-opacity-70 hover:text-opacity-100 transition-all duration-300"
            >
              Dashboard
            </Link>
            <Link
              href="/analytics"
              className="text-white text-opacity-70 hover:text-opacity-100 transition-all duration-300"
            >
              Analytics
            </Link>
          </div>

          {/* CTA Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/dashboard"
              className="hidden sm:flex items-center gap-2 px-6 py-2 bg-gradient-primary rounded-full text-white font-semibold shadow-glow-purple hover:shadow-glow-blue transition-all duration-300"
            >
              <Sparkles className="w-4 h-4" />
              Get Started
            </Link>
          </motion.div>
        </div>
      </div>
    </nav>
  )
}
