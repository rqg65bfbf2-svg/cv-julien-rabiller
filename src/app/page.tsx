'use client'

import { useEffect, useRef, useState, useCallback, useSyncExternalStore, useMemo } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  Mail, Phone, Linkedin, ExternalLink, ChevronDown, Star, Award,
  BookOpen, Dumbbell, Film, Car, Blocks, Brain,
  MessageSquare, Users, Target, GraduationCap, Briefcase,
  BadgeCheck, Lightbulb, Rocket, Heart, Sparkles,
  Menu, X, MapPin, Calendar, ArrowUp, Copy, Check, Sun, Moon,
  Download, Keyboard, Zap, Eye, Globe, Coffee, Share2, Trophy,
  Plus, Compass, Shield, Home as HomeIcon, User, Briefcase as BriefcaseIcon,
  GraduationCap as GradIcon, Cpu, Award as AwardIcon,
  Lightbulb as BulbIcon, Code, Gamepad2, Mail as MailIcon,
  ChevronUp, Clock
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'

// ─── Data ────────────────────────────────────────────────────────────────

function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (callback) => {
      const mql = window.matchMedia('(prefers-reduced-motion: reduce)')
      mql.addEventListener('change', callback)
      return () => mql.removeEventListener('change', callback)
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  )
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Accueil', key: '1', icon: HomeIcon },
  { id: 'about', label: 'À propos', key: '2', icon: User },
  { id: 'parcours', label: 'Parcours', key: '3', icon: GradIcon },
  { id: 'experience', label: 'Expérience', key: '4', icon: BriefcaseIcon },
  { id: 'competences', label: 'Compétences', key: '5', icon: Cpu },
  { id: 'certifications', label: 'Certifications', key: '6', icon: AwardIcon },
  { id: 'motivation', label: 'Motivation', key: '7', icon: BulbIcon },
  { id: 'projets', label: 'Projets', key: '8', icon: Code },
  { id: 'interets', label: 'Intérêts', key: '9', icon: Gamepad2 },
  { id: 'contact', label: 'Contact', key: '0', icon: MailIcon },
]

const EDUCATION = [
  {
    year: '2024 - 2025',
    title: 'CPGE ATS',
    subtitle: 'Adaptation Technicien Supérieur — Objectif Grande École de Commerce',
    detail: 'Prochaine étape',
    icon: Target,
    highlight: false,
    upcoming: true,
  },
  {
    year: '2023 - 2024',
    title: 'BTS NDRC',
    subtitle: 'Négociation et Digitalisation de la Relation Client',
    detail: 'En alternance',
    icon: GraduationCap,
    highlight: true,
    upcoming: false,
  },
  {
    year: '2022 - 2023',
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
    period: '2024 - 2026',
    description: 'Formation en alternance développant des compétences en négociation, relation client et commerce digital.',
    tags: ['Négociation', 'Relation Client', 'Digital'],
    icon: Briefcase,
    color: 'emerald',
    achievement: 'Expérience en alternance commerce',
  },
  {
    title: 'Contrat Étudiant (alternance)',
    period: 'Plusieurs mois',
    description: 'Contrat étudiant en parallèle de l\'alternance, accumulant une double expérience professionnelle simultanée.',
    tags: ['Polyvalence', 'Organisation', 'Rigueur'],
    icon: Target,
    color: 'amber',
    achievement: 'Double expérience pro simultanée',
  },
  {
    title: 'Contrat Étudiant (lycée)',
    period: 'Lycée — +1 an',
    description: 'Plus d\'un an en contrat étudiant pendant le lycée, accumulant une première expérience professionnelle significative.',
    tags: ['Polyvalence', 'Adaptabilité', 'Rigueur'],
    icon: Coffee,
    color: 'rose',
    achievement: 'Première expérience pro durable',
  },
  {
    title: 'Emplois Saisonniers',
    period: 'Plusieurs saisons',
    description: 'Expériences dans différents domaines, démontrant une grande capacité d\'adaptation et de polyvalence.',
    tags: ['Adaptabilité', 'Multi-domaines', 'Autonomie'],
    icon: Rocket,
    color: 'cyan',
    achievement: 'Multi-domaines : commerce, service, logistique',
  },
  {
    title: 'Coach Handball U16',
    period: 'Quelques mois',
    description: 'Coach bénévole dans une nouvelle équipe U16 — transmission, leadership et esprit d\'équipe.',
    tags: ['Leadership', 'Pédagogie', 'Esprit d\'équipe'],
    icon: Dumbbell,
    color: 'emerald',
    achievement: 'Transmission & leadership bénévole',
  },
]

const SKILLS = {
  techniques: [
    { name: 'Intelligence Artificielle', level: 85, description: 'Utilisée dans le projet Relation-Capable et formation continue via outils IA.' },
    { name: 'Bases de données', level: 80, description: 'Maîtrise SQL et NoSQL, mise en pratique en alternance et certification OCI.' },
    { name: 'OCI Oracle', level: 75, description: 'Certification officielle Oracle Cloud Infrastructure obtenue.' },
    { name: 'Dev. No-Code & IA', level: 85, description: 'Création de solutions digitales avec Vercel v0, Cursor et outils no-code.' },
    { name: 'Pack Office', level: 90, description: 'Usage quotidien avancé dans le cadre du BTS NDRC et en entreprise.' },
    { name: 'Négociation', level: 88, description: 'Compétence cœur du BTS NDRC, mise en pratique en alternance commerce.' },
    { name: 'Prise de parole', level: 85, description: 'Entraînement régulier, présentations académiques et professionnelles.' },
  ],
  langues: [
    { name: 'Français', level: 100, label: 'Natif' },
    { name: 'Anglais', level: 65, label: 'Intermédiaire' },
  ],
  soft: [
    { name: 'Leadership', icon: Users, color: 'emerald' },
    { name: 'Esprit d\'équipe', icon: Heart, color: 'rose' },
    { name: 'Adaptabilité', icon: Target, color: 'amber' },
    { name: 'Curiosité', icon: Lightbulb, color: 'cyan' },
    { name: 'Créativité', icon: Sparkles, color: 'emerald' },
    { name: 'Communication', icon: MessageSquare, color: 'amber' },
  ],
}

const PERSONALITY_TRAITS = [
  { name: 'Leadership', value: 80 },
  { name: 'Créativité', value: 75 },
  { name: 'Empathie', value: 70 },
  { name: 'Détermination', value: 90 },
  { name: 'Curiosité', value: 85 },
]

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
    progress: 60,
  },
]

const PROJECTS = [
  {
    title: 'Relation-Capable',
    description: 'Formation digitale actuellement en cours de développement, conçue pour aider les couples à évoluer ensemble. Vous pouvez en avoir un avant-goût en visitant le site !',
    link: 'https://relation-capable.vercel.app/dashboard',
    tags: ['Formation digitale', 'Relations', 'Entrepreneuriat'],
    color: 'emerald',
  },
]

const INTERESTS = [
  { name: 'Sport', description: 'Pratique depuis 2 ans', backText: 'Handball, musculation — discipline & dépassement de soi', icon: Dumbbell, color: 'emerald' },
  { name: 'Lecture', description: 'Newsletters, philosophie, sciences, histoire', backText: 'Curiosité intellectuelle — élargir ses horizons chaque jour', icon: BookOpen, color: 'amber' },
  { name: 'Cinéma', description: 'Passion du 7ème art', backText: 'Analyse narrative & esthétique visuelle', icon: Film, color: 'rose' },
  { name: 'Automobile', description: 'Passion mécanique & design', backText: 'Intérêt pour l\'innovation & le design industriel', icon: Car, color: 'cyan' },
  { name: 'LEGO', description: 'Créativité sans limites', backText: 'Création, patience & résolution de problèmes', icon: Blocks, color: 'amber' },
]

const HAWKING_QUOTE = '"Le plus grand ennemi de la connaissance n\'est pas l\'ignorance, c\'est l\'illusion de la connaissance."'
const HAWKING_AUTHOR = '— Stephen Hawking'

const TYPEWRITER_PHRASES = [
  'Là où la curiosité rencontre l\'ambition',
  'D\'alternance à Grande École',
  'Le travail forge le destin',
  'La rigueur est un choix',
]

const QUICK_FACTS = [
  '🎯 Objectif Grande École',
  '📍 Les Achards, Vendée',
  '🏆 Certification OCI Oracle',
  '💻 OCI Oracle Certified',
  '🚀 Projet Relation-Capable',
]

// ─── Time-based Greeting ────────────────────────────────────────────────

function useTimeGreeting() {
  return useSyncExternalStore(
    (callback) => {
      const interval = setInterval(callback, 60000)
      return () => clearInterval(interval)
    },
    () => {
      const hour = new Date().getHours()
      if (hour >= 5 && hour < 12) return 'Bonjour'
      if (hour >= 12 && hour < 18) return 'Bon après-midi'
      return 'Bonsoir'
    },
    () => 'Bonjour'
  )
}

// ─── Mobile Section Indicator ────────────────────────────────────────────────

