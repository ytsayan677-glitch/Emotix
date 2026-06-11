'use client'

import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import RecommendationsSection from '@/components/recommendations-grid'
import { motion } from 'framer-motion'
import { Sparkles, Send } from 'lucide-react'
import { useState } from 'react'
import { predictEmotion } from "@/lib/api"

interface MoodState {
  input: string
  isLoading: boolean
  showResults: boolean
  mood: string
  confidence: number

  games: string[]
  movies: string[]
  anime: string[]
  music: string[]
  travel: string[]
}


export default function DashboardPage() {
  const [state, setState] = useState<MoodState>({
  input: '',
  isLoading: false,
  showResults: false,
  mood: '',
  confidence: 0,

  games: [],
  movies: [],
  anime: [],
  music: [],
  travel: []
})

  const moodExamples = [
    'I am stressed about exams',
    'I feel bored at home',
    'I am excited for my trip',
    'I feel nostalgic today',
    'I am relaxed and chill'
  ]

  const handleMoodAnalysis = async () => {
  if (!state.input.trim()) return

  setState(prev => ({
    ...prev,
    isLoading: true
  }))

  try {

    const data = await predictEmotion(
      state.input
    )

    setState(prev => ({
      ...prev,

      isLoading: false,
      showResults: true,

      mood: data.emotion,

      confidence: 89.3,

      games: data.games || [],
      movies: data.movies || [],
      anime: data.anime || [],
      music: data.music || [],
      travel: data.travel || []
    }))

  } catch (error) {

    console.error(error)

    setState(prev => ({
      ...prev,
      isLoading: false
    }))
  }
}

  const handleQuickMood = (mood: string) => {
    setState(prev => ({ ...prev, input: mood }))
  }

  const recommendations = [
  {
    category: "games",
    icon: "🎮",
    color: "from-blue-500/20 to-purple-500/20",
    recommendations: state.games.map((item, index) => ({
      id: `g${index}`,
      title: item,
      description: "AI Recommended Game",
      rating: 4.5,
      category: "games",
    })),
  },

  {
    category: "movies",
    icon: "🎬",
    color: "from-red-500/20 to-pink-500/20",
    recommendations: state.movies.map((item, index) => ({
      id: `m${index}`,
      title: item,
      description: "AI Recommended Movie",
      rating: 4.5,
      category: "movies",
    })),
  },

  {
    category: "anime",
    icon: "🎌",
    color: "from-pink-500/20 to-purple-500/20",
    recommendations: state.anime.map((item, index) => ({
      id: `a${index}`,
      title: item,
      description: "AI Recommended Anime",
      rating: 4.5,
      category: "anime",
    })),
  },

  {
    category: "music",
    icon: "🎵",
    color: "from-green-500/20 to-blue-500/20",
    recommendations: state.music.map((item, index) => ({
      id: `mu${index}`,
      title: item,
      description: "AI Recommended Music",
      rating: 4.5,
      category: "music",
    })),
  },

  {
    category: "travel",
    icon: "✈️",
    color: "from-orange-500/20 to-yellow-500/20",
    recommendations: state.travel.map((item, index) => ({
      id: `t${index}`,
      title: item,
      description: "AI Recommended Destination",
      rating: 4.5,
      category: "travel",
    })),
  },
]

  return (
    <main className="w-full min-h-screen">
      <Navbar />
      
      <div className="pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!state.showResults ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8 mt-8"
            >
              {/* Title */}
              <div className="text-center space-y-3 mb-12">
                <h1 className="text-4xl md:text-5xl font-bold gradient-text text-balance">
                  How are you feeling today?
                </h1>
                <p className="text-white text-opacity-70 text-lg">
                  Tell us your mood and get personalized recommendations
                </p>
              </div>

              {/* Input Area */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass-morph rounded-2xl p-8 space-y-6"
              >
                <div className="space-y-3">
                  <label className="block text-white font-semibold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Your Current Mood
                  </label>
                  <textarea
                    value={state.input}
                    onChange={(e) => setState(prev => ({ ...prev, input: e.target.value }))}
                    placeholder="Type how you feel today..."
                    className="w-full h-32 bg-gradient-to-br from-purple-950 to-blue-950 border border-white border-opacity-30 rounded-xl px-4 py-3 text-white placeholder-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-all resize-none font-medium"
                  />
                </div>

                {/* Quick Examples */}
                <div className="space-y-2">
                  <p className="text-sm text-white text-opacity-60 font-medium">
                    Or try these examples:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {moodExamples.map((example, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleQuickMood(example)}
                        className="px-4 py-3 bg-gradient-to-br from-purple-900 to-blue-900 hover:from-purple-800 hover:to-blue-800 border border-purple-400 border-opacity-40 rounded-lg text-sm text-white font-medium transition-all text-left"
                      >
                        "{example}"
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Analyze Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleMoodAnalysis}
                  disabled={state.isLoading || !state.input.trim()}
                  type="button"
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer pointer-events-auto"
                >
                  {state.isLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Analyzing your mood...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Analyze Mood
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8 mt-8"
            >
              <RecommendationsSection
                mood={state.mood}
                confidence={state.confidence}
                categories={recommendations}
              />

              {/* Back Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setState(prev => ({ ...prev, showResults: false, input: '' }))}
                className="w-full py-3 bg-white bg-opacity-5 hover:bg-opacity-10 border border-white border-opacity-20 rounded-xl text-white font-semibold transition-all"
              >
                ← Analyze Another Mood
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
