import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Droplet, Droplets, Bath, ShowerHead, Wrench, Flame, Waves, Siren, Timer, AlertTriangle,
  Phone, Mail, MapPin, ArrowRight, ArrowUpRight, ShieldCheck, Clock, Leaf, Sparkles,
  CheckCircle2, Plus, Minus, Menu, X,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Données                                                            */
/* ------------------------------------------------------------------ */

const BRAND = 'OCÉLIS'
const PHONE = '01 00 00 00 00'
const EMAIL = 'contact@votre-domaine.fr'

const services = [
  { id: 'plomberie', icon: Wrench, title: 'Plomberie générale', text: 'Réseaux d’eau, évacuations, remplacement de canalisations et raccordements.', items: ['Création de réseaux', 'Remplacement plomb / acier', 'Évacuations & siphons'] },
  { id: 'sanitaires', icon: Droplets, title: 'Installations sanitaires', text: 'Pose et remplacement de WC, lavabos, éviers, robinetterie et adoucisseurs.', items: ['WC suspendus', 'Robinetterie', 'Adoucisseur d’eau'] },
  { id: 'chauffe-eau', icon: Flame, title: 'Chauffe-eau', text: 'Ballon électrique, thermodynamique ou instantané : installation et remplacement.', items: ['Cumulus', 'Thermodynamique', 'Détartrage'] },
  { id: 'depannage', icon: Siren, title: 'Dépannage & fuites', text: 'Recherche de fuite, débouchage, réparation rapide 7 j/7.', items: ['Recherche de fuite', 'Débouchage', 'Intervention rapide'] },
  { id: 'salle-de-bain', icon: Bath, title: 'Salle de bain clé en main', text: 'Création et rénovation complète : plomberie, carrelage, meubles, éclairage.', items: ['Conception 3D', 'Rénovation complète', 'Accessibilité PMR'] },
  { id: 'douche', icon: ShowerHead, title: 'Douche à l’italienne', text: 'Remplacement de baignoire par douche, receveur extra-plat, paroi vitrée.', items: ['Baignoire → douche', 'Receveur extra-plat', 'Paroi & mitigeur'] },
]

const problems = [
  { id: 'fuite', icon: Droplet, label: 'Fuite d’eau', urgency: 'Urgent', delay: 'Sous 2 h', advice: 'Coupez l’arrivée d’eau générale (vanne près du compteur), épongez et protégez vos biens. Prenez une photo pour votre assurance.' },
  { id: 'bouche', icon: Waves, label: 'Canalisation bouchée', urgency: 'Rapide', delay: 'Dans la journée', advice: 'N’utilisez plus l’évacuation concernée et évitez les produits chimiques agressifs : ils abîment les canalisations.' },
  { id: 'eau-chaude', icon: Flame, label: 'Plus d’eau chaude', urgency: 'Rapide', delay: 'Dans la journée', advice: 'Vérifiez le disjoncteur du chauffe-eau sur le tableau électrique. S’il saute à nouveau, ne le réenclenchez pas.' },
  { id: 'pression', icon: AlertTriangle, label: 'Pression trop faible', urgency: 'Planifié', delay: 'Sous 48 h', advice: 'Contrôlez les mousseurs des robinets (calcaire) et vérifiez que la vanne générale est bien ouverte.' },
]

const bathroomPlan = [
  ['J1', 'Dépose', 'Protection, dépose de l’ancien équipement, évacuation des gravats.'],
  ['J2–3', 'Plomberie', 'Nouveaux réseaux, évacuations, préparation du receveur.'],
  ['J4', 'Étanchéité', 'Système d’étanchéité sous carrelage (SPEC) dans la zone de douche.'],
  ['J5–7', 'Carrelage', 'Faïence murale, sol antidérapant, joints.'],
  ['J8–9', 'Équipements', 'Meuble vasque, paroi, mitigeur thermostatique, WC.'],
  ['J10', 'Livraison', 'Tests d’étanchéité, nettoyage, remise des clés.'],
]

