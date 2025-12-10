'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/language-context'

export function PricingSection() {
  const { t, language } = useLanguage()

  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-[#0A0A0A]">
      {/* Decorative gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4A853]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t.pricing.headline}
          </h2>
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto">
            {t.pricing.subheadline}
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {t.pricing.plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {/* Popular Badge */}
              {plan.popular && plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-flex px-4 py-1 rounded-full bg-[#D4A853] text-[#0A0A0A] text-sm font-semibold">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div
                className={`h-full rounded-2xl p-6 lg:p-8 border transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-b from-[#1A1A1A] to-[#0A0A0A] border-[#D4A853]/50 glow-gold-sm'
                    : 'bg-[#1A1A1A] border-white/10 hover:border-white/20'
                }`}
              >
                {/* Plan Name */}
                <h3 className="text-xl font-semibold text-white mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">
                    {language === 'de' ? '\u20AC' : '\u20AC'}{plan.price}
                  </span>
                  <span className="text-white/50 ml-1">{plan.period}</span>
                </div>

                {/* Description */}
                <p className="text-white/60 text-sm mb-6">
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <svg
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'text-[#D4A853]' : 'text-[#4CAF50]'
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-white/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 px-6 rounded-xl font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#D4A853] to-[#E5B75F] text-[#0A0A0A] hover:glow-gold'
                      : 'bg-[#2A2A2A] text-white hover:bg-[#3A3A3A]'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-white/50 text-sm mt-8"
        >
          {t.pricing.guarantee}
        </motion.p>
      </div>
    </section>
  )
}