function MobileSectionIndicator({ activeSection }: { activeSection: string }) {
  // Use a simple show-key that increments each time a new section appears, then auto-hides
  const [showKey, setShowKey] = useState(0)
  const [currentKey, setCurrentKey] = useState(0)

  // When activeSection changes, trigger show by incrementing showKey via setTimeout (async setState)
  useEffect(() => {
    if (activeSection === 'hero') return
    // Show immediately by incrementing showKey — using queueMicrotask to avoid sync setState lint
    const showTimer = setTimeout(() => {
      setShowKey(k => k + 1)
    }, 0)
    // Auto-hide after 2s
    const hideTimer = setTimeout(() => {
      setCurrentKey(k => k + 1)
    }, 2000)
    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [activeSection])

  const item = NAV_ITEMS.find(n => n.id === activeSection)
  const isVisible = showKey !== currentKey && activeSection !== 'hero' && !!item

  return (
    <AnimatePresence>
      {isVisible && item && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mobile-section-indicator lg:hidden"
        >
          {item.label}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Footer Quote Typewriter Reveal ─────────────────────────────────────────

function FooterQuoteReveal() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [displayText, setDisplayText] = useState('')
  const revealed = useRef(false)

  useEffect(() => {
    if (!isInView || revealed.current) return
    revealed.current = true
    let i = 0
    const timer = setInterval(() => {
      if (i < HAWKING_QUOTE.length) {
        setDisplayText(HAWKING_QUOTE.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, 30)
    return () => clearInterval(timer)
  }, [isInView])

  return (
    <div ref={ref} className="mb-8">
      <p className="text-lg md:text-xl italic text-foreground/70 leading-relaxed max-w-2xl mx-auto">
        {displayText}
        {displayText.length < HAWKING_QUOTE.length && (
          <span className="animate-cursor-blink text-emerald-500 ml-0.5">▎</span>
        )}
      </p>
      <cite className="text-sm text-foreground/50 mt-3 block not-italic font-medium">
        {HAWKING_AUTHOR}
      </cite>
    </div>
  )
}

// ─── Skill Bar with Comparison ──────────────────────────────────────────────

const TECH_SKILLS_AVG = Math.round(SKILLS.techniques.reduce((sum, s) => sum + s.level, 0) / SKILLS.techniques.length)

function SkillBarWithComparison({ name, level, delay = 0, colorClass = 'skill-bar-emerald', description }: { name: string; level: number; delay?: number; colorClass?: string; description?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [expanded, setExpanded] = useState(false)
  const isAboveAvg = level >= TECH_SKILLS_AVG

  return (
    <div ref={ref} className="skill-bar-wrapper relative space-y-2 cursor-pointer" onClick={() => setExpanded(!expanded)}>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs font-mono text-foreground/50">
          {level}%
          <span className={`skill-comparison-arrow ${isAboveAvg ? 'skill-above-avg' : 'skill-below-avg'}`}>
            {isAboveAvg ? ' ▲' : ' ▼'}
          </span>
        </span>
      </div>
      <div className="h-2.5 rounded-full bg-foreground/5 dark:bg-white/5 overflow-hidden relative">
        <motion.div
          className={`h-full rounded-full ${colorClass}`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ delay, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {isInView && (
          <motion.div
            className="absolute top-0 h-full w-8 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full"
            initial={{ left: '-8px' }}
            animate={{ left: `${level}%` }}
            transition={{ delay: delay + 1.2, duration: 0.6 }}
          />
        )}
      </div>
      {/* Tooltip on hover */}
      <div className="skill-tooltip">
        {name} — {level}% {isAboveAvg ? '(≥ moy.)' : '(< moy.)'}
      </div>
      {/* Expandable description */}
      {description && (
        <div className={`skill-expand-content ${expanded ? 'expanded' : ''}`}>
          <p className="text-xs text-foreground/50 leading-relaxed">{description}</p>
        </div>
      )}
    </div>
  )
}

// ─── Animated Background Orbs ────────────────────────────────────────────

function FloatingOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 floating-orbs">
      <div className="orb absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-emerald-500/20 dark:bg-emerald-500/10 blur-[120px] animate-float" />
      <div className="orb absolute top-2/3 right-0 w-80 h-80 rounded-full bg-amber-500/15 dark:bg-amber-500/10 blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
      <div className="orb absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full bg-rose-500/12 dark:bg-rose-500/8 blur-[100px] animate-float" style={{ animationDelay: '4s' }} />
      <div className="orb absolute top-0 right-1/4 w-64 h-64 rounded-full bg-cyan-500/12 dark:bg-cyan-500/8 blur-[80px] animate-float" style={{ animationDelay: '3s' }} />
    </div>
  )
}

// ─── Noise Overlay ────────────────────────────────────────────────────────

function NoiseOverlay() {
  return <div className="noise-overlay" />
}

// ─── Dot Grid Background ──────────────────────────────────────────────────

function DotGrid() {
  return <div className="fixed inset-0 dot-grid pointer-events-none z-0" />
}

// ─── Morphing Blob (Hero) ────────────────────────────────────────────────

function MorphBlob() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      <div
        className="morph-blob w-[400px] h-[400px] md:w-[600px] md:h-[600px] opacity-15 dark:opacity-10"
        style={{
          background: 'linear-gradient(135deg, oklch(0.75 0.18 160 / 40%), oklch(0.75 0.15 80 / 30%))',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="morph-blob absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] opacity-10 dark:opacity-8"
        style={{
          background: 'linear-gradient(225deg, oklch(0.75 0.15 80 / 35%), oklch(0.65 0.2 350 / 25%))',
          filter: 'blur(50px)',
          animationDelay: '-4s',
        }}
      />
    </div>
  )
}

// ─── Hero Spotlight Cursor Effect ─────────────────────────────────────────

function HeroSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero || !spotlightRef.current) return

    const handleMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(600px circle at ${x}px ${y}px, oklch(0.75 0.18 160 / 6%), transparent 60%)`
      }
    }

    const handleLeave = () => {
      if (spotlightRef.current) {
        spotlightRef.current.style.background = 'transparent'
      }
    }

    hero.addEventListener('mousemove', handleMove)
    hero.addEventListener('mouseleave', handleLeave)
    return () => {
      hero.removeEventListener('mousemove', handleMove)
      hero.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return <div ref={spotlightRef} className="hero-spotlight" />
}

// ─── Quick Facts Marquee ──────────────────────────────────────────────────

function QuickFactsMarquee() {
  const facts = [...QUICK_FACTS, ...QUICK_FACTS]
  return (
    <div className="py-4 section-alt">
      <div className="marquee-strip">
        <div className="marquee-content">
          {facts.map((fact, i) => (
            <span key={i} className="inline-flex items-center mx-8 text-sm text-foreground/40 font-medium">
              {fact}
              <span className="ml-8 text-emerald-500/30">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Personality Radar Chart ──────────────────────────────────────────────

function PersonalityRadar() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isInView = useInView(canvasRef, { once: true })
  const [animProgress, setAnimProgress] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1200
    const timer = setInterval(() => {
      start += 16
      const p = Math.min(start / duration, 1)
      setAnimProgress(p)
      if (p >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [isInView])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const size = 200
    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`
    ctx.scale(dpr, dpr)

    const cx = size / 2
    const cy = size / 2
    const maxR = size / 2 - 30
    const traits = PERSONALITY_TRAITS
    const n = traits.length
    const angleStep = (2 * Math.PI) / n

    ctx.clearRect(0, 0, size, size)

    // Grid rings
    for (let ring = 1; ring <= 4; ring++) {
      const r = (maxR * ring) / 4
      ctx.beginPath()
      for (let i = 0; i <= n; i++) {
        const angle = i * angleStep - Math.PI / 2
        const x = cx + r * Math.cos(angle)
        const y = cy + r * Math.sin(angle)
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.strokeStyle = 'rgba(128, 128, 128, 0.12)'
      ctx.lineWidth = 1
      ctx.stroke()
    }

    // Axis lines
    for (let i = 0; i < n; i++) {
      const angle = i * angleStep - Math.PI / 2
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle))
      ctx.strokeStyle = 'rgba(128, 128, 128, 0.08)'
      ctx.lineWidth = 1
      ctx.stroke()
    }

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
    const progress = easeOut(animProgress)

    // Data polygon
    ctx.beginPath()
    for (let i = 0; i <= n; i++) {
      const idx = i % n
      const angle = idx * angleStep - Math.PI / 2
      const r = (maxR * traits[idx].value * progress) / 100
      const x = cx + r * Math.cos(angle)
      const y = cy + r * Math.sin(angle)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()

    const gradient = ctx.createLinearGradient(0, 0, size, size)
    gradient.addColorStop(0, 'rgba(16, 185, 129, 0.12)')
    gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.12)')
    gradient.addColorStop(1, 'rgba(244, 63, 94, 0.12)')
    ctx.fillStyle = gradient
    ctx.fill()

    const strokeGrad = ctx.createLinearGradient(0, 0, size, size)
    strokeGrad.addColorStop(0, 'rgba(16, 185, 129, 0.7)')
    strokeGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.7)')
    strokeGrad.addColorStop(1, 'rgba(244, 63, 94, 0.7)')
    ctx.strokeStyle = strokeGrad
    ctx.lineWidth = 1.5
    ctx.stroke()

    // Dots
    for (let i = 0; i < n; i++) {
      const angle = i * angleStep - Math.PI / 2
      const r = (maxR * traits[i].value * progress) / 100
      const x = cx + r * Math.cos(angle)
      const y = cy + r * Math.sin(angle)
      ctx.beginPath()
      ctx.arc(x, y, 3, 0, 2 * Math.PI)
      ctx.fillStyle = 'oklch(0.75 0.18 160)'
      ctx.fill()
    }

    // Labels
    ctx.font = '9px system-ui, -apple-system, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let i = 0; i < n; i++) {
      const angle = i * angleStep - Math.PI / 2
      const labelR = maxR + 20
      const x = cx + labelR * Math.cos(angle)
      const y = cy + labelR * Math.sin(angle)
      ctx.fillStyle = 'oklch(0.6 0.02 270)'
      ctx.fillText(traits[i].name, x, y)
    }
  }, [animProgress])

  return (
    <div className="personality-radar flex justify-center">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Personnalité : Leadership 80%, Créativité 75%, Empathie 70%, Détermination 90%, Curiosité 85%"
      />
    </div>
  )
}

// ─── Certification Progress Ring ──────────────────────────────────────────