const projects = [
  { title: 'Douche à l’italienne', tag: 'Salle de bain', meta: 'Livrée en 8 jours', tone: '#2bb3b1' },
  { title: 'Remplacement de réseau en plomb', tag: 'Plomberie', meta: '25 m de cuivre', tone: '#0f4f59' },
  { title: 'Salle de bain familiale', tag: 'Salle de bain', meta: 'Double vasque', tone: '#f2b134' },
  { title: 'Chauffe-eau thermodynamique', tag: 'Chauffe-eau', meta: '−60 % de conso', tone: '#1f9896' },
  { title: 'WC suspendu + lave-mains', tag: 'Sanitaires', meta: 'Pose en 1 jour', tone: '#0a3d45' },
  { title: 'Salle d’eau PMR', tag: 'Accessibilité', meta: 'Barres & siège', tone: '#e09d1c' },
]

const faqs = [
  { q: 'Intervenez-vous le week-end ?', a: 'Oui, pour les urgences (fuite, dégât des eaux) nous intervenons 7 jours sur 7. Les tarifs d’urgence vous sont annoncés avant le déplacement.' },
  { q: 'Combien de temps pour rénover une salle de bain ?', a: 'En général 8 à 12 jours ouvrés pour une salle de bain complète, selon la surface et les équipements choisis.' },
  { q: 'Peut-on remplacer une baignoire par une douche en peu de temps ?', a: 'Oui, un remplacement simple baignoire → douche extra-plate se fait souvent en 2 à 3 jours.' },
  { q: 'Gérez-vous aussi le carrelage et l’électricité de la salle de bain ?', a: 'Oui, nous coordonnons tous les corps de métier pour vous livrer une salle de bain clé en main avec un seul interlocuteur.' },
]

/* ------------------------------------------------------------------ */
/*  Utilitaires                                                        */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 26 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 70, damping: 18, delay }}>
      {children}
    </motion.div>
  )
}

function Pill({ children, dark = false }) {
  return (
    <span className={`inline-flex items-center gap-2 text-sm font-semibold rounded-full px-4 py-1.5 ${dark ? 'bg-ocean-2 text-aqua' : 'bg-foam text-aqua-2'}`}>
      <Droplet size={14} className="fill-current" /> {children}
    </span>
  )
}

