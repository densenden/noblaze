'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language-context'

export function FinalCTASection() {
  const { t } = useLanguage()

  return (
    <section className="relative py-24 sm:py-32 bg-[#0A0A0A] overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/50 to-transparent" />

      {/* Decorative orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-[#D4A853]/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 bg-[#00FFFF]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A853]/10 border border-[#D4A853]/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#D4A853] animate-pulse" />
          <span className="text-[#D4A853] text-sm font-medium">7 Tage kostenlos</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
        >
          {t.finalCta.headline}
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg sm:text-xl text-white/60 mb-10 max-w-2xl mx-auto"
        >
          {t.finalCta.subheadline}
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex btn-primary text-lg px-10 py-5 glow-gold"
          >
            {t.finalCta.cta}
          </motion.a>
        </motion.div>

        {/* App Store Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10"
        >
          <a
            href="#"
            className="inline-block opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Download on App Store"
          >
            <svg className="h-12 mx-auto" viewBox="0 0 120 40" fill="none">
              <rect width="120" height="40" rx="5" fill="#1A1A1A" stroke="#333" strokeWidth="1" />
              <text x="60" y="16" textAnchor="middle" fill="#888" fontSize="7">Download on the</text>
              <text x="60" y="28" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">App Store</text>
            </svg>
          </a>
        </motion.div>

        {/* QR Code placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-8 hidden sm:block"
        >
          <div className="inline-flex flex-col items-center gap-3">
            <div className="w-24 h-24 bg-white rounded-lg p-2">
              <div className="w-full h-full bg-[#1A1A1A] rounded flex items-center justify-center">
                <span className="text-white/30 text-xs">QR Code</span>
              </div>
            </div>
            <span className="text-white/40 text-sm">Scan to download</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
