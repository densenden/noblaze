/**
 * NoBlaze Landing Page Translations
 * Bilingual content for DE/EN
 */

export type Language = 'de' | 'en'

export const translations = {
  de: {
    // Meta
    meta: {
      title: 'NoBlaze - Mit Cannabis aufhoren, Klarheit finden | 7 Tage kostenlos',
      description: 'NoBlaze hilft dir, mit dem Kiffen aufzuhoren. Atemubungen, Yoga und geführte Sessions fur den Moment, wenn das Verlangen kommt. Jetzt 7 Tage kostenlos testen.',
      keywords: 'cannabis aufhoren, weed aufhoren, kiffen aufhoren, craving hilfe, atemubungen, yoga app, sucht app',
    },

    // Navigation
    nav: {
      features: 'Features',
      pricing: 'Preise',
      faq: 'FAQ',
      download: 'Download',
    },

    // Hero Section
    hero: {
      headline: 'Klar im Kopf. Frei im Leben.',
      subheadline: 'Die App fur Menschen, die mit Cannabis aufhoren wollen. Kein Moralgelaber - nur echte Alternativen im Moment des Verlangens.',
      cta: 'Kostenlos starten',
      ctaSecondary: 'Mehr erfahren',
      badge: '7 Tage kostenlos testen',
    },

    // Problem Section
    problem: {
      headline: 'Du willst aufhoren. Aber in dem Moment...',
      subheadline: 'Das Craving kommt - und plotzlich sind alle guten Vorsatze weg.',
      points: [
        {
          title: 'Das Verlangen kommt',
          description: 'Und in dem Moment ist alles andere egal. Du weisst, was du willst.',
        },
        {
          title: 'Du hast es schon oft versucht',
          description: 'Aufhoren, reduzieren, nur am Wochenende. Aber irgendwie klappt es nie lange.',
        },
        {
          title: 'Es fehlt eine echte Alternative',
          description: 'Wenn das Verlangen kommt, brauchst du etwas, das sofort hilft - nicht irgendwann.',
        },
      ],
    },

    // Solution Section
    solution: {
      headline: 'NoBlaze gibt dir bessere Optionen',
      subheadline: 'In den kritischen Momenten eine Alternative in unter 10 Sekunden.',
      features: [
        {
          title: 'SOS-Button',
          description: 'Ein Tap und du bekommst sofort passende Ubungen fur deinen Moment.',
        },
        {
          title: 'Gefuhrte Sessions',
          description: 'Yoga, Atemubungen und Mindset-Tools - von 3 bis 20 Minuten.',
        },
        {
          title: 'Breathwork-Animation',
          description: 'Visuelle Atemubungen, die dich sofort runterholen.',
        },
      ],
    },

    // How It Works
    howItWorks: {
      headline: 'So funktioniert es',
      subheadline: 'Von Craving zur Klarheit in 3 Schritten',
      steps: [
        {
          number: '1',
          title: 'Drücke den SOS-Button',
          description: 'Wenn das Verlangen kommt, offnest du die App und drückst einen Button.',
        },
        {
          number: '2',
          title: 'Wahle deine Stimmung',
          description: 'Wie fühlst du dich gerade? Gestresst, gelangweilt, traurig? Wie viel Zeit hast du?',
        },
        {
          number: '3',
          title: 'Starte deine Alternative',
          description: 'Bekomme 3 passende Sessions vorgeschlagen und starte sofort.',
        },
      ],
    },

    // Features Grid
    features: {
      headline: 'Alles, was du brauchst',
      subheadline: 'Tools fur jeden Moment',
      items: [
        {
          title: 'Atemubungen',
          description: 'Box Breathing, 4-7-8 und mehr - mit visueller Animation.',
        },
        {
          title: 'Yoga & Movement',
          description: 'Kurze Flows von 3-20 Minuten fur Energie oder Entspannung.',
        },
        {
          title: 'Mindset & Psychologie',
          description: 'Verstehe, was in deinem Kopf passiert und wie du es anderst.',
        },
        {
          title: 'Schlaf-Routinen',
          description: 'Abendrituale fur besseren Schlaf ohne Joint.',
        },
        {
          title: 'Sanftes Tracking',
          description: 'Stimmung und Verlangen tracken - ohne Druck oder Shame.',
        },
        {
          title: 'Deutsch & Englisch',
          description: 'Alle Inhalte komplett in beiden Sprachen verfugbar.',
        },
      ],
    },

    // Pricing Section
    pricing: {
      headline: '7 Tage kostenlos testen',
      subheadline: 'Kein Risiko. Jederzeit kundbar.',
      plans: [
        {
          name: 'Free Trial',
          price: '0',
          period: '7 Tage',
          description: 'Voller Zugang zu allen Features',
          features: [
            'SOS-Button & alle Sessions',
            'Breathwork-Animation',
            'Stimmungs-Tracking',
            'Beide Sprachen',
          ],
          cta: 'Kostenlos starten',
          popular: false,
        },
        {
          name: 'Monatlich',
          price: '3,99',
          period: '/Monat',
          description: 'Flexibel und kundbar',
          features: [
            'Alles aus Free Trial',
            'Unbegrenzte Sessions',
            'Fortschritts-Statistiken',
            'Offline-Downloads',
          ],
          cta: 'Plan wahlen',
          popular: false,
        },
        {
          name: 'Jahrlich',
          price: '39',
          period: '/Jahr',
          description: 'Spare 18% gegenuber monatlich',
          features: [
            'Alles aus Monatlich',
            '18% Ersparnis',
            'Prioritats-Support',
            'Neue Features zuerst',
          ],
          cta: 'Beste Wahl',
          popular: true,
          badge: 'Beliebt',
        },
      ],
      guarantee: 'Keine automatische Verlangerung nach der Testphase. Du entscheidest.',
    },

    // FAQ Section
    faq: {
      headline: 'Haufig gestellte Fragen',
      items: [
        {
          question: 'Ist NoBlaze eine Therapie-App?',
          answer: 'Nein, NoBlaze ist keine Therapie und ersetzt keine professionelle Behandlung. Die App bietet Tools und Techniken fur den Umgang mit Cravings, ist aber als Erganzung gedacht - nicht als Ersatz fur medizinische oder therapeutische Hilfe.',
        },
        {
          question: 'Fur wen ist NoBlaze geeignet?',
          answer: 'NoBlaze ist fur Menschen, die ihren Cannabis-Konsum reduzieren oder ganz aufhoren mochten. Ob du gerade erst anfangst oder schon mehrere Versuche hinter dir hast - die App gibt dir praktische Tools fur die schwierigen Momente.',
        },
        {
          question: 'Was passiert nach den 7 Tagen Testphase?',
          answer: 'Nach der Testphase endet der Zugang automatisch - ohne dass du etwas tun musst. Es gibt keine versteckten Kosten oder automatische Verlangerung. Wenn du weitermachen mochtest, kannst du ein Abo wahlen.',
        },
        {
          question: 'Kann ich die App auch offline nutzen?',
          answer: 'Mit einem aktiven Abo kannst du Sessions herunterladen und offline nutzen. Die Breathwork-Animation funktioniert immer - auch ohne Internet.',
        },
        {
          question: 'Welche Sessions gibt es?',
          answer: 'Die App enthalt Atemubungen, kurze Yoga-Flows, Mindset-Sessions, Schlaf-Routinen und kreative Ubungen. Alle Inhalte sind in Deutsch und Englisch verfugbar und zwischen 3 und 20 Minuten lang.',
        },
        {
          question: 'Werden meine Daten geteilt?',
          answer: 'Nein. Deine Daten gehoren dir. Wir verkaufen keine Nutzerdaten an Dritte. Mehr dazu in unserer Datenschutzerklarung.',
        },
      ],
    },

    // Final CTA
    finalCta: {
      headline: 'Bereit fur Klarheit?',
      subheadline: 'Starte jetzt deine 7-tagige Testphase. Kostenlos und unverbindlich.',
      cta: 'Jetzt kostenlos starten',
    },

    // Footer
    footer: {
      tagline: 'Klar im Kopf. Frei im Leben.',
      links: {
        privacy: 'Datenschutz',
        terms: 'AGB',
        impressum: 'Impressum',
        contact: 'Kontakt',
      },
      copyright: '2024 NoBlaze. Ein Produkt von Studio Sen.',
    },
  },

  en: {
    // Meta
    meta: {
      title: 'NoBlaze - Quit Cannabis, Find Clarity | Free 7-Day Trial',
      description: 'NoBlaze helps you quit weed. Breathing exercises, yoga and guided sessions for the moment when cravings hit. Try 7 days free.',
      keywords: 'quit cannabis, quit weed, stop smoking weed, craving help, breathing exercises, yoga app, addiction app',
    },

    // Navigation
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      faq: 'FAQ',
      download: 'Download',
    },

    // Hero Section
    hero: {
      headline: 'Clear Mind. Free Life.',
      subheadline: 'The app for people who want to quit cannabis. No lectures - just real alternatives when the craving hits.',
      cta: 'Start Free',
      ctaSecondary: 'Learn More',
      badge: '7-Day Free Trial',
    },

    // Problem Section
    problem: {
      headline: 'You want to quit. But in that moment...',
      subheadline: 'The craving hits - and suddenly all your good intentions disappear.',
      points: [
        {
          title: 'The craving hits',
          description: 'And in that moment, nothing else matters. You know what you want.',
        },
        {
          title: "You've tried before",
          description: 'Quitting, cutting back, weekends only. But somehow it never sticks.',
        },
        {
          title: 'You need a real alternative',
          description: 'When the craving comes, you need something that helps now - not later.',
        },
      ],
    },

    // Solution Section
    solution: {
      headline: 'NoBlaze gives you better options',
      subheadline: 'An alternative in under 10 seconds when it matters most.',
      features: [
        {
          title: 'SOS Button',
          description: 'One tap and you get exercises matched to your moment.',
        },
        {
          title: 'Guided Sessions',
          description: 'Yoga, breathing exercises and mindset tools - from 3 to 20 minutes.',
        },
        {
          title: 'Breathwork Animation',
          description: 'Visual breathing exercises that bring you back to calm.',
        },
      ],
    },

    // How It Works
    howItWorks: {
      headline: 'How It Works',
      subheadline: 'From craving to clarity in 3 steps',
      steps: [
        {
          number: '1',
          title: 'Press the SOS Button',
          description: 'When the craving hits, open the app and press one button.',
        },
        {
          number: '2',
          title: 'Select your mood',
          description: 'How are you feeling? Stressed, bored, sad? How much time do you have?',
        },
        {
          number: '3',
          title: 'Start your alternative',
          description: 'Get 3 matching sessions suggested and start immediately.',
        },
      ],
    },

    // Features Grid
    features: {
      headline: 'Everything You Need',
      subheadline: 'Tools for every moment',
      items: [
        {
          title: 'Breathing Exercises',
          description: 'Box Breathing, 4-7-8 and more - with visual animation.',
        },
        {
          title: 'Yoga & Movement',
          description: 'Short flows from 3-20 minutes for energy or relaxation.',
        },
        {
          title: 'Mindset & Psychology',
          description: 'Understand what happens in your mind and how to change it.',
        },
        {
          title: 'Sleep Routines',
          description: 'Evening rituals for better sleep without weed.',
        },
        {
          title: 'Gentle Tracking',
          description: 'Track mood and cravings - without pressure or shame.',
        },
        {
          title: 'German & English',
          description: 'All content fully available in both languages.',
        },
      ],
    },

    // Pricing Section
    pricing: {
      headline: '7-Day Free Trial',
      subheadline: 'No risk. Cancel anytime.',
      plans: [
        {
          name: 'Free Trial',
          price: '0',
          period: '7 days',
          description: 'Full access to all features',
          features: [
            'SOS Button & all sessions',
            'Breathwork animation',
            'Mood tracking',
            'Both languages',
          ],
          cta: 'Start Free',
          popular: false,
        },
        {
          name: 'Monthly',
          price: '3.99',
          period: '/month',
          description: 'Flexible and cancelable',
          features: [
            'Everything in Free Trial',
            'Unlimited sessions',
            'Progress statistics',
            'Offline downloads',
          ],
          cta: 'Choose Plan',
          popular: false,
        },
        {
          name: 'Annual',
          price: '39',
          period: '/year',
          description: 'Save 18% vs monthly',
          features: [
            'Everything in Monthly',
            '18% savings',
            'Priority support',
            'New features first',
          ],
          cta: 'Best Value',
          popular: true,
          badge: 'Popular',
        },
      ],
      guarantee: 'No auto-renewal after trial. You decide.',
    },

    // FAQ Section
    faq: {
      headline: 'Frequently Asked Questions',
      items: [
        {
          question: 'Is NoBlaze a therapy app?',
          answer: "No, NoBlaze is not therapy and doesn't replace professional treatment. The app offers tools and techniques for managing cravings, but is meant as a supplement - not a replacement for medical or therapeutic help.",
        },
        {
          question: 'Who is NoBlaze for?',
          answer: "NoBlaze is for people who want to reduce or quit their cannabis use. Whether you're just starting or have tried multiple times - the app gives you practical tools for the difficult moments.",
        },
        {
          question: 'What happens after the 7-day trial?',
          answer: "After the trial, access ends automatically - without you having to do anything. There are no hidden costs or auto-renewal. If you want to continue, you can choose a subscription.",
        },
        {
          question: 'Can I use the app offline?',
          answer: 'With an active subscription, you can download sessions and use them offline. The breathwork animation always works - even without internet.',
        },
        {
          question: 'What sessions are included?',
          answer: 'The app includes breathing exercises, short yoga flows, mindset sessions, sleep routines and creative exercises. All content is available in German and English and ranges from 3 to 20 minutes.',
        },
        {
          question: 'Is my data shared?',
          answer: "No. Your data belongs to you. We don't sell user data to third parties. More details in our Privacy Policy.",
        },
      ],
    },

    // Final CTA
    finalCta: {
      headline: 'Ready for Clarity?',
      subheadline: 'Start your 7-day free trial now. No commitment.',
      cta: 'Start Free Now',
    },

    // Footer
    footer: {
      tagline: 'Clear Mind. Free Life.',
      links: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        impressum: 'Impressum',
        contact: 'Contact',
      },
      copyright: '2024 NoBlaze. A product by Studio Sen.',
    },
  },
} as const

export function getTranslation(lang: Language) {
  return translations[lang]
}