function CertificationProgressRing({ progress }: { progress: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [animatedProgress, setAnimatedProgress] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1500
    const timer = setInterval(() => {
      start += 16
      const p = Math.min(start / duration, 1)
      setAnimatedProgress(p * progress)
      if (p >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, progress])

  const radius = 22
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (animatedProgress / 100) * circumference

  return (
    <div ref={ref} className="progress-ring-glow">
      <svg width="56" height="56" viewBox="0 0 56 56">
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="oklch(0.5 0.02 270 / 15%)"
          strokeWidth="4"
        />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke="oklch(0.75 0.15 80)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="progress-ring-circle"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="progress-label-pulse text-[9px] font-bold text-amber-500 dark:text-amber-400">En cours</span>
      </div>
    </div>
  )
}

// ─── Mock Browser Preview ─────────────────────────────────────────────────

function MockBrowserPreview() {
  return (
    <div className="mock-browser">
      <div className="mock-browser-bar">
        <div className="mock-browser-dot" style={{ background: '#ff5f57' }} />
        <div className="mock-browser-dot" style={{ background: '#ffbd2e' }} />
        <div className="mock-browser-dot" style={{ background: '#28c840' }} />
        <div className="mock-browser-url">relation-capable.vercel.app/dashboard</div>
      </div>
      <div className="mock-browser-preview relative">
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
          <Globe className="w-8 h-8 text-emerald-500" />
        </div>
      </div>
    </div>
  )
}

// ─── Reading Progress Bar with Section Markers + Scroll Velocity ──────────

function ReadingProgressBar() {
  const [progress, setProgress] = useState(0)
  const [passedSections, setPassedSections] = useState<Set<string>>(new Set())
  const [isFast, setIsFast] = useState(false)
  const lastScrollY = useRef(0)
  const lastScrollTime = useRef(Date.now())

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPosition = window.scrollY
      setProgress(totalHeight > 0 ? (scrollPosition / totalHeight) * 100 : 0)

      // Scroll velocity tracking
      const now = Date.now()
      const dt = now - lastScrollTime.current
      if (dt > 0) {
        const dy = Math.abs(scrollPosition - lastScrollY.current)
        const velocity = dy / dt // px per ms
        setIsFast(velocity > 1.5)
      }
      lastScrollY.current = scrollPosition
      lastScrollTime.current = now

      // Check which sections have been passed
      const passed = new Set<string>()
      NAV_ITEMS.forEach((item) => {
        const el = document.getElementById(item.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top < window.innerHeight * 0.5) {
            passed.add(item.id)
          }
        }
      })
      setPassedSections(passed)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1.5">
      <div className="relative h-full bg-foreground/5 dark:bg-white/5">
        <div
          className={isFast ? 'reading-progress-fast h-full' : 'reading-progress-slow h-full'}
          style={{ width: `${progress}%` }}
        />
        {/* Section markers */}
        {NAV_ITEMS.map((item, i) => {
          const position = ((i + 1) / NAV_ITEMS.length) * 100
          const isPassed = passedSections.has(item.id)
          return (
            <div
              key={item.id}
              className={`progress-marker ${isPassed ? 'passed' : ''}`}
              style={{ left: `${position}%` }}
              title={item.label}
            />
          )
        })}
      </div>
    </div>
  )
}

// ─── Back-to-Top Progress Ring ─────────────────────────────────────────────

function BackToTopRing() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPosition = window.scrollY
      const p = totalHeight > 0 ? (scrollPosition / totalHeight) : 0
      setScrollProgress(p)
      setVisible(scrollPosition > 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const radius = 20
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - scrollProgress * circumference

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="back-to-top-ring"
          aria-label="Retour en haut"
        >
          <svg width="48" height="48" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="oklch(0.12 0.01 270 / 80%)"
              stroke="oklch(0.3 0.02 270 / 30%)"
              strokeWidth="2"
              className="dark:fill-[oklch(0.12_0.01_270_/_80%)] dark:stroke-[oklch(1_0_0_/_10%)]"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="oklch(0.75 0.18 160)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.15s linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <ChevronUp className="w-4 h-4 text-emerald-500" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// ─── Floating Action Menu (FAB) ──────────────────────────────────────────

function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    { icon: Mail, label: 'Email', href: 'mailto:rabillerjulien3@gmail.com', color: 'emerald' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/julien-rabiller-3513542b2', color: 'amber', external: true },
    { icon: Phone, label: 'Téléphone', href: 'tel:0767200553', color: 'rose' },
    {
      icon: Download,
      label: 'PDF',
      onClick: () => window.print(),
      color: 'cyan',
    },
    {
      icon: Share2,
      label: 'Partager',
      onClick: () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
          toast.success('Lien copié !', { description: 'Le lien du CV a été copié dans le presse-papiers.', duration: 2000 })
        })
      },
      color: 'emerald',
    },
  ]

  const colorClasses: Record<string, string> = {
    emerald: 'bg-emerald-500/20 text-emerald-500 hover:bg-emerald-500/30 hover:glow-emerald border-emerald-500/30',
    amber: 'bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 hover:glow-amber border-amber-500/30',
    rose: 'bg-rose-500/20 text-rose-500 hover:bg-rose-500/30 hover:glow-rose border-rose-500/30',
    cyan: 'bg-cyan-500/20 text-cyan-500 hover:bg-cyan-500/30 hover:glow-cyan border-cyan-500/30',
  }

  return (
    <div className="fab-container">
      <AnimatePresence>
        {isOpen && (
          <motion.div role="menu" className="flex flex-col gap-2 mb-3 items-center lg:items-start">
            {actions.map((action, i) => {
              const colorClass = colorClasses[action.color] || colorClasses.emerald
              const content = (
                <>
                  <action.icon className="w-4 h-4" />
                  <span className="text-[10px] font-medium">{action.label}</span>
                </>
              )

              return (
                <motion.div
                  key={action.label}
                  role="menuitem"
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                  className="fab-menu-item"
                >
                  {action.href ? (
                    <a
                      href={action.href}
                      target={action.external ? '_blank' : undefined}
                      rel={action.external ? 'noopener noreferrer' : undefined}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border backdrop-blur-sm transition-all duration-200 ${colorClass}`}
                      aria-label={action.label}
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      onClick={action.onClick}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border backdrop-blur-sm transition-all duration-200 ${colorClass}`}
                      aria-label={action.label}
                    >
                      {content}
                    </button>
                  )}
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="ripple-btn p-3.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/30 hover:glow-emerald transition-all duration-300 backdrop-blur-sm shadow-lg"
        animate={{ rotate: isOpen ? 45 : 0 }}
        transition={{ duration: 0.2 }}
        aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu d\'actions'}
        aria-expanded={isOpen}
      >
        <Plus className="w-5 h-5" />
      </motion.button>
    </div>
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

  return <span ref={ref}>{isInView ? count : value}{suffix}</span>
}

// ─── Hero Particles ──────────────────────────────────────────────────────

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

// ─── Confetti ─────────────────────────────────────────────────────────────

function Confetti() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  const colors = ['oklch(0.75 0.18 160)', 'oklch(0.75 0.15 80)', 'oklch(0.65 0.2 350)', 'oklch(0.75 0.12 200)', 'oklch(0.8 0.15 80)']
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: seededRandom(i * 17 + 3) * 100,
    color: colors[i % colors.length],
    delay: seededRandom(i * 7 + 1) * 1.5,
    duration: seededRandom(i * 13 + 5) * 2 + 2,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.x}%`,
            backgroundColor: p.color,
            borderRadius: seededRandom(p.id * 3) > 0.5 ? '50%' : '2px',
            width: `${seededRandom(p.id * 5) * 6 + 4}px`,
            height: `${seededRandom(p.id * 7) * 6 + 4}px`,
            animation: `confetti-fall ${p.duration}s ease-out ${p.delay}s forwards`,
          }}
        />
      ))}
    </div>
  )
}

// ─── Enhanced Section Separator ───────────────────────────────────────────

function SectionSeparator({ variant = 0 }: { variant?: number }) {
  const paths = [
    // Variant 0: Double wave
    <path key="bg" d="M0,40 C150,70 350,10 500,40 C650,70 850,10 1000,40 L1000,80 L0,80 Z" className="fill-background/50 dark:fill-background/30" />,
    <path key="fg" d="M0,50 C150,20 350,80 500,50 C650,20 850,80 1000,50 L1000,80 L0,80 Z" className="fill-background/30 dark:fill-background/15" />,
    // Variant 1: Curved peak
    <path key="bg" d="M0,60 Q250,0 500,60 Q750,0 1000,60 L1000,80 L0,80 Z" className="fill-background/50 dark:fill-background/30" />,
    <path key="fg" d="M0,65 Q250,20 500,65 Q750,20 1000,65 L1000,80 L0,80 Z" className="fill-background/30 dark:fill-background/15" />,
    // Variant 2: Gentle slope
    <path key="bg" d="M0,70 C300,20 700,20 1000,70 L1000,80 L0,80 Z" className="fill-background/50 dark:fill-background/30" />,
    <path key="fg" d="M0,75 C300,40 700,40 1000,75 L1000,80 L0,80 Z" className="fill-background/30 dark:fill-background/15" />,
    // Variant 3: Asymmetric wave
    <path key="bg" d="M0,30 C200,60 400,60 600,30 C800,0 900,40 1000,30 L1000,80 L0,80 Z" className="fill-background/50 dark:fill-background/30" />,
    <path key="fg" d="M0,40 C200,50 400,50 600,40 C800,20 900,50 1000,40 L1000,80 L0,80 Z" className="fill-background/30 dark:fill-background/15" />,
    // Variant 4: Smooth undulation
    <path key="bg" d="M0,50 C100,30 200,70 300,50 C400,30 500,70 600,50 C700,30 800,70 900,50 L1000,50 L1000,80 L0,80 Z" className="fill-background/50 dark:fill-background/30" />,
    <path key="fg" d="M0,55 C100,40 200,65 300,55 C400,40 500,65 600,55 C700,40 800,65 900,55 L1000,55 L1000,80 L0,80 Z" className="fill-background/30 dark:fill-background/15" />,
  ]

  const currentPaths = paths.slice(variant % 5 * 2, variant % 5 * 2 + 2)

  return (
    <div className="section-separator">
      <svg viewBox="0 0 1000 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        {currentPaths}
      </svg>
    </div>
  )
}

// ─── Skill Radar Chart ────────────────────────────────────────────────────

function SkillRadarChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isInView = useInView(canvasRef, { once: true })
  const [animProgress, setAnimProgress] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1500
    const timer = setInterval(() => {
      start += 16
      const p = Math.min(start / duration, 1)
      setAnimProgress(p)
      if (p >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [isInView])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const size = 280
    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`
    ctx.scale(dpr, dpr)

    const cx = size / 2
    const cy = size / 2
    const maxR = size / 2 - 40
    const skills = SKILLS.techniques
    const n = skills.length
    const angleStep = (2 * Math.PI) / n

    ctx.clearRect(0, 0, size, size)

    for (let ring = 1; ring <= 4; ring++) {
      const r = (maxR * ring) / 4
      ctx.beginPath()
      for (let i = 0; i <= n; i++) {
        const angle = i * angleStep - Math.PI / 2
        const x = cx + r * Math.cos(angle)
        const y = cy + r * Math.sin(angle)
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.strokeStyle = 'rgba(128, 128, 128, 0.15)'
      ctx.lineWidth = 1
      ctx.stroke()
    }

    for (let i = 0; i < n; i++) {
      const angle = i * angleStep - Math.PI / 2
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle))
      ctx.strokeStyle = 'rgba(128, 128, 128, 0.1)'
      ctx.lineWidth = 1
      ctx.stroke()
    }

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
    const progress = easeOut(animProgress)

    ctx.beginPath()
    for (let i = 0; i <= n; i++) {
      const idx = i % n
      const angle = idx * angleStep - Math.PI / 2
      const r = (maxR * skills[idx].level * progress) / 100
      const x = cx + r * Math.cos(angle)
      const y = cy + r * Math.sin(angle)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()

    const gradient = ctx.createLinearGradient(0, 0, size, size)
    gradient.addColorStop(0, 'rgba(16, 185, 129, 0.15)')
    gradient.addColorStop(0.5, 'rgba(245, 158, 11, 0.15)')
    gradient.addColorStop(1, 'rgba(244, 63, 94, 0.15)')
    ctx.fillStyle = gradient
    ctx.fill()

    const strokeGrad = ctx.createLinearGradient(0, 0, size, size)
    strokeGrad.addColorStop(0, 'rgba(16, 185, 129, 0.8)')
    strokeGrad.addColorStop(0.5, 'rgba(245, 158, 11, 0.8)')
    strokeGrad.addColorStop(1, 'rgba(244, 63, 94, 0.8)')
    ctx.strokeStyle = strokeGrad
    ctx.lineWidth = 2
    ctx.stroke()

    for (let i = 0; i < n; i++) {
      const angle = i * angleStep - Math.PI / 2
      const r = (maxR * skills[i].level * progress) / 100
      const x = cx + r * Math.cos(angle)
      const y = cy + r * Math.sin(angle)
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, 2 * Math.PI)
      ctx.fillStyle = 'oklch(0.75 0.18 160)'
      ctx.fill()
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 1.5
      ctx.stroke()
    }

    ctx.font = '11px system-ui, -apple-system, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    for (let i = 0; i < n; i++) {
      const angle = i * angleStep - Math.PI / 2
      const labelR = maxR + 28
      const x = cx + labelR * Math.cos(angle)
      const y = cy + labelR * Math.sin(angle)
      const shortNames = ['IA', 'BDD', 'OCI', 'No-Code', 'Office', 'Négo.', 'Éloquence']
      ctx.fillStyle = 'oklch(0.6 0.02 270)'
      ctx.fillText(shortNames[i] || skills[i].name, x, y)
    }
  }, [animProgress])

  return (
    <div className="radar-chart flex justify-center">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Compétences techniques : IA 85%, BDD 80%, OCI 75%, No-Code 85%, Office 90%, Négociation 88%, Éloquence 85%"
      />
    </div>
  )
}

