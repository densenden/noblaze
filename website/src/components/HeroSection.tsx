'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language-context'

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      {/* Scan line overlay */}
      <div className="absolute inset-0 scan-lines opacity-30" />

      {/* Gradient orbs for visual interest */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4A853]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#E94560]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A853]/10 border border-[#D4A853]/30 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4A853] animate-pulse" />
              <span className="text-[#D4A853] text-sm font-medium">{t.hero.badge}</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              <span className="text-glow-gold">{t.hero.headline}</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-xl mx-auto lg:mx-0">
              {t.hero.subheadline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.a
                href="#pricing"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary text-lg px-8 py-4 glow-gold-sm"
              >
                {t.hero.cta}
              </motion.a>
              <motion.a
                href="#solution"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary text-lg px-8 py-4"
              >
                {t.hero.ctaSecondary}
              </motion.a>
            </div>

            {/* App Store Badges (placeholder) */}
            <div className="flex gap-4 mt-8 justify-center lg:justify-start">
              <a
                href="#"
                className="inline-block opacity-80 hover:opacity-100 transition-opacity"
                aria-label="Download on App Store"
              >
                <svg className="h-10 sm:h-12" viewBox="0 0 120 40" fill="none">
                  <rect width="120" height="40" rx="5" fill="#1A1A1A" />
                  <text x="60" y="16" textAnchor="middle" fill="#888" fontSize="7">Download on the</text>
                  <text x="60" y="28" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">App Store</text>
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Phone Frame */}
            <div className="relative w-64 sm:w-72 lg:w-80">
              {/* Glow effect behind phone */}
              <div className="absolute -inset-4 bg-gradient-to-b from-[#D4A853]/20 to-transparent rounded-3xl blur-2xl" />

              {/* Phone device */}
              <div className="relative bg-[#1A1A1A] rounded-[3rem] p-3 border border-white/10">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#0A0A0A] rounded-b-2xl z-10" />

                {/* Screen */}
                <div className="relative bg-[#0A0A0A] rounded-[2.5rem] overflow-hidden aspect-[9/19.5]">
                  {/* App UI Preview */}
                  <div className="h-full p-4 pt-10 flex flex-col">
                    {/* Status bar placeholder */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-white/50 text-xs">9:41</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-2 bg-white/30 rounded-sm" />
                        <div className="w-4 h-2 bg-white/30 rounded-sm" />
                        <div className="w-6 h-3 bg-[#4CAF50] rounded-sm" />
                      </div>
                    </div>

                    {/* Greeting */}
                    <div className="mb-4">
                      <p className="text-white/50 text-sm">Hi there</p>
                      <p className="text-white text-xs mt-1">Heute: Klar bleiben</p>
                    </div>

                    {/* SOS Button */}
                    <div className="bg-gradient-to-br from-[#D4A853] to-[#E5B75F] rounded-2xl p-4 mb-4">
                      <p className="text-[#0A0A0A] font-semibold text-sm text-center">
                        Ich habe gerade Lust zu kiffen
                      </p>
                    </div>

                    {/* Quick Access Cards */}
                    <div className="space-y-2 flex-1">
                      <div className="bg-[#1A1A1A] rounded-xl p-3 border border-white/10">
                        <p className="text-white text-xs font-medium">3-Minuten Reset</p>
                        <p className="text-white/50 text-[10px]">Kurzer Atem-Reset</p>
                      </div>
                      <div className="bg-[#1A1A1A] rounded-xl p-3 border border-white/10">
                        <p className="text-white text-xs font-medium">10-Minuten Fokus</p>
                        <p className="text-white/50 text-[10px]">Klarheit und Energie</p>
                      </div>
                    </div>

                    {/* Bottom nav placeholder */}
                    <div className="flex justify-around pt-4 border-t border-white/10">
                      <div className="w-6 h-6 rounded-full bg-[#D4A853]" />
                      <div className="w-6 h-6 rounded-full bg-white/20" />
                      <div className="w-6 h-6 rounded-full bg-white/20" />
                      <div className="w-6 h-6 rounded-full bg-white/20" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
