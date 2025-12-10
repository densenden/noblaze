'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/language-context'
import Link from 'next/link'

export function Header() {
  const { language, toggleLanguage, t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#E5B75F] flex items-center justify-center">
              <span className="text-[#0A0A0A] font-bold text-lg sm:text-xl">N</span>
            </div>
            <span className="text-white font-semibold text-lg sm:text-xl">NoBlaze</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-white/70 hover:text-white transition-colors">
              {t.nav.features}
            </a>
            <a href="#pricing" className="text-white/70 hover:text-white transition-colors">
              {t.nav.pricing}
            </a>
            <a href="#faq" className="text-white/70 hover:text-white transition-colors">
              {t.nav.faq}
            </a>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 hover:border-[#D4A853] transition-colors text-sm"
              aria-label="Toggle language"
            >
              <span className={language === 'de' ? 'text-[#D4A853]' : 'text-white/50'}>DE</span>
              <span className="text-white/30">/</span>
              <span className={language === 'en' ? 'text-[#D4A853]' : 'text-white/50'}>EN</span>
            </button>

            {/* CTA Button - Desktop */}
            <a
              href="#pricing"
              className="hidden sm:inline-flex btn-primary text-sm"
            >
              {t.nav.download}
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-white"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/10 bg-[#0A0A0A]/95 backdrop-blur-md"
            >
              <div className="py-4 space-y-3">
                <a
                  href="#features"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 text-white/70 hover:text-white transition-colors"
                >
                  {t.nav.features}
                </a>
                <a
                  href="#pricing"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 text-white/70 hover:text-white transition-colors"
                >
                  {t.nav.pricing}
                </a>
                <a
                  href="#faq"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 text-white/70 hover:text-white transition-colors"
                >
                  {t.nav.faq}
                </a>
                <div className="px-4 pt-2">
                  <a
                    href="#pricing"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center btn-primary"
                  >
                    {t.nav.download}
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