// ─── Section Progress Line (scroll-driven per-section) ──────────────────

function SectionProgressLine({ sectionId }: { sectionId: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById(sectionId)
      if (!el) return
      const rect = el.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const sectionHeight = rect.height
      // Calculate how much of the section has been scrolled through
      const visibleTop = Math.max(0, windowHeight - rect.top)
      const scrolled = Math.min(1, Math.max(0, visibleTop / (sectionHeight + windowHeight * 0.5)))
      setProgress(scrolled * 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionId])

  return (
    <div className="section-progress-line">
      <div className="section-progress-fill" style={{ height: `${progress}%` }} />
    </div>
  )
}

// ─── Section Wrapper with scroll animation + glow ─────────────────────────

const SECTION_LABELS: Record<string, string> = {
  hero: 'Accueil',
  about: 'À propos',
  parcours: 'Parcours',
  experience: 'Expérience',
  competences: 'Compétences',
  certifications: 'Certifications',
  motivation: 'Motivation',
  projets: 'Projets',
  interets: 'Intérêts',
  contact: 'Contact',
}

const SECTION_ACCENTS: Record<string, string> = {
  hero: '',
  about: 'section-accent-emerald',
  parcours: 'section-accent-amber',
  experience: 'section-accent-rose',
  competences: 'section-accent-cyan',
  certifications: 'section-accent-emerald',
  motivation: 'section-accent-amber',
  projets: 'section-accent-rose',
  interets: 'section-accent-cyan',
  contact: 'section-accent-emerald',
}

function Section({ id, children, className = '', alt = false, activeSection }: { id: string; children: React.ReactNode; className?: string; alt?: boolean; activeSection?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const isActive = activeSection === id
  const accentClass = SECTION_ACCENTS[id] || ''

  return (
    <motion.section
      id={id}
      ref={ref}
      aria-label={SECTION_LABELS[id] || id}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative py-20 md:py-28 ${alt ? 'section-alt' : ''} ${isInView ? 'section-glow' : ''} ${accentClass ? 'section-gradient-accent ' + accentClass : ''} ${isActive ? 'section-active-glow' : ''} ${className}`}
    >
      {/* Section entry line animation */}
      <div className={`section-enter-line ${isInView ? 'section-entered' : ''}`} />
      {/* Per-section scroll progress indicator */}
      <SectionProgressLine sectionId={id} />
      {children}
    </motion.section>
  )
}

// ─── Section Title ───────────────────────────────────────────────────────

function SectionTitle({ children, subtitle, icon: Icon, number }: { children: React.ReactNode; subtitle?: string; icon?: React.ElementType; number?: string }) {
  return (
    <div className="mb-12 md:mb-16 text-center">
      <motion.div
        className="flex items-center justify-center gap-3 mb-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-emerald-500/60" />
        {number && <SectionNumberBadge number={number} />}
        {Icon && <Icon className="w-5 h-5 text-emerald-500/60" />}
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-500/60" />
      </motion.div>
      <motion.h2
        className="text-3xl md:text-4xl font-bold gradient-text inline-block section-title-wrapper"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="section-underline"
      />
      {subtitle && (
        <motion.p
          className="mt-3 text-foreground/60 text-lg"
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

// ─── Custom Cursor ──────────────────────────────────────────────────────────

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return

    const handleMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
      setVisible(true)
    }

    const handleEnter = () => setVisible(true)
    const handleLeave = () => setVisible(false)

    const handleHoverCheck = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = target.closest('a, button, [role="button"], input, textarea, select, .cursor-glow')
      setHovering(!!isInteractive)
    }

    const handleMouseDown = () => {
      if (cursorRef.current) cursorRef.current.classList.add('clicking')
    }
    const handleMouseUp = () => {
      if (cursorRef.current) cursorRef.current.classList.remove('clicking')
    }

    document.addEventListener('mousemove', handleMove)
    document.addEventListener('mousemove', handleHoverCheck)
    document.addEventListener('mouseenter', handleEnter)
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      document.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mousemove', handleHoverCheck)
      document.removeEventListener('mouseenter', handleEnter)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${visible ? 'visible' : ''} ${hovering ? 'hovering' : ''}`}
      aria-hidden="true"
    />
  )
}

// ─── Konami Code Easter Egg ──────────────────────────────────────────────────

function useKonamiCode(callback: () => void) {
  const sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
  const indexRef = useRef(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === sequence[indexRef.current]) {
        indexRef.current++
        if (indexRef.current === sequence.length) {
          callback()
          indexRef.current = 0
        }
      } else {
        indexRef.current = 0
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [callback])
}

// ─── Keyboard Shortcuts Modal ────────────────────────────────────────────

function KeyboardShortcutsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="shortcuts-modal-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="shortcuts-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-foreground">⌨️ Raccourcis clavier</h3>
              <button onClick={onClose} className="p-1 rounded-lg hover:bg-foreground/10 transition-colors" aria-label="Fermer">
                <X className="w-4 h-4 text-foreground/50" />
              </button>
            </div>
            <div className="space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs">
                  <span className="text-foreground/70">{item.label}</span>
                  <span className="kbd">{item.key}</span>
                </div>
              ))}
              <div className="border-t border-foreground/10 my-2" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-foreground/70">Raccourcis</span>
                <span className="kbd">?</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-foreground/70">Mode sombre</span>
                <span className="kbd">D</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Navigation ──────────────────────────────────────────────────────────