function Wave({ fill, flip = false }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={`block w-full h-12 ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <path d="M0 40 C240 80 480 0 720 40 S1200 80 1440 40 V80 H0 Z" fill={fill} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Salle de bain illustrée                                            */
/* ------------------------------------------------------------------ */

function BathroomArt() {
  return (
    <svg viewBox="0 0 520 440" className="w-full h-auto" aria-hidden="true">
      {/* mur faïence */}
      <rect width="520" height="330" fill="#ffffff" />
      {Array.from({ length: 14 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => (
        <rect key={`${r}-${c}`} x={c * 48 - (r % 2 ? 24 : 0)} y={r * 24} width="47" height="23" fill={r > 8 ? '#d9f0ee' : '#f3faf9'} stroke="#d7ecea" />
      )))}
      {/* sol */}
      <rect y="330" width="520" height="110" fill="#bfd9d6" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={i * 65} y1="330" x2={i * 65 - 30} y2="440" stroke="#a9c9c5" strokeWidth="2" />)}

      {/* douche à l'italienne */}
      <rect x="40" y="40" width="200" height="290" fill="#e6f5f4" opacity="0.7" />
      <rect x="236" y="40" width="6" height="290" fill="#0a3d45" opacity="0.5" />
      <rect x="40" y="322" width="200" height="10" fill="#0a3d45" opacity="0.15" />
      <line x1="140" y1="40" x2="140" y2="90" stroke="#0a3d45" strokeWidth="5" />
      <rect x="110" y="86" width="60" height="10" rx="5" fill="#0a3d45" />
      {/* gouttes animées */}
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} className="drip" x={116 + i * 6} y="100" width="2" height="12" rx="1" fill="#2bb3b1"
          style={{ animationDelay: `${(i * 0.17) % 1.6}s` }} />
      ))}
      <rect x="196" y="180" width="26" height="40" rx="6" fill="#0a3d45" />
      <circle cx="209" cy="194" r="5" fill="#f2b134" />

      {/* meuble vasque */}
      <rect x="300" y="210" width="170" height="70" rx="8" fill="#f2b134" />
      <line x1="385" y1="215" x2="385" y2="275" stroke="#e09d1c" strokeWidth="2" />
      <rect x="290" y="196" width="190" height="16" rx="6" fill="#ffffff" stroke="#d7ecea" strokeWidth="2" />
      <path d="M375 196 v-26 h20" stroke="#0a3d45" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* miroir */}
      <rect x="320" y="50" width="130" height="120" rx="65" fill="#d9f0ee" stroke="#0a3d45" strokeWidth="5" />
      <path d="M350 90 l20 -20 M360 110 l35 -35" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
      {/* plante + serviette */}
      <rect x="476" y="170" width="8" height="60" fill="#0a3d45" />
      <rect x="462" y="176" width="36" height="70" rx="4" fill="#2bb3b1" />
      <rect x="440" y="290" width="30" height="40" rx="6" fill="#ffffff" stroke="#d7ecea" strokeWidth="2" />
      <path d="M455 290 C440 260 430 262 426 248 M455 290 C460 262 470 256 478 244" stroke="#1f9896" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Services', '#services'], ['Urgence', '#urgence'], ['Salle de bain', '#salle-de-bain-cle-en-main'], ['Réalisations', '#realisations']]
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="bg-ocean text-foam text-xs sm:text-sm">
        <div className="max-w-6xl mx-auto px-5 py-2 flex items-center justify-center gap-2">
          <Siren size={14} className="text-mustard" /> Urgence fuite 7j/7 :
          <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="font-bold underline decoration-mustard underline-offset-4">{PHONE}</a>
        </div>
      </div>
      <div className="bg-mist/90 backdrop-blur-md border-b border-ocean/10">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <img src="/favicon.svg" alt="" className="w-9 h-9" />
            <span className="font-extrabold text-xl tracking-tight">{BRAND}</span>
          </a>
          <nav className="hidden md:flex items-center gap-7">
            {links.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-ocean/70 hover:text-ocean">{l}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden sm:inline-flex items-center gap-2 bg-aqua hover:bg-aqua-2 text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors">
              Devis gratuit <ArrowRight size={16} />
            </a>
            <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="md:hidden overflow-hidden">
              <div className="px-5 pb-4 flex flex-col gap-3">
                {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-1 font-medium">{l}</a>)}
                <a href="#contact" onClick={() => setOpen(false)} className="bg-aqua text-white font-bold px-4 py-3 rounded-full text-center">Devis gratuit</a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="pt-40 pb-16 bg-foam">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal><Pill>Plombier · Sanitaires · Salles de bain</Pill></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-extrabold tracking-tight leading-[1.03] mt-6 text-[clamp(2.6rem,6vw,4.75rem)]">
              Votre eau coule<br />de <span className="relative inline-block text-aqua">
                source
                <svg viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full" aria-hidden="true"><path d="M2 14 C50 2 100 22 198 6" stroke="#f2b134" strokeWidth="6" fill="none" strokeLinecap="round" /></svg>
              </span>.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 text-lg text-ocean/70 leading-relaxed max-w-lg">
              Dépannage rapide, installations sanitaires durables et salles de bain sur mesure : un plombier de confiance, du robinet à la douche à l’italienne.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#urgence" className="inline-flex items-center gap-2 bg-mustard hover:bg-mustard-2 text-ocean font-bold px-6 py-4 rounded-full transition-colors">
                <Siren size={18} /> J’ai une urgence
              </a>
              <a href="#salle-de-bain-cle-en-main" className="inline-flex items-center gap-2 bg-ocean hover:bg-ocean-2 text-white font-bold px-6 py-4 rounded-full transition-colors">
                <Bath size={18} /> Ma salle de bain
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap gap-6 text-sm font-semibold">
              {[[Timer, 'Intervention sous 2 h'], [ShieldCheck, 'Garantie décennale'], [CheckCircle2, 'Devis gratuit']].map(([Ic, t]) => (
                <span key={t} className="flex items-center gap-2"><Ic size={18} className="text-aqua" /> {t}</span>
              ))}
            </div>
          </Reveal>
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 60, damping: 16, delay: 0.2 }} className="relative">
          <div className="rounded-[2.5rem] overflow-hidden border-8 border-white shadow-[0_40px_80px_-40px_rgba(10,61,69,0.5)]">
            <BathroomArt />
          </div>
          <div className="absolute -bottom-5 -right-2 sm:-right-5 bg-white rounded-2xl px-5 py-3 shadow-lg flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-foam text-aqua flex items-center justify-center"><Droplets size={20} /></span>
            <div className="text-sm"><div className="font-extrabold">4,9 / 5</div><div className="text-ocean/60 text-xs">satisfaction client</div></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="bg-mist">
      <Wave fill="#f6fbfb" flip />
      <div className="max-w-6xl mx-auto px-5 py-20">
        <Reveal><Pill>Nos services</Pill></Reveal>
        <Reveal delay={0.1}><h2 className="font-extrabold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-5 max-w-2xl">De la petite fuite à la salle de bain complète</h2></Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.05}>
              <article id={s.id} className="group h-full bg-white rounded-[1.75rem] p-7 border border-ocean/10 hover:border-aqua hover:-translate-y-1 transition-all">
                <span className="w-14 h-14 rounded-2xl bg-foam text-aqua-2 flex items-center justify-center group-hover:bg-aqua group-hover:text-white transition-colors"><s.icon size={26} /></span>
                <h3 className="font-extrabold text-xl mt-6">{s.title}</h3>
                <p className="mt-2 text-ocean/65 leading-relaxed">{s.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((it) => <span key={it} className="text-xs font-semibold bg-mist border border-ocean/10 px-3 py-1.5 rounded-full">{it}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Emergency() {
  const [pick, setPick] = useState(problems[0])
  const tone = { Urgent: 'bg-red-500/15 text-red-200', Rapide: 'bg-mustard/20 text-mustard', Planifié: 'bg-aqua/20 text-aqua' }
  return (
    <section id="urgence" className="bg-ocean text-white">
      <Wave fill="#0a3d45" flip />
      <div className="max-w-6xl mx-auto px-5 py-20 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <Reveal><Pill dark>Diagnostic express</Pill></Reveal>
          <Reveal delay={0.1}><h2 className="font-extrabold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-5">Un souci ? Dites-nous lequel.</h2></Reveal>
          <Reveal delay={0.15}><p className="mt-4 text-white/65 max-w-md">Choisissez votre problème : nous vous donnons le bon réflexe et notre délai d’intervention.</p></Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {problems.map((p) => (
              <button key={p.id} onClick={() => setPick(p)}
                className={`flex flex-col items-start gap-3 p-5 rounded-2xl border text-left transition-colors ${pick.id === p.id ? 'bg-aqua border-aqua text-white' : 'border-white/15 hover:border-white/40'}`}>
                <p.icon size={24} /><span className="font-bold">{p.label}</span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={pick.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="rounded-[2rem] bg-ocean-2 border border-white/10 p-8 lg:mt-24">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-extrabold text-2xl">{pick.label}</h3>
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${tone[pick.urgency]}`}>{pick.urgency}</span>
            </div>
            <div className="mt-6 text-sm font-semibold text-aqua">Le bon réflexe</div>
            <p className="mt-2 text-white/80 leading-relaxed">{pick.advice}</p>
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-ocean p-4">
              <Clock size={22} className="text-mustard" />
              <div><div className="text-xs text-white/50">Délai d’intervention</div><div className="font-extrabold text-lg">{pick.delay}</div></div>
            </div>
            <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-mustard hover:bg-mustard-2 text-ocean font-bold px-6 py-4 rounded-full transition-colors">
              <Phone size={18} /> Appeler maintenant
            </a>
          </motion.div>
        </AnimatePresence>
      </div>
      <Wave fill="#ffffff" />
    </section>
  )
}

