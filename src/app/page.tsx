'use client'

import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Mail, Phone, Linkedin, ExternalLink, ChevronDown, Star, Award,
  BookOpen, Dumbbell, Film, Car, Blocks, Brain,
  MessageSquare, Users, Target, GraduationCap, Briefcase,
  BadgeCheck, Lightbulb, Rocket, Heart, Sparkles,
  Menu, X, MapPin, Calendar, ArrowUp, Copy, Check, Sun, Moon
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useTheme } from 'next-themes'

// ─── Data ────────────────────────────────────────────────────────────────

// Hook to check if component is mounted (client-side) without setState in effect
function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'experience', label: 'Expérience' },
  { id: 'competences', label: 'Compétences' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'motivation', label: 'Motivation' },
  { id: 'projets', label: 'Projets' },
  { id: 'interets', label: 'Intérêts' },
  { id: 'contact', label: 'Contact' },
]

const EDUCATION = [
  {
    year: '2025 - 2027',
    title: 'CPGE ATS',
    subtitle: 'Adaptation Technicien Supérieur — Objectif Grande École de Commerce',
    detail: 'Prochaine étape',
    icon: Target,
    highlight: false,
    upcoming: true,
  },
  {
    year: '2024 - 2025',
    title: 'BTS NDRC',
    subtitle: 'Négociation et Digitalisation de la Relation Client',
    detail: 'En alternance — Major du BTS Blanc',
    icon: GraduationCap,
    highlight: true,
    upcoming: false,
  },
  {
    year: '2023 - 2024',
    title: 'Baccalauréat',
    subtitle: 'Lycée — Les Achards, Vendée',
    detail: '',
    icon: BookOpen,
    highlight: false,
    upcoming: false,
  },
]

const EXPERIENCES = [
  {
    title: 'Alternance — BTS NDRC',
    period: '2024 - 2025',
    description: 'Formation en alternance développant des compétences en négociation, relation client et commerce digital. Major du dernier BTS Blanc.',
    tags: ['Négociation', 'Relation Client', 'Digital'],
    icon: Briefcase,
    color: 'emerald',
  },
  {
    title: 'Contrat Étudiant',
    period: 'Lycée — +1 an',
    description: 'Plus d\'un an en contrat étudiant pendant le lycée, accumulant une première expérience professionnelle significative.',
    tags: ['Polyvalence', 'Adaptabilité', 'Rigueur'],
    icon: Target,
    color: 'amber',
  },
  {
    title: 'Emplois Saisonniers',
    period: 'Plusieurs saisons',
    description: 'Expériences dans différents domaines, démontrant une grande capacité d\'adaptation et de polyvalence.',
    tags: ['Adaptabilité', 'Multi-domaines', 'Autonomie'],
    icon: Rocket,
    color: 'rose',
  },
  {
    title: 'Coach Handball U16',
    period: 'Quelques mois',
    description: 'Coach bénévole dans une nouvelle équipe U16 — transmission, leadership et esprit d\'équipe.',
    tags: ['Leadership', 'Pédagogie', 'Esprit d\'équipe'],
    icon: Dumbbell,
    color: 'cyan',
  },
]

const SKILLS = {
  techniques: [
    { name: 'Intelligence Artificielle', level: 85 },
    { name: 'Bases de données', level: 80 },
    { name: 'OCI Oracle', level: 75 },
    { name: 'Dev. No-Code & IA', level: 85 },
    { name: 'Pack Office', level: 90 },
    { name: 'Négociation', level: 88 },
    { name: 'Prise de parole', level: 85 },
  ],
  langues: [
    { name: 'Français', level: 100, label: 'Natif' },
    { name: 'Anglais', level: 65, label: 'Intermédiaire' },
  ],
  soft: [
    { name: 'Leadership', icon: Users },
    { name: 'Esprit d\'équipe', icon: Heart },
    { name: 'Adaptabilité', icon: Target },
    { name: 'Curiosité', icon: Lightbulb },
    { name: 'Créativité', icon: Sparkles },
    { name: 'Communication', icon: MessageSquare },
  ],
}

