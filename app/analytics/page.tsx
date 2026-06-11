'use client'

import { motion } from 'framer-motion'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { Sparkles } from 'lucide-react'

export default function Analytics() {
  const moodHistory = [
    { date: 'Mon', mood: 'Happy', score: 8 },
    { date: 'Tue', mood: 'Neutral', score: 6 },
    { date: 'Wed', mood: 'Excited', score: 9 },
    { date: 'Thu', mood: 'Stressed', score: 4 },
    { date: 'Fri', mood: 'Happy', score: 8 },
    { date: 'Sat', mood: 'Relaxed', score: 7 },
    { date: 'Sun', mood: 'Excited', score: 9 },
  ]

  const moodDistribution = [
    { name: 'Happy', value: 28, color: '#00f5a0' },
    { name: 'Excited', value: 22, color: '#00d9ff' },
    { name: 'Relaxed', value: 20, color: '#c77dff' },
    { name: 'Neutral', value: 18, color: '#ff9500' },
    { name: 'Stressed', value: 12, color: '#FF6B6B' },
  ]

  const moodMetrics = [
    { label: 'Total Moods Analyzed', value: '127', icon: '📊' },
    { label: 'Avg Happiness Score', value: '7.2', icon: '😊' },
    { label: 'Most Common Mood', value: 'Happy', icon: '🎉' },
    { label: 'Recommendations Made', value: '856', icon: '✨' },
  ]

  const insights = [
    '📈 You&apos;re 23% happier on weekends compared to weekdays',
    '🎮 Your favorite category is Games (32% of recommendations)',
    '🎵 Music recommendations increased by 45% this week',
    '🌍 Travel ideas spike when you&apos;re excited or stressed',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <main className="w-full min-h-screen">
      <Navbar />

      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-4 text-balance">
              Your Mood <span className="gradient-text">Analytics</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl">
              Deep insights into your emotional patterns and recommendations
            </p>
          </motion.div>

          {/* Key Metrics */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {moodMetrics.map((metric, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="glass-morph rounded-2xl p-6 md:p-8"
              >
                <div className="text-4xl mb-3">{metric.icon}</div>
                <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
                <p className="text-3xl md:text-4xl font-bold gradient-text">{metric.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Mood Trend Chart */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -8 }}
              className="lg:col-span-2 glass rounded-2xl p-6 md:p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-white">Weekly Mood Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={moodHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" domain={[0, 10]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(10, 14, 39, 0.95)',
                      border: '1px solid rgba(157, 78, 221, 0.5)',
                      borderRadius: '12px',
                    }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#c77dff"
                    strokeWidth={3}
                    dot={{ fill: '#9d4edd', r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Mood Distribution */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -8 }}
              className="glass-morph rounded-2xl p-6 md:p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-white">Mood Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={moodDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {moodDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {moodDistribution.map((mood, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: mood.color }} />
                    <span className="text-gray-300">{mood.name}: {mood.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Recommendations by Category */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -8 }}
            className="glass-morph rounded-2xl p-6 md:p-8 mb-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-white">Recommendations by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { name: 'Games', count: 156 },
                  { name: 'Movies', count: 132 },
                  { name: 'Anime', count: 128 },
                  { name: 'Music', count: 145 },
                  { name: 'Travel', count: 98 },
                  { name: 'Books', count: 115 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 14, 39, 0.95)',
                    border: '1px solid rgba(0, 217, 255, 0.5)',
                    borderRadius: '12px',
                  }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="count" fill="#00d9ff" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* AI Insights */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -8 }}
            className="glass-morph rounded-2xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-primary-purple-glow" />
              <h3 className="text-2xl font-bold text-white">AI Insights</h3>
            </div>
            <div className="space-y-4">
              {insights.map((insight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 + 0.5 }}
                  className="flex items-start gap-4 p-4 bg-dark-gray bg-opacity-50 rounded-lg border border-white border-opacity-5 hover:border-opacity-20 transition-all"
                >
                  <span className="text-2xl flex-shrink-0">{insight.split(' ')[0]}</span>
                  <p className="text-gray-300">{insight.slice(2)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