function BathroomPlan() {
  return (
    <section id="salle-de-bain-cle-en-main" className="py-24 subway">
      <div className="max-w-6xl mx-auto px-5">
        <div className="bg-white/90 backdrop-blur rounded-[2.5rem] p-8 lg:p-12 border border-ocean/10">
          <Reveal><Pill>Salle de bain clé en main</Pill></Reveal>
          <Reveal delay={0.1}><h2 className="font-extrabold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-5">Votre nouvelle salle de bain <span className="text-aqua">en 10 jours</span></h2></Reveal>
          <Reveal delay={0.15}><p className="mt-4 text-ocean/65 max-w-2xl">Un planning clair, une équipe unique : plomberie, étanchéité, carrelage et équipements.</p></Reveal>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bathroomPlan.map(([d, t, txt], i) => (
              <Reveal key={d} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-mist border border-ocean/10 p-6 relative overflow-hidden">
                  <div className="absolute left-0 bottom-0 h-1.5 bg-aqua" style={{ width: `${((i + 1) / bathroomPlan.length) * 100}%` }} />
                  <span className="inline-block text-xs font-extrabold bg-ocean text-white px-3 py-1 rounded-full">{d}</span>
                  <h3 className="font-extrabold text-lg mt-4">{t}</h3>
                  <p className="text-sm text-ocean/65 mt-1">{txt}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="realisations" className="py-24 bg-foam">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal><Pill>Réalisations</Pill></Reveal>
        <Reveal delay={0.1}><h2 className="font-extrabold tracking-tight text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-5">Ils nous ont fait confiance</h2></Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.07}>
              <article className="group bg-white rounded-[1.75rem] overflow-hidden border border-ocean/10">
                <div className="h-44 relative overflow-hidden" style={{ background: p.tone }}>
                  <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 20px, 40px 40px' }} />
                  <motion.div className="absolute inset-0 flex items-center justify-center" whileHover={{ scale: 1.1 }}>
                    {p.tag === 'Salle de bain' || p.tag === 'Accessibilité' ? <ShowerHead size={56} className="text-white" /> : p.tag === 'Chauffe-eau' ? <Flame size={56} className="text-white" /> : <Wrench size={56} className="text-white" />}
                  </motion.div>
                  <span className="absolute top-4 left-4 bg-white text-ocean text-xs font-bold px-3 py-1.5 rounded-full">{p.tag}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-extrabold text-lg">{p.title}</h3>
                  <div className="mt-1 text-sm font-semibold text-aqua-2">{p.meta}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Commitments() {
  const items = [[ShieldCheck, 'Garantie décennale'], [Timer, 'Prix annoncé avant intervention'], [Leaf, 'Équipements économes en eau'], [Sparkles, 'Chantier laissé propre']]
  return (
    <section className="py-16 bg-mist">
      <div className="max-w-6xl mx-auto px-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map(([Ic, t], i) => (
          <Reveal key={t} delay={i * 0.05}>
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-ocean/10 h-full">
              <span className="w-11 h-11 rounded-full bg-foam text-aqua-2 flex items-center justify-center flex-shrink-0"><Ic size={20} /></span>
              <span className="font-semibold text-sm">{t}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="py-20 bg-mist">
      <div className="max-w-3xl mx-auto px-5">
        <Reveal><Pill>FAQ</Pill></Reveal>
        <Reveal delay={0.1}><h2 className="font-extrabold tracking-tight text-[clamp(2rem,4vw,3.25rem)] mt-5">Vos questions</h2></Reveal>
        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="bg-white rounded-2xl border border-ocean/10">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-6 p-6 text-left">
                <span className="font-bold">{f.q}</span>
                <span className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center ${open === i ? 'bg-aqua text-white' : 'bg-foam text-aqua-2'}`}>{open === i ? <Minus size={16} /> : <Plus size={16} />}</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-6 pb-6 text-ocean/70 leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const input = 'w-full bg-mist border border-ocean/15 focus:border-aqua rounded-2xl outline-none px-4 py-3.5 placeholder:text-ocean/40 transition-colors'
  return (
    <section id="contact" className="py-24 bg-mist">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 rounded-[2rem] bg-ocean text-white p-8 lg:p-10 flex flex-col">
          <h2 className="font-extrabold tracking-tight text-3xl lg:text-4xl leading-tight">Un projet, une question ?</h2>
          <p className="mt-4 text-white/65">Devis gratuit, réponse sous 24 h. Pour une urgence, appelez directement.</p>
          <div className="mt-8 flex flex-col gap-4">
            {[[Phone, PHONE, `tel:${PHONE.replace(/\s/g, '')}`], [Mail, EMAIL, `mailto:${EMAIL}`], [MapPin, 'Intervention dans un rayon de 30 km', null]].map(([Ic, t, h]) => (
              <a key={t} href={h || undefined} className="flex items-center gap-3"><span className="w-10 h-10 rounded-full bg-ocean-2 text-aqua flex items-center justify-center"><Ic size={18} /></span>{t}</a>
            ))}
          </div>
          <div className="mt-auto pt-10 flex items-center gap-2 text-sm text-white/50"><Clock size={16} /> Lun – Sam 8h – 19h · Urgences 7j/7</div>
        </div>
        <div className="lg:col-span-3 rounded-[2rem] bg-white border border-ocean/10 p-8 lg:p-10">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 size={56} className="text-aqua" />
              <h3 className="font-extrabold text-2xl mt-4">Message bien reçu !</h3>
              <p className="mt-2 text-ocean/60">Nous vous rappelons très vite.</p>
              <p className="mt-6 text-xs text-ocean/40">(Formulaire inactif : aucun message n’a été envoyé.)</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input required className={input} placeholder="Nom et prénom" />
                <input required type="tel" className={input} placeholder="Téléphone" />
              </div>
              <input required type="email" className={input} placeholder="Email" />
              <select required defaultValue="" className={input}>
                <option value="" disabled>Type de demande</option>
                {services.map((s) => <option key={s.id}>{s.title}</option>)}
              </select>
              <textarea required rows={4} className={input} placeholder="Décrivez votre besoin" />
              <button className="mt-1 inline-flex items-center justify-center gap-2 bg-aqua hover:bg-aqua-2 text-white font-bold px-6 py-4 rounded-full transition-colors">
                Envoyer ma demande <ArrowUpRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ocean text-white/60">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-wrap items-center justify-between gap-6 text-sm">
        <div className="flex items-center gap-2.5"><img src="/favicon.svg" alt="" className="w-8 h-8" /><span className="font-extrabold text-lg text-white">{BRAND}</span></div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">{services.map((s) => <a key={s.id} href={`#${s.id}`} className="hover:text-white">{s.title}</a>)}</div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        <DevCredit prefix={`© ${new Date().getFullYear()} ${BRAND} — `} />
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Emergency />
        <BathroomPlan />
        <Projects />
        <Commitments />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

/* ---------- Mention de création (auteur + contacts) ---------- */
function DevCredit({ prefix = '', accent = 'text-white/80' }) {
  const pill = 'inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white/85 transition hover:bg-white/20'
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
      <span>{prefix}Site conçu et développé par <a href="https://ilyass-saber.web.app/" target="_blank" rel="noopener" title="Portfolio d'Ilyass SABER, développeur web" className="hover:underline underline-offset-2"><strong className={`font-semibold ${accent}`}>Ilyass SABER</strong></a></span>
      <span className="inline-flex gap-2">
        <a href="https://wa.me/212623160943" target="_blank" rel="noopener noreferrer" className={pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2A11.8 11.8 0 0 0 12 .1C5.5.1.2 5.4.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z"/></svg>
          WhatsApp
        </a>
        <a href="https://www.linkedin.com/in/saberilyass/" target="_blank" rel="noopener noreferrer" className={pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#5aa9ff" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>
          LinkedIn
        </a>
      </span>
    </span>
  )
}
