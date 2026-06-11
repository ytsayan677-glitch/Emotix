'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Star, ChevronRight, Music, Gamepad2, Film, Plane, Book, Zap } from 'lucide-react'

interface Recommendation {
  id: string
  title: string
  description: string
  rating: number
  category: string
  image?: string
  badge?: string
  link?: string
}

interface RecommendationCategory {
  category: string
  icon: React.ReactNode
  color: string
  recommendations: Recommendation[]
}

interface RecommendationsSectionProps {
  mood: string
  confidence: number
  categories: RecommendationCategory[]
}

const categoryIcons = {
  games: <Gamepad2 className="w-5 h-5" />,
  movies: <Film className="w-5 h-5" />,
  anime: <Film className="w-5 h-5" />,
  music: <Music className="w-5 h-5" />,
  travel: <Plane className="w-5 h-5" />,
  books: <Book className="w-5 h-5" />,
}

const categoryColors = {
  games: 'from-blue-500/20 to-purple-500/20',
  movies: 'from-red-500/20 to-pink-500/20',
  anime: 'from-pink-500/20 to-purple-500/20',
  music: 'from-green-500/20 to-blue-500/20',
  travel: 'from-orange-500/20 to-yellow-500/20',
  books: 'from-indigo-500/20 to-blue-500/20',
}

export default function RecommendationsSection({
  mood,
  confidence,
  categories,
}: RecommendationsSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full space-y-8"
    >
      {/* Mood Header */}
      <div className="glass-morph rounded-2xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
              Your Mood: {mood}
            </h2>
            <p className="text-white text-opacity-70">
              Based on your emotional state, here are personalized recommendations
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold gradient-text">
              {Math.round(confidence)}%
            </div>
            <p className="text-sm text-white text-opacity-60">Confidence</p>
          </div>
        </div>
        <div className="w-full bg-white bg-opacity-10 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
          />
        </div>
      </div>

      {/* Recommendations by Category */}
      <div className="space-y-6">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="space-y-4"
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2.5 rounded-lg bg-gradient-to-br ${categoryColors[cat.category as keyof typeof categoryColors] || 'from-blue-500/20 to-purple-500/20'}`}>
                {categoryIcons[cat.category as keyof typeof categoryIcons] || <Zap className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white capitalize">
                  {cat.category} Recommendations
                </h3>
                <p className="text-sm text-white text-opacity-60">
                  {cat.recommendations.length} options tailored for you
                </p>
              </div>
            </div>

            {/* Horizontal Scroll Container */}
            <div className="relative">
              <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth">
                {cat.recommendations.map((rec, recIdx) => (
                  <motion.div
                    key={rec.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: recIdx * 0.05 }}
                    className="flex-shrink-0 w-72 snap-center group"
                  >
                    <div className="glass-morph rounded-xl overflow-hidden h-full hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300">
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
  <div className="text-6xl">
    {cat.category === "games" && "🎮"}
    {cat.category === "movies" && "🎬"}
    {cat.category === "anime" && "🎌"}
    {cat.category === "music" && "🎵"}
    {cat.category === "travel" && "✈️"}
  </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        
                        {/* Badge */}
                        {rec.badge && (
                          <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-pink-500 px-3 py-1 rounded-full text-xs font-bold text-white">
                            {rec.badge}
                          </div>
                        )}

                        {/* Title Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h4 className="font-bold text-white text-lg line-clamp-2 mb-1">
                            {rec.title}
                          </h4>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 space-y-3">
                        <p className="text-sm text-white text-opacity-75">
  AI personalized recommendation based on your mood.
</p>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mb-3">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.round(rec.rating)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-white text-opacity-20'
                              }`}
                            />
                          ))}
                          <span className="text-xs text-white text-opacity-60 ml-1">
                            4.5/5
                          </span>
                        </div>

                        {/* CTA Button */}
                        <motion.button
                          onClick={() => alert(`Explore ${rec.title}!`)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full py-2 px-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
                        >
                          Explore
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Scroll Indicator */}
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <div className="w-12 h-32 bg-gradient-to-l from-black/20 to-transparent rounded-lg" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