function Navigation({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showShortcuts, setShowShortcuts] = useState(false)
  const { theme, setTheme } = useTheme()
  const mounted = useMounted()

  const handleCloseShortcuts = useCallback(() => setShowShortcuts(false), [])

  return (
    <>
      <KeyboardShortcutsModal isOpen={showShortcuts} onClose={handleCloseShortcuts} />

      {/* Desktop side dots + theme toggle */}
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3 items-center">
        {NAV_ITEMS.map((item) => {
          const ItemIcon = item.icon
          const isActive = activeSection === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-dot-wrapper group relative flex items-center gap-3"
              aria-label={item.label}
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-3.5 h-3.5 bg-emerald-500 nav-dot-active'
                    : 'w-2.5 h-2.5 bg-foreground/30 group-hover:bg-foreground/60'
                }`}
              />
              <div className="nav-tooltip">
                <div className="nav-tooltip-icon">
                  <ItemIcon className="w-2.5 h-2.5 text-emerald-500" />
                </div>
                {item.label}
              </div>
            </a>
          )
        })}
        {mounted && (
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="ripple-btn mt-4 p-2 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
            aria-label="Changer le thème"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-foreground/70" />}
          </button>
        )}
        <button
          onClick={() => setShowShortcuts(!showShortcuts)}
          className="ripple-btn mt-2 p-2 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
          aria-label="Raccourcis clavier"
        >
          <Keyboard className="w-4 h-4 text-foreground/50" />
        </button>
      </nav>

      {/* Mobile top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 lg:hidden">
        <div className="glass mx-4 mt-4 rounded-2xl px-4 py-3 flex items-center justify-between">
          <a href="#hero" className="text-sm font-semibold gradient-text" aria-label="Retour à l'accueil">JR</a>
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="ripple-btn p-1.5 rounded-lg hover:bg-foreground/10 transition-colors"
                aria-label="Changer le thème"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-foreground/60" />}
              </button>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="ripple-btn p-1 text-foreground/60 hover:text-foreground transition-colors"
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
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
                      className={`text-sm px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                        activeSection === item.id
                          ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                          : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="kbd">{item.key}</span>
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

  const greeting = useTimeGreeting()

  const [displayText, setDisplayText] = useState('')
  const twState = useRef({ phraseIndex: 0, isDeleting: false, text: '' })

  useEffect(() => {
    const schedule = (ms: number) => setTimeout(step, ms)

    const step = () => {
      const s = twState.current
      const phrase = TYPEWRITER_PHRASES[s.phraseIndex]

      if (!s.isDeleting) {
        s.text = phrase.slice(0, s.text.length + 1)
        setDisplayText(s.text)
        if (s.text.length >= phrase.length) {
          s.isDeleting = true
          schedule(2500)
        } else {
          schedule(50)
        }
      } else {
        s.text = s.text.slice(0, -1)
        setDisplayText(s.text)
        if (s.text.length === 0) {
          s.isDeleting = false
          s.phraseIndex = (s.phraseIndex + 1) % TYPEWRITER_PHRASES.length
          schedule(400)
        } else {
          schedule(30)
        }
      }
    }

    const id = schedule(800)
    return () => clearTimeout(id)
  }, [])

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Mesh Background */}
      <div className="hero-mesh-bg" />

      {/* Parallax depth layers */}
      <ParallaxDepthLayers />

      {/* Hero Spotlight Cursor Effect */}
      <HeroSpotlight />

      {/* Morphing blob */}
      <MorphBlob />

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
        {/* Time-based greeting */}
        <motion.p
          className="text-sm md:text-base text-emerald-500/80 dark:text-emerald-400/80 font-medium mb-4 tracking-wide"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.5 }}
        >
          {greeting} 👋
        </motion.p>

        {/* Avatar with rotating border */}
        <motion.div
          className="mx-auto mb-8 w-28 h-28 rotating-border flex items-center justify-center"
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

        {/* Cycling typewriter catchphrase */}
        <motion.p
          className="text-lg md:text-xl text-foreground/60 max-w-xl mx-auto mb-8 h-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {displayText}
          <span className="animate-cursor-blink text-emerald-500 ml-0.5">▎</span>
        </motion.p>

        {/* Quick badges */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 px-3 py-1">
            <GraduationCap className="w-3 h-3 mr-1" /> BTS NDRC
          </Badge>
          <Badge variant="secondary" className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30 px-3 py-1">
            <Award className="w-3 h-3 mr-1" /> Certification OCI
          </Badge>
          <Badge variant="secondary" className="bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30 px-3 py-1">
            <Target className="w-3 h-3 mr-1" /> CPGE ATS
          </Badge>
          <Badge variant="secondary" className="bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20 px-3 py-1">
            <MapPin className="w-3 h-3 mr-1" /> Les Achards, Vendée
          </Badge>
        </motion.div>

        {/* Availability indicator */}
        <motion.div
          className="flex items-center justify-center gap-2 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <span className="availability-ring w-3 h-3 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-dot" />
          </span>
          <span className="availability-text text-xs text-foreground/50">Disponible pour la rentrée 2025</span>
        </motion.div>

        {/* Reading time badge */}
        <motion.div
          className="flex justify-center mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          <span className="reading-time-badge">
            <BookOpen className="w-3 h-3" />
            Lecture ~3 min
            <Clock className="w-3 h-3 opacity-50" />
          </span>
        </motion.div>

        {/* Scroll indicator */}
        <ScrollIndicator />

      </motion.div>
    </section>
  )
}

// ─── Scroll Indicator with Bounce Pause ─────────────────────────────────────

function ScrollIndicator() {
  const [hasScrolled, setHasScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) setHasScrolled(true)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.div
      className="flex flex-col items-center gap-2 text-foreground/40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2 }}
    >
      <span className="text-xs tracking-widest uppercase">Découvrir</span>
      <motion.div
        className={hasScrolled ? 'scroll-bounce-paused' : 'scroll-bounce-active'}
      >
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </motion.div>
  )
}

// ─── Values Wheel ────────────────────────────────────────────────────────

function ValuesWheel() {
  const values = [
    { name: 'Ambition', icon: Rocket, color: 'emerald' },
    { name: 'Curiosité', icon: Compass, color: 'amber' },
    { name: 'Rigueur', icon: Shield, color: 'rose' },
    { name: 'Empathie', icon: Heart, color: 'cyan' },
  ]

  const colorMap: Record<string, string> = {
    emerald: 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/15',
    amber: 'text-amber-500 dark:text-amber-400 bg-amber-500/15',
    rose: 'text-rose-500 dark:text-rose-400 bg-rose-500/15',
    cyan: 'text-cyan-500 dark:text-cyan-400 bg-cyan-500/15',
  }

  const radius = 70

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[200px] h-[200px]">
        {/* Rotating ring */}
        <div className="absolute inset-4 rounded-full border border-dashed border-emerald-500/20 dark:border-emerald-500/15 values-wheel-spin" />

        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-emerald-500" />
          </div>
        </div>

        {/* Values positioned in circle */}
        {values.map((value, i) => {
          const angle = (i * 360) / values.length - 90
          const rad = (angle * Math.PI) / 180
          const x = 100 + radius * Math.cos(rad)
          const y = 100 + radius * Math.sin(rad)

          return (
            <motion.div
              key={value.name}
              className="absolute flex flex-col items-center gap-1"
              style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: 'translate(-50%, -50%)',
              }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.4, type: 'spring' }}
            >
              <div className={`w-10 h-10 rounded-xl ${colorMap[value.color]} flex items-center justify-center`}>
                <value.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold text-foreground/70 whitespace-nowrap">{value.name}</span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Achievement Bar ─────────────────────────────────────────────────────

function AchievementBar() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="animated-border corner-accent p-5 mt-8"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="trophy-animate">
          <Trophy className="w-6 h-6 text-amber-500 dark:text-amber-400" />
        </div>
        <div>
          <h3 className="font-bold text-foreground text-sm">Parcours atypique</h3>
          <p className="text-xs text-foreground/50">Alternance + contrat étudiant en parallèle</p>
        </div>
      </div>
      <div className="h-3 rounded-full bg-foreground/5 dark:bg-white/5 overflow-hidden">
        {isInView && (
          <div className="h-full rounded-full achievement-bar-fill bg-gradient-to-r from-amber-500 via-emerald-500 to-cyan-500" />
        )}
      </div>
    </motion.div>
  )
}

// ─── About Section ───────────────────────────────────────────────────────

function AboutSection({ activeSection }: { activeSection: string }) {
  const stats = [
    { value: 20, suffix: '', label: 'ans', icon: Calendar, color: 'emerald' },
    { value: 5, suffix: '+', label: 'Expériences pro', icon: Briefcase, color: 'rose' },
    { value: 1, suffix: '', label: 'Certification obtenue', icon: BadgeCheck, color: 'cyan' },
  ]

  const colorClasses: Record<string, { icon: string; hoverGlow: string; bg: string }> = {
    emerald: { icon: 'text-emerald-500 dark:text-emerald-400', hoverGlow: 'hover:glow-emerald', bg: 'bg-emerald-500/10' },
    amber: { icon: 'text-amber-500 dark:text-amber-400', hoverGlow: 'hover:glow-amber', bg: 'bg-amber-500/10' },
    rose: { icon: 'text-rose-500 dark:text-rose-400', hoverGlow: 'hover:glow-rose', bg: 'bg-rose-500/10' },
    cyan: { icon: 'text-cyan-500 dark:text-cyan-400', hoverGlow: 'hover:glow-cyan', bg: 'bg-cyan-500/10' },
  }

  return (
    <Section id="about" alt activeSection={activeSection}>
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle subtitle="Qui suis-je ?" icon={Star} number="01">À propos</SectionTitle>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-foreground/90 leading-relaxed mb-4">
              Étudiant de <span className="text-emerald-500 dark:text-emerald-400 font-semibold highlight-keyword highlight-keyword-emerald">20 ans</span> basé aux Achards en Vendée,
              je termine actuellement mon <span className="text-amber-500 dark:text-amber-400 font-semibold highlight-keyword highlight-keyword-amber">BTS NDRC en alternance</span>.
            </p>
            <p className="text-lg text-foreground/90 leading-relaxed mb-4">
              Animé par une curiosité insatiable et une ambition de toujours aller plus loin,
              je vise l&apos;entrée en <span className="text-cyan-500 dark:text-cyan-400 font-semibold highlight-keyword highlight-keyword-cyan">CPGE ATS</span> pour intégrer
              une <span className="gradient-text font-semibold highlight-keyword highlight-keyword-gradient">grande école de commerce</span>.
            </p>
            <p className="text-foreground/70 leading-relaxed">
              Mon parcours atypique — alternance, contrats étudiants en parallèle, emplois saisonniers, coaching —
              m&apos;a forgé un profil complet, entre rigueur académique et expérience terrain.
            </p>
          </motion.div>

          {/* Stats with animated counters + values wheel + achievement */}
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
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
                    className={`animated-border corner-accent tilt-card p-6 text-center cursor-default transition-all duration-300 ${colors.hoverGlow}`}
                    onMouseMove={(e) => {
                      const el = e.currentTarget
                      const rect = el.getBoundingClientRect()
                      const x = e.clientX - rect.left
                      const y = e.clientY - rect.top
                      const centerX = rect.width / 2
                      const centerY = rect.height / 2
                      const rotateX = ((y - centerY) / centerY) * -4
                      const rotateY = ((x - centerX) / centerX) * 4
                      el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
                    }}
                  >
                    <div className={`w-10 h-10 mx-auto mb-3 rounded-xl ${colors.bg} flex items-center justify-center`}>
                      <stat.icon className={`w-5 h-5 ${colors.icon}`} />
                    </div>
                    <div className="text-2xl font-bold gradient-text">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-foreground/60 mt-1">{stat.label}</div>
                  </motion.div>
                )
              })}
            </div>

            {/* Values Wheel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-sm font-semibold text-foreground/60 text-center mb-4">Valeurs fondamentales</h3>
              <ValuesWheel />
            </motion.div>

            {/* Personality Radar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-sm font-semibold text-foreground/60 text-center mb-4">Personnalité</h3>
              <PersonalityRadar />
            </motion.div>

            {/* Achievement Bar */}
            <AchievementBar />
          </div>
        </div>
      </div>
    </Section>
  )
}

