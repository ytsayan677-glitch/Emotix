'use client'

import { motion } from 'framer-motion'
import { Star, ExternalLink } from 'lucide-react'
import Image from 'next/image'

interface Recommendation {
  type: string
  title: string
  description: string
  image: string
  rating: number
}

interface RecommendationsSectionProps {
  recommendations: Recommendation[]
}

export default function RecommendationsSection({ recommendations }: RecommendationsSectionProps) {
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
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
      <h3 className="text-3xl font-bold mb-8">Your Personalized Recommendations</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group cursor-pointer"
          >
            <div className="glass-morph rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-glow-purple">
              {/* Image Container */}
              <div className="relative h-48 md:h-56 overflow-hidden bg-dark-gray">
                <Image
                  src={rec.image}
                  alt={rec.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Type Badge */}
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-gradient-primary rounded-full text-white text-xs font-semibold shadow-glow-purple">
                    {rec.type}
                  </span>
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-dark-gray bg-opacity-80 backdrop-blur px-2 py-1 rounded-lg">
                  <Star className="w-4 h-4 text-accent-orange fill-accent-orange" />
                  <span className="text-white font-semibold text-sm">{rec.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-4 md:p-5 flex flex-col">
                <h4 className="text-xl md:text-2xl font-bold text-white mb-2 line-clamp-2">
                  {rec.title}
                </h4>
                <p className="text-gray-300 text-sm md:text-base flex-1 line-clamp-2">
                  {rec.description}
                </p>

                {/* Action Button */}
                <motion.button
                  whileHover={{ x: 4 }}
                  className="mt-4 inline-flex items-center gap-2 text-secondary-blue hover:text-accent-mint transition-colors font-semibold text-sm group"
                >
                  Learn More
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
