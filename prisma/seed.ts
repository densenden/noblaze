/**
 * Database seed script for NoBlaze MVP
 * Populates initial content: languages, session types, and seed sessions
 *
 * Run with: npm run db:seed
 */

import { PrismaClient } from '../generated/prisma'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // ============================================
  // LANGUAGES
  // ============================================
  console.log('Seeding languages...')

  const languages = await Promise.all([
    prisma.languages.upsert({
      where: { code: 'de' },
      update: {},
      create: { code: 'de', name: 'Deutsch' },
    }),
    prisma.languages.upsert({
      where: { code: 'en' },
      update: {},
      create: { code: 'en', name: 'English' },
    }),
  ])

  const [langDE, langEN] = languages
  console.log(`Created ${languages.length} languages`)

  // ============================================
  // SESSION TYPES
  // ============================================
  console.log('Seeding session types...')

  const sessionTypes = await Promise.all([
    prisma.session_types.upsert({
      where: { key: 'YOGA' },
      update: {},
      create: { key: 'YOGA', name: 'Yoga', icon: 'yoga' },
    }),
    prisma.session_types.upsert({
      where: { key: 'BREATH' },
      update: {},
      create: { key: 'BREATH', name: 'Breathwork', icon: 'wind' },
    }),
    prisma.session_types.upsert({
      where: { key: 'MIND' },
      update: {},
      create: { key: 'MIND', name: 'Mindset', icon: 'brain' },
    }),
    prisma.session_types.upsert({
      where: { key: 'SLEEP' },
      update: {},
      create: { key: 'SLEEP', name: 'Sleep', icon: 'moon' },
    }),
    prisma.session_types.upsert({
      where: { key: 'CREATE' },
      update: {},
      create: { key: 'CREATE', name: 'Creativity', icon: 'palette' },
    }),
  ])

  const typeMap = Object.fromEntries(sessionTypes.map((t) => [t.key, t.id]))
  console.log(`Created ${sessionTypes.length} session types`)

  // ============================================
  // SEED SESSIONS
  // ============================================
  console.log('Seeding sessions...')

  const sessionsData = [
    // BREATH - SOS Sessions
    {
      type_id: typeMap.BREATH,
      duration_minutes: 3,
      difficulty: 1,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=tEmt1Znux58',
      is_sos: true,
      tags: ['stress', 'quick', 'beginner'],
      translations: {
        de: {
          title: 'Box Breathing 3 Min',
          short_description: 'Beruhige deinen Geist mit dieser einfachen Atemtechnik.',
          long_description:
            'Box Breathing ist eine kraftvolle Technik, die von Navy SEALs verwendet wird. Atme 4 Sekunden ein, halte 4 Sekunden, atme 4 Sekunden aus, halte 4 Sekunden. Wiederhole.',
          why_it_helps: [
            'Aktiviert das parasympathische Nervensystem',
            'Senkt sofort den Herzschlag',
            'Bringt dich in den Moment zurück',
          ],
        },
        en: {
          title: 'Box Breathing 3 Min',
          short_description: 'Calm your mind with this simple breathing technique.',
          long_description:
            'Box Breathing is a powerful technique used by Navy SEALs. Breathe in for 4 seconds, hold for 4 seconds, breathe out for 4 seconds, hold for 4 seconds. Repeat.',
          why_it_helps: [
            'Activates the parasympathetic nervous system',
            'Immediately lowers heart rate',
            'Brings you back to the present moment',
          ],
        },
      },
    },
    {
      type_id: typeMap.BREATH,
      duration_minutes: 5,
      difficulty: 1,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=YRPh_GaiL8s',
      is_sos: true,
      tags: ['sleep', 'calm', 'evening'],
      translations: {
        de: {
          title: '4-7-8 Atemtechnik',
          short_description: 'Die ultimative Entspannungsatmung für schnelle Beruhigung.',
          long_description:
            'Atme 4 Sekunden ein, halte 7 Sekunden, atme 8 Sekunden aus. Diese Technik wurde von Dr. Andrew Weil entwickelt.',
          why_it_helps: [
            'Reduziert Angst innerhalb von Minuten',
            'Verbessert den Schlaf',
            'Einfach zu merken und anzuwenden',
          ],
        },
        en: {
          title: '4-7-8 Breathing Technique',
          short_description: 'The ultimate relaxation breath for quick calming.',
          long_description:
            'Breathe in for 4 seconds, hold for 7 seconds, breathe out for 8 seconds. This technique was developed by Dr. Andrew Weil.',
          why_it_helps: [
            'Reduces anxiety within minutes',
            'Improves sleep quality',
            'Easy to remember and apply',
          ],
        },
      },
    },
    {
      type_id: typeMap.BREATH,
      duration_minutes: 10,
      difficulty: 2,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=0BNejY1e9ik',
      is_sos: false,
      tags: ['focus', 'energy', 'morning'],
      translations: {
        de: {
          title: 'Koharente Atmung',
          short_description: '5-5 Rhythmus fur optimale Herzratenvariabilitat.',
          long_description:
            'Atme 5 Sekunden ein, 5 Sekunden aus. Diese langsame, gleichmassige Atmung synchronisiert Herz und Gehirn.',
          why_it_helps: [
            'Verbessert Fokus und Klarheit',
            'Steigert die Herzratenvariabilitat',
            'Baut Stress langfristig ab',
          ],
        },
        en: {
          title: 'Coherent Breathing',
          short_description: '5-5 rhythm for optimal heart rate variability.',
          long_description:
            'Breathe in for 5 seconds, out for 5 seconds. This slow, even breathing synchronizes heart and brain.',
          why_it_helps: [
            'Improves focus and clarity',
            'Increases heart rate variability',
            'Reduces stress long-term',
          ],
        },
      },
    },
    {
      type_id: typeMap.BREATH,
      duration_minutes: 7,
      difficulty: 2,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=Tx1sqYkSq6g',
      is_sos: true,
      tags: ['energy', 'focus', 'morning'],
      translations: {
        de: {
          title: 'Energizer Breathwork',
          short_description: 'Wach werden ohne Koffein - Power-Atmung fur den Tag.',
          long_description:
            'Kurze, kraftige Atemzuge, die dein Nervensystem aktivieren. Perfekt als Ersatz fur den morgendlichen Joint.',
          why_it_helps: [
            'Naturlicher Energieschub',
            'Startet den Tag mit Klarheit',
            'Ersetzt das Bedurfnis nach Stimulanzien',
          ],
        },
        en: {
          title: 'Energizer Breathwork',
          short_description: 'Wake up without caffeine - power breathing for the day.',
          long_description:
            'Short, powerful breaths that activate your nervous system. Perfect as a replacement for the morning joint.',
          why_it_helps: [
            'Natural energy boost',
            'Starts the day with clarity',
            'Replaces the need for stimulants',
          ],
        },
      },
    },

    // YOGA Sessions
    {
      type_id: typeMap.YOGA,
      duration_minutes: 7,
      difficulty: 1,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=4pKly2JojMw',
      is_sos: true,
      tags: ['morning', 'energy', 'beginner'],
      translations: {
        de: {
          title: 'Morgen-Yoga ohne Joint',
          short_description: 'Starte den Tag mit Bewegung statt Rauch.',
          long_description:
            'Ein sanfter Flow, der deinen Korper aufweckt und dich energetisiert. Perfekt als Alternative zum morgendlichen Ritual.',
          why_it_helps: [
            'Weckt den Korper sanft auf',
            'Setzt naturliches Dopamin frei',
            'Schafft ein neues Morgenritual',
          ],
        },
        en: {
          title: 'Morning Yoga Without the Joint',
          short_description: 'Start the day with movement instead of smoke.',
          long_description:
            'A gentle flow that wakes up your body and energizes you. Perfect as an alternative to the morning ritual.',
          why_it_helps: [
            'Gently wakes up the body',
            'Releases natural dopamine',
            'Creates a new morning ritual',
          ],
        },
      },
    },
    {
      type_id: typeMap.YOGA,
      duration_minutes: 10,
      difficulty: 2,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=v7AYKMP6rOE',
      is_sos: true,
      tags: ['stress', 'evening', 'relax'],
      translations: {
        de: {
          title: 'Nach der Arbeit Flow',
          short_description: 'Korper anknipsen nach dem Burotag.',
          long_description:
            'Losse die Spannung in Nacken, Schultern und Rucken. Der perfekte Ubergang vom Arbeitstag zum Feierabend.',
          why_it_helps: [
            'Lost Verspannungen vom Sitzen',
            'Schafft einen klaren Ubergang',
            'Reduziert das Bedurfnis nach Entspannung durch Substanzen',
          ],
        },
        en: {
          title: 'After Work Flow',
          short_description: 'Activate your body after the office day.',
          long_description:
            'Release tension in neck, shoulders, and back. The perfect transition from work day to evening.',
          why_it_helps: [
            'Releases tension from sitting',
            'Creates a clear transition',
            'Reduces the need for substance-based relaxation',
          ],
        },
      },
    },
    {
      type_id: typeMap.YOGA,
      duration_minutes: 15,
      difficulty: 2,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=b1H3xO3x_Js',
      is_sos: false,
      tags: ['focus', 'energy', 'power'],
      translations: {
        de: {
          title: 'Focus Flow Vinyasa',
          short_description: 'Kraftvoller Flow fur Konzentration und Energie.',
          long_description:
            'Ein dynamischer Vinyasa-Flow, der deinen Kreislauf aktiviert und den Kopf klar macht.',
          why_it_helps: [
            'Steigert Fokus und Konzentration',
            'Setzt Endorphine frei',
            'Baut uberschussige Energie ab',
          ],
        },
        en: {
          title: 'Focus Flow Vinyasa',
          short_description: 'Powerful flow for concentration and energy.',
          long_description:
            'A dynamic Vinyasa flow that activates your circulation and clears your head.',
          why_it_helps: [
            'Increases focus and concentration',
            'Releases endorphins',
            'Burns off excess energy',
          ],
        },
      },
    },
    {
      type_id: typeMap.YOGA,
      duration_minutes: 20,
      difficulty: 1,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=v7SN-d4qXx0',
      is_sos: false,
      tags: ['sleep', 'evening', 'relax', 'yin'],
      translations: {
        de: {
          title: 'Yin Yoga Huftoffner',
          short_description: 'Tiefe Entspannung fur Korper und Geist.',
          long_description:
            'Langsame, gehaltene Posen, die tief ins Gewebe gehen. Perfekt um den Tag loszulassen.',
          why_it_helps: [
            'Lost tiefe Anspannung',
            'Aktiviert das Nervensystem zur Ruhe',
            'Bereitet auf erholsamen Schlaf vor',
          ],
        },
        en: {
          title: 'Yin Yoga Hip Openers',
          short_description: 'Deep relaxation for body and mind.',
          long_description:
            'Slow, held poses that go deep into the tissue. Perfect for letting go of the day.',
          why_it_helps: [
            'Releases deep tension',
            'Activates the nervous system for rest',
            'Prepares for restful sleep',
          ],
        },
      },
    },

    // MIND Sessions
    {
      type_id: typeMap.MIND,
      duration_minutes: 5,
      difficulty: 1,
      media_type: 'AUDIO',
      media_url: 'https://www.youtube.com/watch?v=ibq4Cft8h8E',
      is_sos: true,
      tags: ['craving', 'urge', 'quick'],
      translations: {
        de: {
          title: 'Urge Surfing',
          short_description: 'Beobachte das Craving wie eine Welle - es geht vorbei.',
          long_description:
            'Statt gegen das Verlangen zu kampfen, beobachte es. Wie eine Welle steigt es an und fallt wieder ab.',
          why_it_helps: [
            'Reduziert die Macht des Cravings',
            'Baut Distanz zum Impuls auf',
            'Wissenschaftlich bewahrte Technik',
          ],
        },
        en: {
          title: 'Urge Surfing',
          short_description: 'Watch the craving like a wave - it will pass.',
          long_description:
            'Instead of fighting the urge, observe it. Like a wave, it rises and falls again.',
          why_it_helps: [
            'Reduces the power of cravings',
            'Creates distance from the impulse',
            'Scientifically proven technique',
          ],
        },
      },
    },
    {
      type_id: typeMap.MIND,
      duration_minutes: 3,
      difficulty: 1,
      media_type: 'TEXT',
      media_url: '',
      is_sos: true,
      tags: ['craving', 'quick', 'reframe'],
      translations: {
        de: {
          title: 'Gedankenstopp & Reframe',
          short_description: 'Erkenne und verandere negative Denkmuster.',
          long_description:
            'Stoppe den automatischen Gedanken "Nur dieser eine Joint" und ersetze ihn durch eine neue Perspektive.',
          why_it_helps: [
            'Unterbricht automatische Muster',
            'Gibt dir die Kontrolle zuruck',
            'Starkt deine neue Identitat',
          ],
        },
        en: {
          title: 'Thought Stop & Reframe',
          short_description: 'Recognize and change negative thought patterns.',
          long_description:
            'Stop the automatic thought "Just this one joint" and replace it with a new perspective.',
          why_it_helps: [
            'Interrupts automatic patterns',
            'Gives you back control',
            'Strengthens your new identity',
          ],
        },
      },
    },
    {
      type_id: typeMap.MIND,
      duration_minutes: 7,
      difficulty: 1,
      media_type: 'TEXT',
      media_url: '',
      is_sos: false,
      tags: ['education', 'brain', 'learning'],
      translations: {
        de: {
          title: 'Was passiert im Gehirn?',
          short_description: 'Verstehe, warum du dich so fuhlst nach dem Aufhoren.',
          long_description:
            'Dein Gehirn passt sich an. Gereiztheit, Mudigkeit und lebhafte Traume sind normal. So funktioniert der Prozess.',
          why_it_helps: [
            'Normalisiert deine Erfahrung',
            'Gibt dir Perspektive',
            'Motivation durch Verstehen',
          ],
        },
        en: {
          title: 'What Happens in the Brain?',
          short_description: 'Understand why you feel this way after quitting.',
          long_description:
            'Your brain is adjusting. Irritability, tiredness, and vivid dreams are normal. This is how the process works.',
          why_it_helps: [
            'Normalizes your experience',
            'Gives you perspective',
            'Motivation through understanding',
          ],
        },
      },
    },
    {
      type_id: typeMap.MIND,
      duration_minutes: 5,
      difficulty: 1,
      media_type: 'TEXT',
      media_url: '',
      is_sos: false,
      tags: ['identity', 'affirmation', 'strength'],
      translations: {
        de: {
          title: 'Identitatsarbeit',
          short_description: 'Du bist jemand, der klar entscheidet.',
          long_description:
            'Statt "Ich versuche aufzuhoren" sagst du "Ich bin jemand, der klar im Kopf sein will." Die Sprache formt die Realitat.',
          why_it_helps: [
            'Verandert dein Selbstbild',
            'Macht die Entscheidung leichter',
            'Baut langfristige Starke auf',
          ],
        },
        en: {
          title: 'Identity Work',
          short_description: 'You are someone who makes clear decisions.',
          long_description:
            'Instead of "I\'m trying to quit" say "I am someone who wants clarity." Language shapes reality.',
          why_it_helps: [
            'Changes your self-image',
            'Makes decisions easier',
            'Builds long-term strength',
          ],
        },
      },
    },

    // SLEEP Sessions
    {
      type_id: typeMap.SLEEP,
      duration_minutes: 10,
      difficulty: 1,
      media_type: 'AUDIO',
      media_url: 'https://www.youtube.com/watch?v=wGFog-OuFDM',
      is_sos: false,
      tags: ['sleep', 'evening', 'body-scan'],
      translations: {
        de: {
          title: 'Body Scan zum Einschlafen',
          short_description: 'Reise durch deinen Korper in den Schlaf.',
          long_description:
            'Eine gefuhrte Meditation, die dich systematisch durch jeden Korperteil fuhrt und tiefe Entspannung bringt.',
          why_it_helps: [
            'Bereitet Korper auf Schlaf vor',
            'Lost korperliche Anspannung',
            'Ersetzt das Bedurfnis nach Betaubung',
          ],
        },
        en: {
          title: 'Body Scan for Sleep',
          short_description: 'Journey through your body into sleep.',
          long_description:
            'A guided meditation that systematically takes you through each body part and brings deep relaxation.',
          why_it_helps: [
            'Prepares body for sleep',
            'Releases physical tension',
            'Replaces the need for numbing',
          ],
        },
      },
    },
    {
      type_id: typeMap.SLEEP,
      duration_minutes: 8,
      difficulty: 1,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=sG7DBA-mgFY',
      is_sos: true,
      tags: ['sleep', 'evening', 'breathwork'],
      translations: {
        de: {
          title: 'Sleep Breathwork',
          short_description: 'Atemubungen speziell fur besseren Schlaf.',
          long_description:
            'Kombiniert 4-7-8 Atmung mit progressiver Entspannung. Der perfekte Ersatz fur den Abend-Joint.',
          why_it_helps: [
            'Signalisiert dem Korper: Schlafenszeit',
            'Senkt Cortisol naturlich',
            'Verbessert Schlafqualitat',
          ],
        },
        en: {
          title: 'Sleep Breathwork',
          short_description: 'Breathing exercises specifically for better sleep.',
          long_description:
            'Combines 4-7-8 breathing with progressive relaxation. The perfect replacement for the evening joint.',
          why_it_helps: [
            'Signals to body: bedtime',
            'Lowers cortisol naturally',
            'Improves sleep quality',
          ],
        },
      },
    },
    {
      type_id: typeMap.SLEEP,
      duration_minutes: 5,
      difficulty: 1,
      media_type: 'TEXT',
      media_url: '',
      is_sos: false,
      tags: ['evening', 'reflection', 'gratitude'],
      translations: {
        de: {
          title: 'Day Release Routine',
          short_description: 'Drei Fragen zum Loslassen des Tages.',
          long_description:
            'Was war heute schwer? Wofur bist du dankbar? Was lasst du heute hier? Ein kurzes Ritual fur den Ubergang zur Nacht.',
          why_it_helps: [
            'Verarbeitet den Tag bewusst',
            'Verhindert Grubeln im Bett',
            'Schafft Abschluss',
          ],
        },
        en: {
          title: 'Day Release Routine',
          short_description: 'Three questions to let go of the day.',
          long_description:
            'What was hard today? What are you grateful for? What do you leave behind today? A short ritual for the transition to night.',
          why_it_helps: [
            'Consciously processes the day',
            'Prevents ruminating in bed',
            'Creates closure',
          ],
        },
      },
    },

    // CREATE Sessions
    {
      type_id: typeMap.CREATE,
      duration_minutes: 5,
      difficulty: 1,
      media_type: 'TEXT',
      media_url: '',
      is_sos: true,
      tags: ['creativity', 'writing', 'quick'],
      translations: {
        de: {
          title: 'Brain Dump Schreiben',
          short_description: 'Schreib 10 Zeilen, was auch immer kommt.',
          long_description:
            'Keine Regeln, keine Bewertung. Schreib einfach alles auf, was dir in den Kopf kommt. Timer auf 5 Minuten.',
          why_it_helps: [
            'Lenkt den Fokus auf Kreativitat',
            'Beweist: Du bist auch ohne Weed kreativ',
            'Entlastet den Kopf',
          ],
        },
        en: {
          title: 'Brain Dump Writing',
          short_description: 'Write 10 lines, whatever comes up.',
          long_description:
            'No rules, no judgment. Just write down everything that comes to mind. Timer for 5 minutes.',
          why_it_helps: [
            'Redirects focus to creativity',
            'Proves: You\'re creative without weed too',
            'Unloads the mind',
          ],
        },
      },
    },
    {
      type_id: typeMap.CREATE,
      duration_minutes: 5,
      difficulty: 1,
      media_type: 'TEXT',
      media_url: '',
      is_sos: true,
      tags: ['creativity', 'photo', 'mindfulness'],
      translations: {
        de: {
          title: 'Schonheits-Jagd',
          short_description: 'Mach 3 Fotos von Dingen, die du schon findest.',
          long_description:
            'Geh durch deine Umgebung und finde drei Dinge, die dich asthetisch ansprechen. Fotografiere sie.',
          why_it_helps: [
            'Verandert deine Wahrnehmung',
            'Bringt dich in den Moment',
            'Aktiviert positives Denken',
          ],
        },
        en: {
          title: 'Beauty Hunt',
          short_description: 'Take 3 photos of things you find beautiful.',
          long_description:
            'Walk through your environment and find three things that appeal to you aesthetically. Photograph them.',
          why_it_helps: [
            'Changes your perception',
            'Brings you into the moment',
            'Activates positive thinking',
          ],
        },
      },
    },
    {
      type_id: typeMap.CREATE,
      duration_minutes: 10,
      difficulty: 1,
      media_type: 'TEXT',
      media_url: '',
      is_sos: false,
      tags: ['creativity', 'drawing', 'flow'],
      translations: {
        de: {
          title: 'Blindes Skizzieren',
          short_description: 'Zeichne 5 Minuten ohne auf das Blatt zu schauen.',
          long_description:
            'Schau auf ein Objekt vor dir und zeichne es, ohne auf dein Papier zu schauen. Es geht nicht um Perfektion.',
          why_it_helps: [
            'Erzeugt Flow-Zustand',
            'Befreit vom Perfektionismus',
            'Uberraschende Ergebnisse',
          ],
        },
        en: {
          title: 'Blind Sketching',
          short_description: 'Draw for 5 minutes without looking at the paper.',
          long_description:
            'Look at an object in front of you and draw it without looking at your paper. It\'s not about perfection.',
          why_it_helps: [
            'Creates flow state',
            'Frees from perfectionism',
            'Surprising results',
          ],
        },
      },
    },

    // Additional SOS Sessions
    {
      type_id: typeMap.YOGA,
      duration_minutes: 3,
      difficulty: 1,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=nywzVPAGIDU',
      is_sos: true,
      tags: ['stress', 'quick', 'shake'],
      translations: {
        de: {
          title: 'Schuttel den Tag ab',
          short_description: '3 Minuten schutteln und Spannung loslassen.',
          long_description:
            'Steh auf und schuttle deinen ganzen Korper. Arme, Beine, Kopf - alles bewegt sich. Lass die Energie raus.',
          why_it_helps: [
            'Lost sofort korperliche Spannung',
            'Unterbricht Gedankenspiralen',
            'Macht den Kopf frei',
          ],
        },
        en: {
          title: 'Shake Off the Day',
          short_description: '3 minutes of shaking to release tension.',
          long_description:
            'Stand up and shake your whole body. Arms, legs, head - everything moves. Let the energy out.',
          why_it_helps: [
            'Immediately releases physical tension',
            'Interrupts thought spirals',
            'Clears the head',
          ],
        },
      },
    },
    {
      type_id: typeMap.YOGA,
      duration_minutes: 5,
      difficulty: 1,
      media_type: 'VIDEO',
      media_url: 'https://www.youtube.com/watch?v=QhBnZ6NPOY0',
      is_sos: true,
      tags: ['stress', 'quick', 'neck'],
      translations: {
        de: {
          title: 'Nacken & Schultern losen',
          short_description: 'Schnelle Entlastung fur den Oberkörper.',
          long_description:
            'Gezielte Dehnungen und Bewegungen fur Nacken und Schultern. Perfekt wenn du verspannt bist.',
          why_it_helps: [
            'Lost Verspannungen sofort',
            'Reduziert Kopfschmerzen',
            'Bringt Erleichterung in Minuten',
          ],
        },
        en: {
          title: 'Release Neck & Shoulders',
          short_description: 'Quick relief for the upper body.',
          long_description:
            'Targeted stretches and movements for neck and shoulders. Perfect when you\'re tense.',
          why_it_helps: [
            'Releases tension immediately',
            'Reduces headaches',
            'Brings relief in minutes',
          ],
        },
      },
    },
  ]

  // Create sessions with translations
  for (const sessionData of sessionsData) {
    const { translations, ...session } = sessionData

    const createdSession = await prisma.sessions.create({
      data: {
        ...session,
        media_type: session.media_type as 'VIDEO' | 'AUDIO' | 'TEXT',
      },
    })

    // Create German translation
    await prisma.session_translations.create({
      data: {
        session_id: createdSession.id,
        language_id: langDE.id,
        title: translations.de.title,
        short_description: translations.de.short_description,
        long_description: translations.de.long_description,
        why_it_helps: translations.de.why_it_helps,
      },
    })

    // Create English translation
    await prisma.session_translations.create({
      data: {
        session_id: createdSession.id,
        language_id: langEN.id,
        title: translations.en.title,
        short_description: translations.en.short_description,
        long_description: translations.en.long_description,
        why_it_helps: translations.en.why_it_helps,
      },
    })

    console.log(`Created session: ${translations.en.title}`)
  }

  console.log(`\nSeeding complete!`)
  console.log(`- ${languages.length} languages`)
  console.log(`- ${sessionTypes.length} session types`)
  console.log(`- ${sessionsData.length} sessions with translations`)
}

main()
  .catch((e) => {
    console.error('Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