// ─── Education Section (with timeline draw animation) ─────────────────────

function EducationSection({ activeSection }: { activeSection: string }) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [lineHeight, setLineHeight] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return
      const rect = timelineRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const totalHeight = rect.height
      const visibleTop = Math.max(0, windowHeight - rect.top)
      const progress = Math.min(1, Math.max(0, visibleTop / totalHeight))
      setLineHeight(progress * 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Section id="parcours" activeSection={activeSection}>
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle subtitle="Mon chemin académique" icon={GraduationCap} number="02">Parcours</SectionTitle>

        <div ref={timelineRef} className="relative">
          {/* Timeline background line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-foreground/5 dark:bg-white/5" />
          {/* Animated timeline line */}
          <div
            className="absolute left-[19px] top-0 w-0.5"
            style={{
              height: `${lineHeight}%`,
              background: 'linear-gradient(to bottom, oklch(0.75 0.12 200 / 60%), oklch(0.75 0.18 160 / 60%) 50%, oklch(0.75 0.15 80 / 60%))',
              transition: 'height 0.1s linear',
            }}
          />

          {/* Timeline traveling pulse dots */}
          {EDUCATION.map((_, i) => i < EDUCATION.length - 1 ? (
            <div
              key={`pulse-${i}`}
              className="timeline-pulse-dot"
              style={{
                animation: `timeline-pulse-travel ${3 + i * 0.5}s linear ${i * 2}s infinite`,
                top: `${(i / EDUCATION.length) * 100}%`,
              }}
            />
          ) : null)}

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
              <div className={`absolute left-5 top-1 w-6 h-6 rounded-full flex items-center justify-center z-10 ${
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
              <div className={`animated-border card-glow-in p-6 ${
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

function ExperienceSection({ activeSection }: { activeSection: string }) {
  const colorMap: Record<string, string> = {
    emerald: 'hover:glow-emerald',
    amber: 'hover:glow-amber',
    rose: 'hover:glow-rose',
    cyan: 'hover:glow-cyan',
  }
  const iconColorMap: Record<string, string> = {
    emerald: 'text-emerald-500 dark:text-emerald-400 bg-emerald-500/15',
    amber: 'text-amber-500 dark:text-amber-400 bg-amber-500/15',
    rose: 'text-rose-500 dark:text-rose-400 bg-rose-500/15',
    cyan: 'text-cyan-500 dark:text-cyan-400 bg-cyan-500/15',
  }
  const borderColorMap: Record<string, string> = {
    emerald: 'hover:border-emerald-500/30',
    amber: 'hover:border-amber-500/30',
    rose: 'hover:border-rose-500/30',
    cyan: 'hover:border-cyan-500/30',
  }

  return (
    <Section id="experience" alt activeSection={activeSection}>
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle subtitle="Ce qui m'a construit" icon={Briefcase} number="03">Expérience</SectionTitle>

        <div className="grid md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`experience-card-wrapper animated-border glass-hover tilt-card p-6 transition-all duration-300 ${colorMap[exp.color] || ''} ${borderColorMap[exp.color] || ''}`}
              onMouseMove={(e) => {
                const el = e.currentTarget
                const rect = el.getBoundingClientRect()
                const x = e.clientX - rect.left
                const y = e.clientY - rect.top
                const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -3
                const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 3
                el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)'
              }}
            >
              {/* Experience Tooltip */}
              <div className={`experience-tooltip experience-tooltip-border-${exp.color}`}>
                <div className="experience-tooltip-period">{exp.period}</div>
                <div className="font-semibold">{exp.title}</div>
                <div className="experience-tooltip-achievement">{exp.achievement}</div>
              </div>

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
                      <Badge key={tag} variant="secondary" className="text-xs bg-foreground/5 border-foreground/10 text-foreground/70 badge-hover-animate">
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

// ─── Skills Section (with tooltips) ──────────────────────────────────────

function SkillBar({ name, level, delay = 0, colorClass = 'skill-bar-emerald', description }: { name: string; level: number; delay?: number; colorClass?: string; description?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [expanded, setExpanded] = useState(false)

  return (
    <div ref={ref} className="skill-bar-wrapper relative space-y-2 cursor-pointer" onClick={() => setExpanded(!expanded)}>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs font-mono text-foreground/50">{level}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-foreground/5 dark:bg-white/5 overflow-hidden relative">
        <motion.div
          className={`h-full rounded-full ${colorClass}`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ delay, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {isInView && (
          <motion.div
            className="absolute top-0 h-full w-8 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full"
            initial={{ left: '-8px' }}
            animate={{ left: `${level}%` }}
            transition={{ delay: delay + 1.2, duration: 0.6 }}
          />
        )}
      </div>
      {/* Tooltip on hover */}
      <div className="skill-tooltip">
        {name} — {level}%
      </div>
      {/* Expandable description */}
      {description && (
        <div className={`skill-expand-content ${expanded ? 'expanded' : ''}`}>
          <p className="text-xs text-foreground/50 leading-relaxed">{description}</p>
        </div>
      )}
    </div>
  )
}

function SkillsSection({ activeSection }: { activeSection: string }) {
  const [skillView, setSkillView] = useState<'bars' | 'radar'>('bars')
  const skillColors = [
    'skill-bar-emerald',
    'skill-bar-amber',
    'skill-bar-rose',
    'skill-bar-cyan',
    'skill-bar-emerald',
    'skill-bar-amber',
    'skill-bar-rose',
  ]

  const softColorMap: Record<string, { icon: string; bg: string; border: string }> = {
    emerald: { icon: 'text-emerald-500 dark:text-emerald-400', bg: 'bg-emerald-500/10', border: 'hover:border-emerald-500/30' },
    amber: { icon: 'text-amber-500 dark:text-amber-400', bg: 'bg-amber-500/10', border: 'hover:border-amber-500/30' },
    rose: { icon: 'text-rose-500 dark:text-rose-400', bg: 'bg-rose-500/10', border: 'hover:border-rose-500/30' },
    cyan: { icon: 'text-cyan-500 dark:text-cyan-400', bg: 'bg-cyan-500/10', border: 'hover:border-cyan-500/30' },
  }

  return (
    <Section id="competences" activeSection={activeSection}>
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle subtitle="Ce que je maîtrise" icon={Brain} number="04">Compétences</SectionTitle>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Technical skills bars */}
          <div className="animated-border p-6 md:col-span-2">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Brain className="w-5 h-5 text-emerald-500" />
              Compétences techniques
              <SkillViewToggle view={skillView} onChange={setSkillView} />
            </h3>
            {skillView === 'bars' ? (
            <div className="space-y-4">
              {SKILLS.techniques.map((skill, i) => (
                <SkillBarWithComparison
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={i * 0.1}
                  colorClass={skillColors[i % skillColors.length]}
                  description={skill.description}
                />
              ))}
            </div>
            ) : (
              <div className="flex justify-center py-4">
                <SkillRadarChart />
              </div>
            )}
          </div>

          {/* Right column: Radar + Languages + Soft skills */}
          <div className="space-y-6">
            <div className="animated-border p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-500" />
                Vue d&apos;ensemble
              </h3>
              <SkillRadarChart />
            </div>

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

            <div className="animated-border p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" />
                Soft Skills
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {SKILLS.soft.map((skill, i) => {
                  const colors = softColorMap[skill.color] || softColorMap.emerald
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.4 }}
                      whileHover={{ scale: 1.08 }}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl bg-foreground/5 border border-foreground/5 ${colors.border} transition-colors cursor-default`}
                    >
                      <div className={`w-8 h-8 rounded-lg ${colors.bg} flex items-center justify-center`}>
                        <skill.icon className={`w-4 h-4 ${colors.icon}`} />
                      </div>
                      <span className="text-xs text-foreground/70 text-center font-medium">{skill.name}</span>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

// ─── Certifications Section ──────────────────────────────────────────────

function CertificationsSection({ activeSection }: { activeSection: string }) {
  return (
    <Section id="certifications" alt activeSection={activeSection}>
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle subtitle="Mes certifications officielles" icon={BadgeCheck} number="05">Certifications</SectionTitle>

        <div className="space-y-6">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className={`animated-border p-6 ${cert.color === 'emerald' ? 'hover:glow-emerald' : 'hover:glow-amber'} transition-all duration-300`}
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
                <div className="flex flex-col items-center gap-2">
                  {cert.progress ? (
                    <div className="relative">
                      <CertificationProgressRing progress={cert.progress} />
                    </div>
                  ) : (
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
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─── Motivation Section ──────────────────────────────────────────────────

function MotivationSection({ activeSection }: { activeSection: string }) {
  const motivations = [
    {
      title: 'Dépasser mes limites',
      description: 'La CPGE ATS représente le défi académique que je recherche. Je suis prêt à franchir un palier d\'exigence supérieur et à donner le meilleur de moi-même.',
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
    <Section id="motivation" activeSection={activeSection}>
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle subtitle="Pourquoi la CPGE ATS ?" icon={Lightbulb} number="06">Motivation</SectionTitle>

        <div className="grid md:grid-cols-3 gap-6">
          {motivations.map((item, i) => {
            const colors = colorMap[item.color] || colorMap.emerald
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className={`animated-border corner-accent tilt-card p-6 text-center ${colors.glow} transition-all duration-300`}
                onMouseMove={(e) => {
                  const el = e.currentTarget
                  const rect = el.getBoundingClientRect()
                  const x = e.clientX - rect.left
                  const y = e.clientY - rect.top
                  const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5
                  const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5
                  el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)'
                }}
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
          className="mt-10 animated-border glass-hover p-8 text-center"
        >
          <p className="text-lg text-foreground/70 leading-relaxed">
            Mon ambition n\'est pas un choix de circonstance — c\'est une conviction profonde.
            La CPGE ATS est le tremplin qui me donnera les moyens de ma détermination.
          </p>
        </motion.div>

        {/* Rotating motivational quotes */}
        <QuoteRotation />
      </div>
    </Section>
  )
}

// ─── Projects Section ────────────────────────────────────────────────────

function ProjectsSection({ activeSection }: { activeSection: string }) {
  return (
    <Section id="projets" alt activeSection={activeSection}>
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle subtitle="Ce que j'ai construit" icon={Lightbulb} number="07">Projets</SectionTitle>

        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="animated-border p-8 md:p-10 hover:glow-emerald transition-all duration-300 project-card-wrapper relative"
          >
            {/* Featured badge */}
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 badge-hover-animate">
                <Sparkles className="w-3 h-3 mr-1" /> Projet phare
              </Badge>
            </div>

            {/* Hover tooltip */}
            <div className="project-tooltip">
              Aperçu disponible — Cliquez pour visiter
            </div>

            <div className="flex flex-col md:flex-row items-start gap-5">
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
                {/* Live status dot */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="live-dot">
                    <span className="live-dot-circle" />
                    En développement
                  </span>
                </div>
                <p className="text-foreground/60 leading-relaxed mb-5 text-base">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 badge-hover-animate">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              {/* Live preview thumbnail */}
              <div className="w-full md:w-64 shrink-0">
                <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label="Voir le projet en ligne">
                  <MockBrowserPreview />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

// ─── Interests Section ───────────────────────────────────────────────────

// ─── Parallax Interest Card (with 3D flip) ──────────────────────────────────────

function ParallaxInterestCard({ interest, index, scrollYProgress }: { interest: typeof INTERESTS[0]; index: number; scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const colorMap: Record<string, { bg: string; text: string; glow: string }> = {
    emerald: { bg: 'bg-emerald-500/15', text: 'text-emerald-500 dark:text-emerald-400', glow: 'hover:glow-emerald' },
    amber: { bg: 'bg-amber-500/15', text: 'text-amber-500 dark:text-amber-400', glow: 'hover:glow-amber' },
    rose: { bg: 'bg-rose-500/15', text: 'text-rose-500 dark:text-rose-400', glow: 'hover:glow-rose' },
    cyan: { bg: 'bg-cyan-500/15', text: 'text-cyan-500 dark:text-cyan-400', glow: 'hover:glow-cyan' },
  }
  const colors = colorMap[interest.color] || colorMap.emerald
  const yOffset = useTransform(scrollYProgress, [0, 1], [15 - index * 7, -15 + index * 7])

  return (
    <motion.div
      key={interest.name}
      style={{ y: yOffset }}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`interest-flip-card ${isFlipped ? 'interest-flip-active' : ''}`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className="interest-flip-inner">
        {/* Front face */}
        <div className={`interest-flip-front animated-border p-5 text-center cursor-pointer transition-all duration-300 ${colors.glow}`}>
          <motion.div
            className={`w-12 h-12 mx-auto rounded-xl ${colors.bg} flex items-center justify-center mb-3`}
            whileHover={{ rotate: [0, -10, 10, -5, 0] }}
            transition={{ duration: 0.5 }}
          >
            <interest.icon className={`w-6 h-6 ${colors.text}`} />
          </motion.div>
          <h3 className="font-semibold text-sm text-foreground">{interest.name}</h3>
          <p className="text-xs text-foreground/50 mt-1 leading-relaxed">{interest.description}</p>
        </div>
        {/* Back face */}
        <div className={`interest-flip-back animated-border p-5 text-center ${colors.glow}`}>
          <div className={`w-10 h-10 mx-auto rounded-xl ${colors.bg} flex items-center justify-center mb-2`}>
            <interest.icon className={`w-5 h-5 ${colors.text}`} />
          </div>
          <h3 className="font-semibold text-xs text-foreground mb-1">{interest.name}</h3>
          <p className="text-[11px] text-foreground/60 leading-relaxed">{interest.backText}</p>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Interests Section ───────────────────────────────────────────────────

function InterestsSection({ activeSection }: { activeSection: string }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  return (
    <Section id="interets" activeSection={activeSection}>
      <div ref={sectionRef} className="max-w-4xl mx-auto px-6">
        <SectionTitle subtitle="Ce qui me passionne" icon={Heart} number="08">Centres d&apos;intérêt</SectionTitle>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {INTERESTS.map((interest, i) => (
            <ParallaxInterestCard key={interest.name} interest={interest} index={i} scrollYProgress={scrollYProgress} />
          ))}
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
      toast.success('Email copié !', {
        description: email,
        duration: 2000,
      })
      setTimeout(() => setCopied(false), 2000)
    })
  }, [email])

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 text-xs text-foreground/50 hover:text-emerald-500 transition-colors mt-1 min-h-[32px] px-2"
      aria-label="Copier l'adresse email"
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

function ShareCVButton() {
  const [shared, setShared] = useState(false)

  const handleShare = useCallback(() => {
    // Try Web Share API first, fallback to clipboard
    if (navigator.share) {
      navigator.share({
        title: 'CV Numérique — Julien Rabiller',
        text: 'Découvrez le CV numérique de Julien Rabiller',
        url: window.location.href,
      }).catch(() => {
        // User cancelled or share failed — fallback to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
          setShared(true)
          toast.success('Lien copié dans le presse-papiers', {
            description: 'Le lien du CV a été copié.',
            duration: 2500,
          })
          setTimeout(() => setShared(false), 2500)
        })
      })
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href).then(() => {
        setShared(true)
        toast.success('Lien copié dans le presse-papiers', {
          description: 'Le lien du CV a été copié dans le presse-papiers.',
          duration: 2500,
        })
        setTimeout(() => setShared(false), 2500)
      })
    }
  }, [])

  return (
    <button
      onClick={handleShare}
      className="ripple-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25 hover:glow-amber transition-all duration-300 font-medium text-sm"
    >
      {shared ? (
        <>
          <Check className="w-4 h-4" />
          Lien copié !
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4" />
          Partager ce CV
        </>
      )}
    </button>
  )
}

function ContactSection({ onConfetti, activeSection }: { onConfetti: () => void; activeSection: string }) {
  return (
    <Section id="contact" alt activeSection={activeSection}>
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle subtitle="Restons en contact" icon={Mail} number="09">Contact<TypingIndicator /></SectionTitle>

        <div className="grid sm:grid-cols-3 gap-4">
          <motion.a
            href="mailto:rabillerjulien3@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0, duration: 0.5 }}
            whileHover={{ y: -4, scale: 1.02 }}
            onHoverStart={onConfetti}
            className="animated-border p-6 text-center hover:glow-emerald transition-all duration-300 group"
          >
            <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-500/15 flex items-center justify-center mb-3 group-hover:bg-emerald-500/25 transition-colors">
              <Mail className="w-5 h-5 text-emerald-500" />
            </div>
            <h3 className="font-semibold text-sm text-foreground mb-1">Email</h3>
            <p className="text-xs text-foreground/50 break-all">rabillerjulien3@gmail.com</p>
            <div onClick={(e) => e.preventDefault()}>
              <CopyEmailButton email="rabillerjulien3@gmail.com" />
            </div>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/julien-rabiller-3513542b2"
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
            <h3 className="font-semibold text-sm text-foreground mb-1">LinkedIn</h3>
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
            <h3 className="font-semibold text-sm text-foreground mb-1">Téléphone</h3>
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

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => window.print()}
            className="ripple-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 hover:glow-emerald transition-all duration-300 font-medium text-sm"
          >
            <Download className="w-4 h-4" />
            Télécharger en PDF
          </button>
          <ShareCVButton />
        </motion.div>
      </div>
    </Section>
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="relative mt-auto footer-gradient">
      {/* Constellation animation */}
      <FooterConstellation />
      {/* Animated wave SVG at top */}
      <div className="relative h-16 overflow-hidden -mb-1">
        <svg
          className="footer-wave absolute bottom-0 w-[200%] h-full"
          viewBox="0 0 2400 60"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,30 C200,50 400,10 600,30 C800,50 1000,10 1200,30 C1400,50 1600,10 1800,30 C2000,50 2200,10 2400,30 L2400,60 L0,60 Z"
            className="fill-background dark:fill-background"
          />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        {/* Hawking Quote - Typewriter Reveal */}
        <FooterQuoteReveal />

        <div className="footer-spectrum-line w-24 mx-auto mb-6" />

        {/* Social links in footer */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <a href="mailto:rabillerjulien3@gmail.com" className="p-2 rounded-lg hover:bg-foreground/5 text-foreground/40 hover:text-emerald-500 transition-colors" aria-label="Email">
            <Mail className="w-4 h-4" />
          </a>
          <a href="https://www.linkedin.com/in/julien-rabiller-3513542b2" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-foreground/5 text-foreground/40 hover:text-amber-500 transition-colors" aria-label="LinkedIn">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="tel:0767200553" className="p-2 rounded-lg hover:bg-foreground/5 text-foreground/40 hover:text-rose-500 transition-colors" aria-label="Téléphone">
            <Phone className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-foreground/30">
          © 2025 Julien Rabiller — Candidature CPGE ATS
        </p>
        <p className="text-[10px] text-foreground/20 mt-1">
          Fait avec passion et curiosité ✦
        </p>
      </div>
    </footer>
  )
}

// ─── Page Loading Animation ─────────────────────────────────────────────

function PageLoader({ onDone }: { onDone: () => void }) {
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 1200)
    const doneTimer = setTimeout(onDone, 1800)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [onDone])

  return (
    <div className={`page-loader ${fadeOut ? 'fade-out' : ''}`}>
      <span className="page-loader-initials gradient-text">JR</span>
    </div>
  )
}

// ─── Cursor Trail Particles ─────────────────────────────────────────────

function CursorTrail() {
  const trailRef = useRef<{ id: number; x: number; y: number; opacity: number }[]>([])
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; opacity: number }[]>([])
  const counterRef = useRef(0)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return

    let animId = 0
    const handleMove = (e: MouseEvent) => {
      counterRef.current += 1
      const id = counterRef.current
      trailRef.current.push({ id, x: e.clientX, y: e.clientY, opacity: 1 })
      if (trailRef.current.length > 12) trailRef.current = trailRef.current.slice(-12)
      setParticles([...trailRef.current])
      // Remove after delay
      setTimeout(() => {
        trailRef.current = trailRef.current.filter(p => p.id !== id)
        setParticles([...trailRef.current])
      }, 400)
    }

    document.addEventListener('mousemove', handleMove)
    return () => {
      document.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.id}
          className="cursor-trail-particle"
          style={{
            left: `${p.x - 3}px`,
            top: `${p.y - 3}px`,
            width: '6px',
            height: '6px',
            opacity: 0.6,
          }}
        />
      ))}
    </>
  )
}

// ─── Parallax Depth Layers ──────────────────────────────────────────────

function ParallaxDepthLayers() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -120])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div style={{ y: y1 }} className="absolute top-[20%] left-[10%] w-16 h-16 rounded-full bg-emerald-500/5 blur-sm" />
      <motion.div style={{ y: y2 }} className="absolute top-[40%] right-[15%] w-20 h-20 rounded-full bg-amber-500/5 blur-sm" />
      <motion.div style={{ y: y3 }} className="absolute top-[60%] left-[60%] w-12 h-12 rounded-full bg-rose-500/5 blur-sm" />
      <motion.div style={{ y: y1 }} className="absolute top-[75%] left-[30%] w-10 h-10 rounded-full bg-cyan-500/5 blur-sm" />
      <motion.div style={{ y: y2 }} className="absolute top-[15%] right-[30%] w-8 h-8 rounded-full bg-emerald-500/8 blur-sm" />
    </div>
  )
}

// ─── Footer Constellation ───────────────────────────────────────────────

function FooterConstellation() {
  const dots = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: 15 + (i % 4) * 25 + ((i * 7) % 10),
    y: 20 + Math.floor(i / 4) * 40 + ((i * 3) % 15),
    delay: i * 0.4,
  })), [])

  const lines = useMemo(() => [
    { x1: dots[0].x, y1: dots[0].y, x2: dots[1].x, y2: dots[1].y },
    { x1: dots[1].x, y1: dots[1].y, x2: dots[2].x, y2: dots[2].y },
    { x1: dots[2].x, y1: dots[2].y, x2: dots[3].x, y2: dots[3].y },
    { x1: dots[4].x, y1: dots[4].y, x2: dots[5].x, y2: dots[5].y },
    { x1: dots[5].x, y1: dots[5].y, x2: dots[6].x, y2: dots[6].y },
    { x1: dots[6].x, y1: dots[6].y, x2: dots[7].x, y2: dots[7].y },
    { x1: dots[1].x, y1: dots[1].y, x2: dots[5].x, y2: dots[5].y },
    { x1: dots[3].x, y1: dots[3].y, x2: dots[7].x, y2: dots[7].y },
  ], [dots])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 100 80" preserveAspectRatio="none">
        {lines.map((line, i) => (
          <line
            key={i}
            x1={`${line.x1}%`}
            y1={`${line.y1}%`}
            x2={`${line.x2}%`}
            y2={`${line.y2}%`}
            stroke="currentColor"
            strokeWidth="0.15"
            className="constellation-line text-emerald-500/20"
          />
        ))}
        {dots.map((dot) => (
          <circle
            key={dot.id}
            cx={`${dot.x}%`}
            cy={`${dot.y}%`}
            r="0.8"
            fill="oklch(0.75 0.18 160 / 40%)"
            className="constellation-dot"
            style={{ animationDelay: `${dot.delay}s` }}
          />
        ))}
      </svg>
    </div>
  )
}

// ─── Animated Typing Indicator ──────────────────────────────────────────

function TypingIndicator() {
  return (
    <span className="inline-flex items-center gap-1 ml-2" aria-hidden="true">
      <span className="typing-dot" />
      <span className="typing-dot" />
      <span className="typing-dot" />
    </span>
  )
}

// ─── Rotating Motivational Quotes ────────────────────────────────────────

const MOTIVATIONAL_QUOTES = [
  { text: '"La discipline est le pont entre les objectifs et les accomplissements."', author: '— Jim Rohn' },
  { text: '"Le succès n\'est pas final, l\'échec n\'est pas fatal. C\'est le courage de continuer qui compte."', author: '— Winston Churchill' },
  { text: '"L\'éducation est l\'arme la plus puissante pour changer le monde."', author: '— Nelson Mandela' },
  { text: '"La seule façon de faire du bon travail est d\'aimer ce que vous faites."', author: '— Steve Jobs' },
]

function QuoteRotation() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const quote = MOTIVATIONAL_QUOTES[index]

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-lg mx-auto mt-6"
    >
      <p className="text-sm italic text-foreground/60 leading-relaxed">{quote.text}</p>
      <p className="text-xs text-emerald-500/70 mt-2 font-medium">{quote.author}</p>
    </motion.div>
  )
}

// ─── Section Number with Orbit Dot ───────────────────────────────────────

function SectionNumberBadge({ number }: { number: string }) {
  return (
    <span className="section-number section-number-orbit">{number}</span>
  )
}

// ─── Skill View Toggle ──────────────────────────────────────────────────

function SkillViewToggle({ view, onChange }: { view: 'bars' | 'radar'; onChange: (v: 'bars' | 'radar') => void }) {
  return (
    <div className="flex items-center gap-1 bg-foreground/5 rounded-lg p-1">
      <button
        onClick={() => onChange('bars')}
        className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 ${view === 'bars' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'text-foreground/50 hover:text-foreground/70'}`}
      >
        Barres
      </button>
      <button
        onClick={() => onChange('radar')}
        className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-200 ${view === 'radar' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'text-foreground/50 hover:text-foreground/70'}`}
      >
        Radar
      </button>
    </div>
  )
}

// ─── Skip to Content ─────────────────────────────────────────────────────

function SkipToContent() {
  return (
    <a href="#about" className="skip-to-content">
      Aller au contenu
    </a>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero')
  const [showConfetti, setShowConfetti] = useState(false)
  const [rainbowMode, setRainbowMode] = useState(false)
  const [loading, setLoading] = useState(true)
  const confettiTriggered = useRef(false)
  const { setTheme, theme } = useTheme()
  const [showGlobalShortcuts, setShowGlobalShortcuts] = useState(false)

  useKonamiCode(useCallback(() => {
    setRainbowMode((prev) => !prev)
    toast.success(rainbowMode ? '🌈 Mode arc-en-ciel désactivé !' : '🌈 Mode arc-en-ciel activé !', {
      description: '↑↑↓↓←→←→BA — Konami Code !',
      duration: 3000,
    })
  }, [rainbowMode]))

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      const keyMap: Record<string, string> = {
        '1': 'hero',
        '2': 'about',
        '3': 'parcours',
        '4': 'experience',
        '5': 'competences',
        '6': 'certifications',
        '7': 'motivation',
        '8': 'projets',
        '9': 'interets',
        '0': 'contact',
      }

      const targetId = keyMap[e.key]
      if (targetId) {
        e.preventDefault()
        const el = document.getElementById(targetId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }

      // "?" key opens shortcuts, "D" toggles dark mode
      if (e.key === '?') {
        setShowGlobalShortcuts((prev) => !prev)
      }
      if (e.key === 'd' || e.key === 'D') {
        if (!e.ctrlKey && !e.metaKey) {
          setTheme(theme === 'dark' ? 'light' : 'dark')
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Scroll observer for active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)

            if (entry.target.id === 'contact' && !confettiTriggered.current) {
              confettiTriggered.current = true
              setShowConfetti(true)
              setTimeout(() => setShowConfetti(false), 5000)
            }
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

  const triggerConfetti = useCallback(() => {
    if (!confettiTriggered.current) {
      confettiTriggered.current = true
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 5000)
    }
  }, [])

  return (
    <div className={`min-h-screen flex flex-col relative ${rainbowMode ? 'rainbow-mode' : ''} main-wrapper`}>
      {loading && <PageLoader onDone={() => setLoading(false)} />}
      <KeyboardShortcutsModal isOpen={showGlobalShortcuts} onClose={() => setShowGlobalShortcuts(false)} />
      <DotGrid />
      <FloatingOrbs />
      <NoiseOverlay />
      <ReadingProgressBar />
      <SkipToContent />
      <Navigation activeSection={activeSection} />
      <MobileSectionIndicator activeSection={activeSection} />
      <BackToTopRing />
      <CustomCursor />
      <CursorTrail />
      <FloatingActionButton />

      {showConfetti && <Confetti />}

      <main className="relative z-10 flex-1 main-wrapper" id="main-content">
        <HeroSection />
        <QuickFactsMarquee />
        <SectionSeparator variant={0} />
        <AboutSection activeSection={activeSection} />
        <SectionSeparator variant={1} />
        <EducationSection activeSection={activeSection} />
        <SectionSeparator variant={2} />
        <ExperienceSection activeSection={activeSection} />
        <SectionSeparator variant={3} />
        <SkillsSection activeSection={activeSection} />
        <SectionSeparator variant={4} />
        <CertificationsSection activeSection={activeSection} />
        <SectionSeparator variant={0} />
        <MotivationSection activeSection={activeSection} />
        <SectionSeparator variant={1} />
        <ProjectsSection activeSection={activeSection} />
        <SectionSeparator variant={2} />
        <InterestsSection activeSection={activeSection} />
        <SectionSeparator variant={3} />
        <ContactSection onConfetti={triggerConfetti} activeSection={activeSection} />
      </main>

      <Footer />
    </div>
  )
}
