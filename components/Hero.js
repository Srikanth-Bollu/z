'use client'
import { motion } from 'framer-motion'
import { useLanguage } from './LanguageContext'
import { useState, useEffect } from 'react'

export default function Hero() {
  const { language } = useLanguage()
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const electionDate = new Date('2025-12-11T00:00:00')

    const timer = setInterval(() => {
      const now = new Date()
      const difference = electionDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const content = {
    en: {
      badge: "Vote for Development",
      title: "Sarpanch Election 2025",
      subtitle: "Empowering our village with vision, integrity, and dedication. Your vote is your voice.",
      voteDate: "Election Date: 11th December",
      days: "Days",
      hours: "Hours",
      mins: "Mins",
      secs: "Secs"
    },
    te: {
      badge: "అభివృద్ధికి ఓటు వేయండి",
      title: "సర్పంచ్ ఎన్నికలు 2025",
      subtitle: "గ్రామానికి అభివృద్ధి, ఐక్యత, పారదర్శకత – మీ ఓటుతో ప్రారంభించండి!",
      voteDate: "ఎన్నికల తేదీ: డిసెంబర్ 11",
      days: "రోజులు",
      hours: "గంటలు",
      mins: "నిమిషాలు",
      secs: "సెకన్లు"
    }
  }

  const t = content[language]

  return (
    <section id="hero" className="hero-section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="hero-badge"
      >
        {t.badge}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hero-title"
      >
        {t.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="hero-subtitle"
      >
        {t.subtitle}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{ marginTop: '2rem', fontWeight: 'bold', color: '#166534', fontSize: '1.2rem' }}
      >
        {t.voteDate}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="countdown-container"
      >
        <div className="countdown-item">
          <span className="countdown-val">{timeLeft.days}</span>
          <span className="countdown-label">{t.days}</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-val">{timeLeft.hours}</span>
          <span className="countdown-label">{t.hours}</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-val">{timeLeft.minutes}</span>
          <span className="countdown-label">{t.mins}</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-val">{timeLeft.seconds}</span>
          <span className="countdown-label">{t.secs}</span>
        </div>
      </motion.div>
    </section>
  )
}