const CERTIFICATIONS = [
  {
    title: 'OCI — Oracle Cloud Infrastructure',
    organization: 'Oracle',
    status: 'Obtenue',
    description: 'Certification en infrastructure cloud et bases de données Oracle.',
    color: 'emerald',
  },
  {
    title: 'LVMH Insider — Supply Chain & Luxury Brands',
    organization: 'LVMH',
    status: 'En cours',
    description: 'Certification spécialisée en chaîne d\'approvisionnement et marques de luxe.',
    color: 'amber',
  },
]

const PROJECTS = [
  {
    title: 'Relation-Capable',
    description: 'Formation digitale conçue pour aider les couples à évoluer ensemble. Projet né d\'une volonté d\'aider mes proches, avec l\'ambition de le déployer pour générer des revenus annexes.',
    link: 'https://relation-capable.vercel.app',
    tags: ['Formation digitale', 'Relations', 'Entrepreneuriat'],
    color: 'emerald',
  },
]

const INTERESTS = [
  { name: 'Sport', description: 'Pratique depuis 2 ans', icon: Dumbbell, color: 'emerald' },
  { name: 'Lecture', description: 'Newsletters, philosophie, sciences, histoire', icon: BookOpen, color: 'amber' },
  { name: 'Cinéma', description: 'Passion du 7ème art', icon: Film, color: 'rose' },
  { name: 'Automobile', description: 'Passion mécanique & design', icon: Car, color: 'cyan' },
  { name: 'LEGO', description: 'Créativité sans limites', icon: Blocks, color: 'amber' },
]

const HAWKING_QUOTE = '"Le plus grand ennemi de la connaissance n\'est pas l\'ignorance, c\'est l\'illusion de la connaissance."'
const HAWKING_AUTHOR = '— Stephen Hawking'

// ─── Animated Background Orbs ────────────────────────────────────────────

function FloatingOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-emerald-500/20 dark:bg-emerald-500/10 blur-[120px] animate-float" />
      <div className="absolute top-2/3 right-0 w-80 h-80 rounded-full bg-amber-500/15 dark:bg-amber-500/10 blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full bg-rose-500/12 dark:bg-rose-500/8 blur-[100px] animate-float" style={{ animationDelay: '4s' }} />
      <div className="absolute top-0 right-1/4 w-64 h-64 rounded-full bg-cyan-500/12 dark:bg-cyan-500/8 blur-[80px] animate-float" style={{ animationDelay: '3s' }} />
    </div>
  )
}

// ─── Reading Progress Bar ────────────────────────────────────────────────

function ReadingProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPosition = window.scrollY
      setProgress(totalHeight > 0 ? (scrollPosition / totalHeight) * 100 : 0)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-0.5">
      <div
        className="reading-progress h-full"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

// ─── Scroll to Top Button ────────────────────────────────────────────────

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30 hover:glow-emerald transition-all duration-300 backdrop-blur-sm"
          aria-label="Retour en haut"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// ─── Animated Counter ────────────────────────────────────────────────────

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(value)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1500
    const increment = value / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, value])

  // Show final value until in view (avoid "0" flash on SSR)
  return <span ref={ref}>{isInView ? count : value}{suffix}</span>
}

// ─── Hero Particles ──────────────────────────────────────────────────────

// Deterministic pseudo-random to avoid hydration mismatch
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999.1) * 10000
  return x - Math.floor(x)
}

const HERO_PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: seededRandom(i * 7 + 1) * 100,
  y: seededRandom(i * 13 + 3) * 100,
  size: seededRandom(i * 3 + 5) * 3 + 1,
  delay: seededRandom(i * 11 + 7) * 5,
  duration: seededRandom(i * 5 + 9) * 3 + 2,
}))

function HeroParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {HERO_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-emerald-400/30"
          style={{
            left: `${p.x.toFixed(4)}%`,
            top: `${p.y.toFixed(4)}%`,
            width: `${p.size.toFixed(2)}px`,
            height: `${p.size.toFixed(2)}px`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

// ─── Section Wrapper with scroll animation ───────────────────────────────

function Section({ id, children, className = '', alt = false }: { id: string; children: React.ReactNode; className?: string; alt?: boolean }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative py-20 md:py-28 ${alt ? 'section-alt' : ''} ${className}`}
    >
      {children}
    </motion.section>
  )
}

// ─── Section Title ───────────────────────────────────────────────────────

function SectionTitle({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="mb-12 md:mb-16 text-center">
      <motion.div
        className="h-px w-16 mx-auto mb-6 bg-gradient-to-r from-emerald-500/60 via-amber-500/60 to-rose-500/60"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
      <motion.h2
        className="text-3xl md:text-4xl font-bold gradient-text inline-block"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="mt-3 text-foreground/60 dark:text-foreground/60 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

// ─── Navigation ──────────────────────────────────────────────────────────

function Navigation({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const mounted = useMounted()

  return (
    <>
      {/* Desktop side dots + theme toggle */}
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3 items-center">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="group flex items-center gap-3"
            aria-label={item.label}
          >
            <span className="text-xs text-foreground/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0 font-medium">
              {item.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? 'w-3.5 h-3.5 bg-emerald-500 glow-emerald'
                  : 'w-2.5 h-2.5 bg-foreground/30 group-hover:bg-foreground/60'
              }`}
            />
          </a>
        ))}
        {/* Theme toggle */}
        {mounted && (
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="mt-4 p-2 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
            aria-label="Changer le thème"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-foreground/70" />}
          </button>
        )}
      </nav>

      {/* Mobile top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 lg:hidden">
        <div className="glass mx-4 mt-4 rounded-2xl px-4 py-3 flex items-center justify-between">
          <a href="#hero" className="text-sm font-semibold gradient-text">JR</a>
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-1.5 rounded-lg hover:bg-foreground/10 transition-colors"
                aria-label="Changer le thème"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-foreground/60" />}
              </button>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-1 text-foreground/60 hover:text-foreground transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {/* Backdrop overlay for outside click */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/20 dark:bg-black/40 z-[-1]"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass mx-4 mt-2 rounded-2xl p-4"
              >
                <div className="flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`text-sm px-3 py-2 rounded-lg transition-colors ${
                        activeSection === item.id
                          ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                          : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

// ─── Hero Section ────────────────────────────────────────────────────────

function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const [displayText, setDisplayText] = useState('')
  const fullText = 'Là où la curiosité rencontre l\'ambition'

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayText(fullText.slice(0, i))
        i++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Orbiting rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full border border-emerald-500/10 animate-orbit">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400/50" />
        </div>
        <div className="absolute w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full border border-amber-500/8 animate-orbit-reverse">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-400/40" />
        </div>
        <div className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full border border-rose-500/6 animate-orbit-slow">
          <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-rose-400/40" />
        </div>
      </div>

      {/* Particles */}
      <HeroParticles />

      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-6">
        {/* Avatar */}
        <motion.div
          className="mx-auto mb-8 w-28 h-28 rounded-full gradient-border flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-[104px] h-[104px] rounded-full bg-card flex items-center justify-center">
            <span className="text-4xl font-bold gradient-text select-none">JR</span>
          </div>
        </motion.div>

        {/* Decorative sparkles */}
        <motion.div
          className="flex items-center justify-center gap-2 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Sparkles className="w-5 h-5 text-emerald-500" />
          <span className="text-sm text-foreground/50 tracking-[0.3em] uppercase">CV Numérique</span>
          <Sparkles className="w-5 h-5 text-amber-500" />
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="gradient-text">Julien</span>
          <br />
          <span className="gradient-text-alt">Rabiller</span>
        </motion.h1>

        {/* Typewriter catchphrase */}
        <motion.p
          className="text-lg md:text-xl text-foreground/60 max-w-xl mx-auto mb-8 h-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {displayText}
          <span className="animate-pulse text-emerald-500">|</span>
        </motion.p>

        {/* Quick badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 px-3 py-1">
            <GraduationCap className="w-3 h-3 mr-1" /> BTS NDRC
          </Badge>
          <Badge variant="secondary" className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30 px-3 py-1">
            <Star className="w-3 h-3 mr-1" /> Major BTS Blanc
          </Badge>
          <Badge variant="secondary" className="bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30 px-3 py-1">
            <Target className="w-3 h-3 mr-1" /> CPGE ATS
          </Badge>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="flex flex-col items-center gap-2 text-foreground/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="text-xs tracking-widest uppercase">Découvrir</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

// ─── About Section ───────────────────────────────────────────────────────

function AboutSection() {
  const stats = [
    { value: 20, suffix: '', label: 'ans', icon: Calendar, color: 'emerald' },
    { value: 1, suffix: 'ère', label: 'Major BTS Blanc', icon: Award, color: 'amber' },
    { value: 3, suffix: '+', label: 'Expériences pro', icon: Briefcase, color: 'rose' },
    { value: 2, suffix: '', label: 'Certifications', icon: BadgeCheck, color: 'cyan' },
  ]

  const colorClasses: Record<string, { icon: string; hoverGlow: string }> = {
    emerald: { icon: 'text-emerald-500 dark:text-emerald-400', hoverGlow: 'hover:glow-emerald' },
    amber: { icon: 'text-amber-500 dark:text-amber-400', hoverGlow: 'hover:glow-amber' },
    rose: { icon: 'text-rose-500 dark:text-rose-400', hoverGlow: 'hover:glow-rose' },
    cyan: { icon: 'text-cyan-500 dark:text-cyan-400', hoverGlow: 'hover:shadow-[0_0_20px_oklch(0.75_0.12_200/20%)]' },
  }

  return (
    <Section id="about" alt>
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle subtitle="Qui suis-je ?">À propos</SectionTitle>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-foreground/90 leading-relaxed mb-4">
              Étudiant de <span className="text-emerald-500 dark:text-emerald-400 font-semibold">20 ans</span> basé aux Achards en Vendée,
              je termine actuellement mon <span className="text-amber-500 dark:text-amber-400 font-semibold">BTS NDRC en alternance</span>,
              dont j&apos;ai été <span className="text-rose-500 dark:text-rose-400 font-semibold">major du BTS Blanc</span>.
            </p>
            <p className="text-lg text-foreground/90 leading-relaxed mb-4">
              Animé par une curiosité insatiable et une ambition de toujours aller plus loin,
              je vise l&apos;entrée en <span className="text-cyan-500 dark:text-cyan-400 font-semibold">CPGE ATS</span> pour intégrer
              une <span className="gradient-text font-semibold">grande école de commerce</span>.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              Mon parcours atypique — alternance, contrats étudiants, emplois saisonniers, coaching —
              m&apos;a forgé un profil complet, entre rigueur académique et expérience terrain.
            </p>
          </motion.div>

          {/* Stats with animated counters */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => {
              const colors = colorClasses[stat.color] || colorClasses.emerald
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  className={`animated-border p-6 text-center cursor-default transition-all duration-300 ${colors.hoverGlow}`}
                >
                  <stat.icon className={`w-6 h-6 mx-auto mb-2 ${colors.icon}`} />
                  <div className="text-2xl font-bold gradient-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-foreground/60 mt-1">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}

// ─── Education Section ───────────────────────────────────────────────────

function EducationSection() {
  return (
    <Section id="parcours">
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle subtitle="Mon chemin académique">Parcours</SectionTitle>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-emerald-500/50 via-50% to-amber-500/50" />

          {EDUCATION.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="relative pl-20 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div className={`absolute left-5 top-1 w-6 h-6 rounded-full flex items-center justify-center ${
                item.upcoming
                  ? 'bg-cyan-500/20 border-2 border-dashed border-cyan-400 animate-pulse'
                  : item.highlight
                    ? 'bg-emerald-500/20 border-2 border-emerald-500 glow-emerald'
                    : 'bg-muted border-2 border-foreground/20'
              }`}>
                <item.icon className={`w-3 h-3 ${
                  item.upcoming ? 'text-cyan-500' :
                  item.highlight ? 'text-emerald-500' : 'text-foreground/50'
                }`} />
              </div>

              {/* Content */}
              <div className={`animated-border p-6 ${
                item.upcoming ? 'border-dashed' :
                item.highlight ? 'glow-emerald' : ''
              } ${item.upcoming ? 'opacity-80' : ''}`}>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-foreground/50 tracking-wider uppercase">{item.year}</span>
                  {item.upcoming && (
                    <Badge className="bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30 text-[10px] px-1.5 py-0">
                      <Rocket className="w-2.5 h-2.5 mr-0.5" /> Objectif
                    </Badge>
                  )}
                </div>
                <h3 className={`text-xl font-bold mt-1 ${item.upcoming ? 'text-cyan-500 dark:text-cyan-400' : 'text-foreground'}`}>{item.title}</h3>
                <p className="text-foreground/60 mt-1">{item.subtitle}</p>
                {item.detail && !item.upcoming && (
                  <Badge className="mt-3 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                    <Star className="w-3 h-3 mr-1" /> {item.detail}
                  </Badge>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─── Experience Section ──────────────────────────────────────────────────

function ExperienceSection() {
  const colorMap: Record<string, string> = {
    emerald: 'hover:glow-emerald',
    amber: 'hover:glow-amber',
    rose: 'hover:glow-rose',
    cyan: 'hover:shadow-[0_0_20px_oklch(0.75_0.12_200/20%)]',
  }
  const iconColorMap: Record<string, string> = {
    emerald: 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/15',
    amber: 'text-amber-500 dark:text-amber-400 bg-amber-500/15',
    rose: 'text-rose-500 dark:text-rose-400 bg-rose-500/15',
    cyan: 'text-cyan-500 dark:text-cyan-400 bg-cyan-500/15',
  }

  return (
    <Section id="experience" alt>
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle subtitle="Ce qui m'a construit">Expérience</SectionTitle>

        <div className="grid md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`animated-border p-6 transition-all duration-300 ${colorMap[exp.color] || ''}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${iconColorMap[exp.color] || ''}`}>
                  <exp.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-foreground">{exp.title}</h3>
                    <span className="text-xs text-foreground/50 whitespace-nowrap">{exp.period}</span>
                  </div>
                  <p className="text-foreground/60 text-sm mt-2 leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs bg-foreground/5 border-foreground/10">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─── Skills Section ──────────────────────────────────────────────────────

function SkillBar({ name, level, delay = 0, colorClass = 'bg-emerald-500' }: { name: string; level: number; delay?: number; colorClass?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-foreground/50">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-foreground/5 dark:bg-white/5 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${colorClass}`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

function SkillsSection() {
  const skillColors = [
    'bg-emerald-500',
    'bg-amber-500',
    'bg-rose-500',
    'bg-cyan-500',
    'bg-emerald-500',
    'bg-amber-500',
    'bg-rose-500',
  ]

  return (
    <Section id="competences">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle subtitle="Ce que je maîtrise">Compétences</SectionTitle>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Technical skills */}
          <div className="animated-border p-6 md:col-span-2">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Brain className="w-5 h-5 text-emerald-500" />
              Compétences techniques
            </h3>
            <div className="space-y-4">
              {SKILLS.techniques.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={i * 0.1}
                  colorClass={skillColors[i % skillColors.length]}
                />
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="space-y-6">
            <div className="animated-border p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-amber-500" />
                Langues
              </h3>
              <div className="space-y-4">
                {SKILLS.langues.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{lang.name}</span>
                      <Badge variant="secondary" className="text-xs">{lang.label}</Badge>
                    </div>
                    <Progress value={lang.level} className="h-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Soft skills */}
            <div className="animated-border p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" />
                Soft Skills
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SKILLS.soft.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    whileHover={{ scale: 1.08 }}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-foreground/5 border border-foreground/5 hover:border-emerald-500/30 transition-colors cursor-default"
                  >
                    <skill.icon className="w-5 h-5 text-foreground/60" />
                    <span className="text-xs text-foreground/60 text-center font-medium">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

// ─── Certifications Section ──────────────────────────────────────────────

function CertificationsSection() {
  return (
    <Section id="certifications" alt>
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle subtitle="Mes certifications officielles">Certifications</SectionTitle>

        <div className="space-y-6">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className={`animated-border p-6 ${cert.color === 'emerald' ? 'hover:glow-emerald' : 'hover:glow-amber'}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <BadgeCheck className={`w-5 h-5 ${cert.color === 'emerald' ? 'text-emerald-500' : 'text-amber-500'}`} />
                    <h3 className="font-bold text-foreground">{cert.title}</h3>
                  </div>
                  <p className="text-sm text-foreground/60">{cert.organization}</p>
                  <p className="text-sm text-foreground/60 mt-2">{cert.description}</p>
                </div>
                <Badge
                  className={`${
                    cert.status === 'Obtenue'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30'
                  } whitespace-nowrap`}
                >
                  {cert.status === 'Obtenue' ? <Award className="w-3 h-3 mr-1" /> : <Rocket className="w-3 h-3 mr-1" />}
                  {cert.status}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─── Motivation Section ──────────────────────────────────────────────────

function MotivationSection() {
  const motivations = [
    {
      title: 'Dépasser mes limites',
      description: 'La CPGE ATS représente le défi académique que je recherche. Après avoir été major de mon BTS Blanc, je suis prêt à franchir un palier d\'exigence supérieur.',
      icon: Rocket,
      color: 'emerald',
    },
    {
      title: 'Construire mon avenir',
      description: 'Mon objectif clair : intégrer une grande école de commerce. La CPGE ATS est la voie la plus directe et la plus exigeante pour y parvenir.',
      icon: Target,
      color: 'amber',
    },
    {
      title: 'Allier pratique et excellence',
      description: 'Mon expérience en alternance m\'a donné le sens du terrain. La CPGE me donnera la rigueur analytique pour devenir un profil complet.',
      icon: Sparkles,
      color: 'rose',
    },
  ]

  const colorMap: Record<string, { bg: string; text: string; glow: string }> = {
    emerald: { bg: 'bg-emerald-500/15', text: 'text-emerald-500 dark:text-emerald-400', glow: 'hover:glow-emerald' },
    amber: { bg: 'bg-amber-500/15', text: 'text-amber-500 dark:text-amber-400', glow: 'hover:glow-amber' },
    rose: { bg: 'bg-rose-500/15', text: 'text-rose-500 dark:text-rose-400', glow: 'hover:glow-rose' },
  }

  return (
    <Section id="motivation">
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle subtitle="Pourquoi la CPGE ATS ?">Motivation</SectionTitle>

        <div className="grid md:grid-cols-3 gap-6">
          {motivations.map((item, i) => {
            const colors = colorMap[item.color] || colorMap.emerald
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className={`animated-border p-6 text-center ${colors.glow} transition-all duration-300`}
              >
                <div className={`w-14 h-14 mx-auto rounded-2xl ${colors.bg} flex items-center justify-center mb-4`}>
                  <item.icon className={`w-7 h-7 ${colors.text}`} />
                </div>
                <h3 className="font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Extra motivation statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 animated-border p-8 text-center"
        >
          <p className="text-lg text-foreground/70 leading-relaxed italic max-w-2xl mx-auto">
            &ldquo;Je ne cherche pas la voie facile — je cherche la voie qui me transformera.
            La CPGE ATS est ce tremplin qui fera de mon ambition une réalité.&rdquo;
          </p>
          <p className="text-emerald-500 dark:text-emerald-400 text-sm font-semibold mt-3">— Julien Rabiller</p>
        </motion.div>
      </div>
    </Section>
  )
}

// ─── Projects Section ────────────────────────────────────────────────────

function ProjectsSection() {
  return (
    <Section id="projets" alt>
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle subtitle="Ce que j'ai construit">Projets</SectionTitle>

        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="animated-border p-8 md:p-10 hover:glow-emerald transition-all duration-300"
          >
            {/* Featured badge */}
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                <Sparkles className="w-3 h-3 mr-1" /> Projet phare
              </Badge>
            </div>

            <div className="flex items-start gap-5">
              <div className="hidden sm:flex p-4 rounded-2xl bg-emerald-500/15 shrink-0">
                <Lightbulb className="w-8 h-8 text-emerald-500" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-emerald-500 hover:text-emerald-600 transition-colors text-sm font-medium px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Voir le projet
                  </a>
                </div>
                <p className="text-foreground/60 leading-relaxed mb-5 text-base">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

// ─── Interests Section ───────────────────────────────────────────────────

function InterestsSection() {
  const colorMap: Record<string, { bg: string; text: string; glow: string }> = {
    emerald: { bg: 'bg-emerald-500/15', text: 'text-emerald-500 dark:text-emerald-400', glow: 'hover:glow-emerald' },
    amber: { bg: 'bg-amber-500/15', text: 'text-amber-500 dark:text-amber-400', glow: 'hover:glow-amber' },
    rose: { bg: 'bg-rose-500/15', text: 'text-rose-500 dark:text-rose-400', glow: 'hover:glow-rose' },
    cyan: { bg: 'bg-cyan-500/15', text: 'text-cyan-500 dark:text-cyan-400', glow: 'hover:shadow-[0_0_20px_oklch(0.75_0.12_200/20%)]' },
  }

  return (
    <Section id="interets">
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle subtitle="Ce qui me passionne">Centres d&apos;intérêt</SectionTitle>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {INTERESTS.map((interest, i) => {
            const colors = colorMap[interest.color] || colorMap.emerald
            return (
              <motion.div
                key={interest.name}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.08, y: -4 }}
                className={`animated-border p-5 text-center cursor-default transition-all duration-300 ${colors.glow}`}
              >
                <motion.div
                  className={`w-12 h-12 mx-auto rounded-xl ${colors.bg} flex items-center justify-center mb-3`}
                  whileHover={{ rotate: [0, -10, 10, -5, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <interest.icon className={`w-6 h-6 ${colors.text}`} />
                </motion.div>
                <h4 className="font-semibold text-sm text-foreground">{interest.name}</h4>
                <p className="text-xs text-foreground/50 mt-1 leading-relaxed">{interest.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

// ─── Contact Section ─────────────────────────────────────────────────────

function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [email])

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 text-xs text-foreground/50 hover:text-emerald-500 transition-colors mt-1"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-emerald-500" />
          <span className="text-emerald-500">Copié !</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>Copier</span>
        </>
      )}
    </button>
  )
}

function ContactSection() {
  return (
    <Section id="contact" alt>
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle subtitle="Restons en contact">Contact</SectionTitle>

        <div className="grid sm:grid-cols-3 gap-4">
          <motion.a
            href="mailto:rabillerjulien3@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="animated-border p-6 text-center hover:glow-emerald transition-all duration-300 group"
          >
            <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-500/15 flex items-center justify-center mb-3 group-hover:bg-emerald-500/25 transition-colors">
              <Mail className="w-5 h-5 text-emerald-500" />
            </div>
            <h4 className="font-semibold text-sm text-foreground mb-1">Email</h4>
            <p className="text-xs text-foreground/50 break-all">rabillerjulien3@gmail.com</p>
            <div onClick={(e) => e.preventDefault()}>
              <CopyEmailButton email="rabillerjulien3@gmail.com" />
            </div>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/julien-rabiller/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="animated-border p-6 text-center hover:glow-amber transition-all duration-300 group"
          >
            <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500/15 flex items-center justify-center mb-3 group-hover:bg-amber-500/25 transition-colors">
              <Linkedin className="w-5 h-5 text-amber-500" />
            </div>
            <h4 className="font-semibold text-sm text-foreground mb-1">LinkedIn</h4>
            <p className="text-xs text-foreground/50">Julien Rabiller</p>
          </motion.a>

          <motion.a
            href="tel:0767200553"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="animated-border p-6 text-center hover:glow-rose transition-all duration-300 group"
          >
            <div className="w-12 h-12 mx-auto rounded-xl bg-rose-500/15 flex items-center justify-center mb-3 group-hover:bg-rose-500/25 transition-colors">
              <Phone className="w-5 h-5 text-rose-500" />
            </div>
            <h4 className="font-semibold text-sm text-foreground mb-1">Téléphone</h4>
            <p className="text-xs text-foreground/50">07 67 20 05 53</p>
          </motion.a>
        </div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8 flex items-center justify-center gap-2 text-foreground/50"
        >
          <MapPin className="w-4 h-4" />
          <span className="text-sm">Les Achards, Vendée (85)</span>
        </motion.div>
      </div>
    </Section>
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="relative mt-auto border-t border-foreground/5 dark:border-white/5">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        {/* Hawking Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <p className="text-lg md:text-xl italic text-foreground/60 leading-relaxed max-w-2xl mx-auto">
            {HAWKING_QUOTE}
          </p>
          <cite className="text-sm text-foreground/40 mt-3 block not-italic">
            {HAWKING_AUTHOR}
          </cite>
        </motion.blockquote>

        <div className="h-px w-16 mx-auto bg-gradient-to-r from-emerald-500/50 via-amber-500/50 to-rose-500/50 mb-6" />

        <p className="text-xs text-foreground/30">
          © 2025 Julien Rabiller — Candidature CPGE ATS
        </p>
      </div>
    </footer>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3, rootMargin: '-10% 0px -10% 0px' }
    )

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen flex flex-col relative">
      <FloatingOrbs />
      <ReadingProgressBar />
      <Navigation activeSection={activeSection} />
      <ScrollToTop />

      <main className="relative z-10 flex-1">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <CertificationsSection />
        <MotivationSection />
        <ProjectsSection />
        <InterestsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
