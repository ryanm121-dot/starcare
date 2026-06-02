import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Dumbbell,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  X,
  Zap,
  Trophy,
  ClipboardCheck,
} from "lucide-react";

const COMPANY = {
  name: "Star Care, Inc.",
  tagline: "Sports Rehabilitation & Performance Training",
  phone: "727-539-6764",
  fax: "727-530-0125",
  email: "starcarerehab@gmail.com",
  address: "8151 Ulmerton Rd, Largo, FL 33771",
};

const FORMS = [
  {
    title: "Welcome Form",
    file: "welcome-form-fillable.pdf",
    description: "Welcome acknowledgement and office policies to initial before the first visit.",
  },
  {
    title: "Patient Information Form",
    file: "patient-information-form-fillable.pdf",
    description: "Patient contact details, emergency contact, employer, insurance type, and signature.",
  },
  {
    title: "Medical History Form",
    file: "medical-history-fillable.pdf",
    description: "Medical conditions, medications, surgical history, therapy goals, and treatment authorization.",
  },
  {
    title: "Health History",
    file: "health-history-fillable.pdf",
    description: "Participant health history, provider information, conditions, medications, and consent.",
  },
  {
    title: "Personal Activity Questionnaire",
    file: "personal-activity-questionnaire-fillable.pdf",
    description: "Physical activity level, exercise interests, goals, barriers, and preferred workout times.",
  },
  {
    title: "HIPAA Privacy Acknowledgement",
    file: "hipaa-acknowledgement-privacy-practices-consent-fillable.pdf",
    description: "Receipt of privacy practices, authorized contacts, communication preferences, and consent.",
  },
  {
    title: "Insurance / Financial Policy",
    file: "insurance-financial-policy-fillable.pdf",
    description: "Payment policy, insurance responsibility, missed appointment policy, and signature.",
  },
  {
    title: "Waiver / Consent Form",
    file: "waiver-consent-form-fillable.pdf",
    description: "Physical therapy participation waiver, liability release, parent/minor release, and signature.",
  },
];

const CARE_FACTORS = [
  {
    title: "Integrity",
    copy: "Integrity is an adherence to a code of values. At Star Care, the needs and concerns of our patients in terms of care and cost are handled as though you are family.",
  },
  {
    title: "Experience",
    copy: "Our staff brings over 50 years of experience and knowledge in rehabilitation and Sports Medicine.",
  },
  {
    title: "Reputation",
    copy: "Star Care has established high public esteem in the community where our services are provided.",
  },
  {
    title: "Continuity of Care",
    copy: "Patients are not passed between multiple clinicians. Treatment is individualized, consistent, and built around specific goals.",
  },
];

const REVIEW_SOURCES = [
  {
    source: "Healthgrades",
    score: "5.0 / 5",
    detail: "4 ratings · 2 written reviews",
    title: "Larry Mayol, ATC on Healthgrades",
    copy: "View the Healthgrades profile for Larry Mayol, ATC, including patient rating information and review details.",
    href: "https://www.healthgrades.com/providers/larry-mayol-xlgtv",
  },
  {
    source: "Birdeye",
    score: "5.0 / 5",
    detail: "3 customer reviews",
    title: "Larry E. Mayol, ATC on Birdeye",
    copy: "View the Birdeye review profile connected to Larry E. Mayol, ATC and the Star Care location.",
    href: "https://reviews.birdeye.com/larry-e-mayol-atc-157266886003421",
  },
  {
    source: "Sharecare",
    score: "5.0 / 5",
    detail: "Patient satisfaction listing",
    title: "Larry Mayol, ATC on Sharecare",
    copy: "View the Sharecare profile for Larry Mayol, ATC, including patient satisfaction information.",
    href: "https://www.sharecare.com/doctor/larry-mayol-xlgtv",
  },
];

function phoneHref(phone) {
  return `tel:${phone.replace(/[^0-9]/g, "")}`;
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

function AnimatedSection({ children, className = "", id }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.18 }}
      variants={shouldReduceMotion ? undefined : stagger}
    >
      {children}
    </motion.section>
  );
}

function SectionHeading({ eyebrow, title, children, light = false }) {
  return (
    <motion.div variants={fadeUp} className="mx-auto max-w-3xl text-center">
      <p className={`mb-3 text-sm font-black uppercase tracking-[0.28em] ${light ? "text-cyan-200" : "text-cyan-700"}`}>{eyebrow}</p>
      <h2 className={`text-3xl font-black tracking-tight sm:text-4xl ${light ? "text-white" : "text-slate-950"}`}>{title}</h2>
      {children && <p className={`mt-4 text-lg leading-8 ${light ? "text-slate-300" : "text-slate-600"}`}>{children}</p>}
    </motion.div>
  );
}

function PremiumCard({ children, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? undefined : fadeUp}
      whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={`group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-xl shadow-slate-900/5 backdrop-blur ${className}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-80" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-cyan-200/30 blur-3xl transition duration-500 group-hover:bg-orange-200/40" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

function PrimaryButton({ href, children, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-700 via-cyan-700 to-blue-800 px-7 py-4 text-base font-black text-white shadow-2xl shadow-cyan-500/25 transition hover:shadow-cyan-500/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 ${className}`}
      href={href}
    >
      {children}
    </motion.a>
  );
}

function SecondaryButton({ href, children, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-cyan-300 bg-white px-7 py-4 text-base font-black text-slate-950 shadow-lg shadow-slate-900/5 transition hover:border-cyan-600 hover:text-cyan-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 ${className}`}
      href={href}
    >
      {children}
    </motion.a>
  );
}

function StarCareLogo() {
  return (
    <div className="flex items-center" aria-label="Star Care Inc.">
      <img
        src="/star-care-logo.webp"
        alt="Star Care Inc."
        className="h-12 w-auto sm:h-14 md:h-16"
      />
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = useMemo(
    () => [
      ["Mission", "#mission"],
      ["Services", "#services"],
      ["Why Star Care", "#why"],
      ["Reviews", "#reviews"],
      ["Forms", "#forms"],
      ["Contact", "#contact"],
    ],
    []
  );

  const services = [
    {
      icon: Activity,
      title: "Sports Injury Rehab",
      copy: "Individualized rehab plans for athletes recovering from shoulder, elbow, knee, ankle, back, and movement-related injuries.",
      cardClass: "from-sky-50 via-white to-cyan-100",
      iconClass: "from-sky-500 to-cyan-500",
    },
    {
      icon: Target,
      title: "Return-to-Play Programs",
      copy: "Step-by-step progressions designed to help athletes regain confidence, control, strength, and sport readiness.",
      cardClass: "from-blue-50 via-white to-sky-100",
      iconClass: "from-blue-600 to-sky-500",
    },
    {
      icon: Dumbbell,
      title: "Performance Training",
      copy: "Sport-specific strength, mobility, conditioning, and injury-prevention work for athletes who want to move better.",
      cardClass: "from-orange-50 via-white to-amber-100",
      iconClass: "from-orange-500 to-amber-500",
    },
    {
      icon: Sparkles,
      title: "Baseball & Softball Training",
      copy: "Throwing, arm care, pitching mechanics, long toss, and performance support for baseball and softball athletes.",
      cardClass: "from-teal-50 via-white to-cyan-100",
      iconClass: "from-teal-500 to-cyan-500",
    },
  ];

  const audiences = ["High school athletes", "College athletes", "Professional athletes", "Baseball & softball players", "Parents of injured athletes", "Active adults"];

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-b from-sky-50 via-white to-cyan-50 text-slate-900 selection:bg-cyan-200/70">
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-5 focus:py-3 focus:font-black focus:text-slate-950 focus:shadow-xl focus:outline-none focus:ring-4 focus:ring-cyan-300">
        Skip to main content
      </a>
      <div className="hidden bg-gradient-to-r from-slate-950 via-sky-950 to-cyan-900 px-4 py-2 text-sm text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-5">
            <a className="flex items-center gap-2 transition hover:text-cyan-200" href={phoneHref(COMPANY.phone)}>
              <Phone size={15} /> {COMPANY.phone}
            </a>
            <a className="flex items-center gap-2 transition hover:text-cyan-200" href={`mailto:${COMPANY.email}`}>
              <Mail size={15} /> {COMPANY.email}
            </a>
          </div>
          <div className="flex items-center gap-2 text-cyan-50/90">
            <MapPin size={15} /> {COMPANY.address}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/80 shadow-sm shadow-slate-900/5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <motion.a whileHover={{ scale: 1.015 }} href="#home" className="flex items-center" aria-label="Star Care home">
            <StarCareLogo />
          </motion.a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={href} className="group relative text-sm font-bold text-slate-700 transition hover:text-cyan-700" href={href}>
                {label}
                <span className="absolute -bottom-2 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <SecondaryButton className="px-5 py-3 text-sm" href={`mailto:${COMPANY.email}?subject=Appointment Request`}>
              Email Us
            </SecondaryButton>
            <PrimaryButton className="px-5 py-3 text-sm" href="#appointment">
              Request Appointment
            </PrimaryButton>
          </div>

          <button
            type="button"
            className="rounded-2xl border border-cyan-100 bg-white/80 p-3 shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300 lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle mobile menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="border-t border-cyan-100 bg-white/95 px-4 py-4 backdrop-blur-xl lg:hidden">
            <nav id="mobile-navigation" className="mx-auto grid max-w-7xl gap-3" aria-label="Mobile navigation">
              {navItems.map(([label, href]) => (
                <a key={href} className="rounded-2xl px-4 py-3 font-bold text-slate-700 transition hover:bg-cyan-50 hover:text-cyan-800" href={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              ))}
              <a className="rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-700 px-4 py-3 text-center font-bold text-white shadow-lg shadow-cyan-400/30" href="#appointment" onClick={() => setMenuOpen(false)}>
                Request Appointment
              </a>
            </nav>
          </motion.div>
        )}
      </header>

      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-sky-100 via-white to-cyan-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.35),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.16),transparent_28%),radial-gradient(circle_at_center,rgba(59,130,246,0.10),transparent_46%)]" />
        <motion.div animate={{ y: [0, 16, 0], rotate: [0, -4, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-16 left-10 hidden h-28 w-28 rounded-full border border-cyan-200/60 bg-cyan-200/20 blur-sm md:block" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-4 py-2 text-sm font-black text-cyan-800 shadow-sm backdrop-blur">
              <ShieldCheck size={17} /> Athlete-focused care in Largo, Florida
            </motion.div>
            <motion.h1 variants={fadeUp} className="max-w-4xl text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Recover stronger. Move better. <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700 bg-clip-text text-transparent">Get back to your sport.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-xl leading-9 text-slate-600">
              Star Care provides sports rehabilitation, sport-specific training, and performance support for athletes who want a clear path from pain or injury back to confident movement.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton href="#appointment">
                Request an Appointment <ArrowRight size={20} />
              </PrimaryButton>
              <SecondaryButton href={phoneHref(COMPANY.phone)}>
                <Phone size={20} /> Call {COMPANY.phone}
              </SecondaryButton>
            </motion.div>
            <motion.div variants={stagger} className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ["Sports rehab", Zap],
                ["Return-to-play", Trophy],
                ["Performance training", Activity],
              ].map(([item, Icon]) => (
                <motion.div variants={fadeUp} whileHover={{ y: -4, scale: 1.02 }} key={item} className="flex items-center gap-2 rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm font-black text-slate-700 shadow-lg shadow-slate-900/5 backdrop-blur">
                  <Icon className="text-cyan-700" size={18} /> {item}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 34 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-cyan-300/50 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-orange-300/30 blur-3xl" />
            <motion.div whileHover={{ y: -8, rotate: 0.3 }} transition={{ type: "spring", stiffness: 220, damping: 22 }} className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/85 shadow-2xl shadow-cyan-950/15 backdrop-blur-xl">
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-900 p-7 text-white">
                <motion.div animate={{ x: ["-30%", "120%"] }} transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }} className="absolute inset-y-0 w-24 rotate-12 bg-white/10 blur-xl" />
                <p className="relative text-sm font-black uppercase tracking-[0.28em] text-cyan-200">Start here</p>
                <h2 className="relative mt-3 text-3xl font-black">Not sure what you need?</h2>
                <p className="relative mt-3 text-slate-300">Choose the situation that sounds closest to you, then request a call when you are ready.</p>
              </div>
              <div className="grid gap-4 p-6">
                {[
                  "Pain or injury recovery",
                  "Return-to-play support",
                  "Sport-specific performance",
                  "Throwing, pitching, or arm care",
                ].map((item) => (
                  <motion.div whileHover={{ x: 6 }} key={item} className="flex items-start gap-3 rounded-2xl border border-cyan-100 bg-gradient-to-r from-white to-cyan-50/70 p-4 shadow-sm transition">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-cyan-700" size={20} />
                    <p className="font-semibold text-slate-700">{item}</p>
                  </motion.div>
                ))}
                <PrimaryButton className="mt-2 rounded-2xl" href="#appointment">
                  Get Help Choosing the Right Service
                </PrimaryButton>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <AnimatedSection className="border-y border-cyan-200 bg-gradient-to-r from-sky-700 via-cyan-600 to-blue-800 px-4 py-8 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-3">
          {[
            ["50+", "years of staff experience in rehab and sports medicine"],
            ["4,000", "sq. ft. athlete-focused training facility"],
            ["1:1", "personalized plans built around each athlete"],
          ].map(([number, label]) => (
            <motion.div variants={fadeUp} whileHover={{ y: -6, scale: 1.02 }} key={label} className="rounded-3xl border border-white/20 bg-white/10 p-6 text-center shadow-xl shadow-slate-900/10 backdrop-blur-sm">
              <p className="text-4xl font-black text-white drop-shadow-sm">{number}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-cyan-50/90">{label}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="mission" className="relative overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(14,165,233,0.10),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(249,115,22,0.10),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-cyan-700">Mission Statement</p>
            <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">High-quality care with purpose, integrity, and a team approach.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              It is the mission of Star Care, Inc. to provide rehabilitation, sports specific training, and other related services through the delivery of high quality care by utilizing an interdisciplinary team approach.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
            <PremiumCard className="border-cyan-100 bg-gradient-to-br from-white via-sky-50 to-cyan-50">
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-700 text-white shadow-lg shadow-cyan-500/20">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-2xl font-black text-slate-950">Our objective</h3>
              <p className="mt-4 leading-8 text-slate-700">
                Our objective is to ensure that our patients achieve their highest practical physical and psychological well being in the most cost-effective manner.
              </p>
              <p className="mt-4 leading-8 text-slate-700">
                Our staff is required to maintain the highest ethical standing in delivery of service. Our employees are to conduct business with honesty, fairness, and integrity in compliance with all applicable laws and in a manner that meets the health and welfare of our patients.
              </p>
            </PremiumCard>

            <PremiumCard className="border-orange-100 bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-900 text-white">
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/20">
                <Star size={28} fill="currentColor" />
              </div>
              <h3 className="text-2xl font-black">Developing God-given potential</h3>
              <p className="mt-4 leading-8 text-cyan-50/90">
                Our goal is to motivate our clients to develop their God-given talents, potential, and abilities to achieve the purpose God has for them.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {["Rehabilitation", "Sports training", "Related services"].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 p-3 text-sm font-black backdrop-blur">
                    <CheckCircle2 className="text-cyan-200" size={18} /> {item}
                  </div>
                ))}
              </div>
            </PremiumCard>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="services" className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,0.10),transparent_26%),radial-gradient(circle_at_80%_70%,rgba(249,115,22,0.10),transparent_28%)]" />
        <div className="relative">
          <SectionHeading eyebrow="Services" title="Choose the right starting point for care or training">
            Whether the goal is recovery, return-to-play, performance, or sport-specific development, Star Care helps match each person with the right next step.
          </SectionHeading>
          <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map(({ icon: Icon, title, copy, cardClass, iconClass }) => (
              <PremiumCard key={title} className={`border-cyan-100 bg-gradient-to-br ${cardClass}`}>
                <div className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${iconClass} text-white shadow-lg shadow-cyan-500/20 transition group-hover:scale-110 group-hover:rotate-3`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-black text-slate-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{copy}</p>
                <div className="mt-5 flex items-center gap-2 text-sm font-black text-cyan-700 opacity-0 transition duration-300 group-hover:opacity-100">
                  Learn more <ArrowRight size={16} />
                </div>
              </PremiumCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="why" className="bg-gradient-to-br from-white via-sky-50 to-cyan-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-cyan-700">Why Star Care</p>
            <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">The Star Care difference is personal, consistent care.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Patients and clients are treated like family, with care that is consistent, goal-focused, and built around the person in front of us.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {CARE_FACTORS.map((factor, index) => (
              <PremiumCard key={factor.title} className={index === 0 ? "border-orange-100 bg-gradient-to-br from-white to-orange-50" : "border-cyan-100 bg-gradient-to-br from-white to-cyan-50"}>
                <div className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg ${index === 0 ? "bg-gradient-to-br from-orange-500 to-amber-500 shadow-orange-500/20" : "bg-gradient-to-br from-sky-500 to-cyan-600 shadow-cyan-500/20"}`}>
                  <ShieldCheck size={28} />
                </div>
                <h3 className="text-xl font-black text-slate-950">{factor.title}</h3>
                <p className="mt-3 leading-7 text-slate-700">{factor.copy}</p>
              </PremiumCard>
            ))}
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <PremiumCard className="border-cyan-100 bg-white/90">
              <h3 className="text-2xl font-black text-slate-950">Personal care from evaluation to return-to-activity</h3>
              <p className="mt-4 leading-8 text-slate-600">
                Your treatment begins with a thorough evaluation and a comprehensive individual program implemented for each patient. The purpose is not only to decrease pain, but to normalize function, provide a safe return to normal activities, and establish a continuing prevention program.
              </p>
              <p className="mt-4 leading-8 text-slate-600">
                Working closely with the physician, Star Care promotes a well-rounded program of rehabilitation, education, prevention, and fitness.
              </p>
            </PremiumCard>

            <PremiumCard className="border-cyan-100 bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-900 text-white">
              <h3 className="text-2xl font-black">A clear path from evaluation to prevention</h3>
              <p className="mt-4 leading-8 text-cyan-50/85">
                Treatment starts with a thorough evaluation, then moves into a focused plan to reduce pain, restore function, support safe activity, and help prevent future setbacks.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Thorough evaluation", "Focused treatment plan", "Safe activity progression", "Prevention mindset"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 font-bold backdrop-blur">
                    <CheckCircle2 className="text-cyan-200" size={20} /> {item}
                  </div>
                ))}
              </div>
            </PremiumCard>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-gradient-to-r from-cyan-50 via-white to-sky-50 px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Who we help" title="For athletes at every stage of recovery and training" />
        <motion.div variants={stagger} className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-3">
          {audiences.map((audience) => (
            <motion.span variants={fadeUp} whileHover={{ y: -5, scale: 1.04 }} key={audience} className="rounded-full border border-cyan-100 bg-white/80 px-5 py-3 text-sm font-black text-slate-700 shadow-lg shadow-slate-900/5 backdrop-blur transition hover:text-cyan-800">
              {audience}
            </motion.span>
          ))}
        </motion.div>
      </AnimatedSection>

      <AnimatedSection id="reviews" className="relative overflow-hidden bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,165,233,0.18),transparent_35%),radial-gradient(circle_at_85%_18%,rgba(249,115,22,0.16),transparent_28%),radial-gradient(circle_at_20%_85%,rgba(34,211,238,0.14),transparent_30%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-cyan-200">Online reviews</p>
            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">What people say online.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              These public profiles give visitors a simple way to review Star Care’s online reputation before reaching out.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <motion.div variants={fadeUp} className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.07] p-7 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-orange-400/15 blur-3xl" />
              <div className="relative">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-cyan-100 backdrop-blur">
                  <Star size={17} fill="currentColor" /> Reputation snapshot
                </div>
                <h3 className="text-6xl font-black tracking-tight">5.0</h3>
                <p className="mt-2 text-xl font-black text-cyan-100">Online review ratings found for Larry Mayol, ATC</p>
                <p className="mt-5 leading-8 text-slate-300">
                  Review listings from Healthgrades, Birdeye, and Sharecare are linked here so visitors can verify the information directly.
                </p>

                <div className="mt-8 grid gap-3">
                  {[
                    "Independent review sources",
                    "Linked profiles for verification",
                    "Ratings shown with source details",
                    "Quick access before scheduling",
                  ].map((item) => (
                    <motion.div whileHover={{ x: 6 }} key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 font-bold text-slate-100 backdrop-blur">
                      <CheckCircle2 className="text-cyan-200" size={20} /> {item}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div variants={stagger} className="grid gap-4">
              {REVIEW_SOURCES.map((review) => (
                <motion.a
                  key={review.source}
                  variants={fadeUp}
                  whileHover={{ y: -6, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  href={review.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${review.source} review profile in a new tab`}
                  className="group rounded-[2rem] border border-white/10 bg-white/[0.08] p-6 shadow-2xl shadow-slate-950/15 backdrop-blur transition hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-slate-950">{review.source}</span>
                        <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-cyan-100">{review.detail}</span>
                      </div>
                      <h3 className="mt-4 text-2xl font-black text-white">{review.title}</h3>
                      <p className="mt-3 leading-7 text-slate-300">{review.copy}</p>
                    </div>
                    <div className="shrink-0 rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-cyan-400/20 to-orange-400/10 px-5 py-4 text-center shadow-lg backdrop-blur">
                      <div className="flex justify-center gap-1 text-orange-300">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} size={16} fill="currentColor" />
                        ))}
                      </div>
                      <p className="mt-2 text-2xl font-black text-white">{review.score}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center gap-2 text-sm font-black text-cyan-100 opacity-80 transition group-hover:opacity-100">
                    Open review profile <ArrowRight size={16} />
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="forms" className="bg-gradient-to-br from-orange-50 via-white to-cyan-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <motion.div variants={fadeUp}>
              <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-orange-600">New patient forms</p>
              <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Complete your forms before your visit.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Save time at check-in by downloading the fillable PDFs below before your appointment.
              </p>

              <div className="mt-6 rounded-[2rem] border border-cyan-100 bg-white/85 p-5 shadow-lg shadow-slate-900/5 backdrop-blur">
                <h3 className="text-xl font-black text-slate-950">How to complete your forms</h3>
                <div className="mt-4 grid gap-3">
                  {[
                    "1. Open or download each fillable PDF below.",
                    "2. Complete the forms on your phone or computer.",
                    "3. Print them and bring the completed copies to Star Care.",
                  ].map((step) => (
                    <div key={step} className="flex items-start gap-3 rounded-2xl bg-cyan-50/70 p-3 font-bold text-slate-700">
                      <CheckCircle2 className="mt-0.5 shrink-0 text-cyan-700" size={19} />
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-sm font-semibold leading-6 text-slate-500">
                  For privacy, please do not email completed medical forms. Print them and bring them with you unless Star Care gives you a secure submission option.
                </p>
              </div>

              <div className="mt-8 grid gap-4">
                {[
                  "Wear clothes and shoes you can move in.",
                  "Bring insurance/payment information if applicable.",
                  "Bring doctor notes, imaging reports, or referral details if you have them.",
                ].map((item) => (
                  <motion.div whileHover={{ x: 5 }} key={item} className="flex items-start gap-3 rounded-2xl border border-orange-100 bg-white/80 p-4 font-semibold text-slate-700 shadow-sm backdrop-blur">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-orange-500" size={20} />
                    <p>{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="grid gap-4">
              {FORMS.map((form) => (
                <motion.a
                  key={form.file}
                  variants={fadeUp}
                  whileHover={{ y: -5, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  href={`/forms/${form.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={form.file}
                  aria-label={`Open or download ${form.title} fillable PDF in a new tab`}
                  className="group flex flex-col gap-4 rounded-[2rem] border border-cyan-100 bg-white/90 p-5 shadow-xl shadow-slate-900/5 backdrop-blur transition hover:border-cyan-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex gap-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/20 transition group-hover:scale-110">
                      <ClipboardCheck size={27} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-black text-slate-950 sm:text-2xl">{form.title}</h3>
                        <span className="rounded-full bg-cyan-50 px-3 py-1 text-sm font-black uppercase tracking-wide text-cyan-700">Fillable PDF</span>
                      </div>
                      <p className="mt-2 text-base leading-7 text-slate-700 sm:text-lg">{form.description}</p>
                    </div>
                  </div>
                  <span className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-sky-700 via-cyan-700 to-blue-800 px-6 py-3 text-base font-black text-white shadow-lg shadow-cyan-500/20">
                    Open / Download <ArrowRight className="ml-2" size={18} />
                  </span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="appointment" className="bg-gradient-to-br from-sky-50 via-white to-cyan-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div variants={fadeUp} className="mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-cyan-700">Request appointment</p>
            <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Ready for the next step?</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Call Star Care to ask questions, schedule a visit, or confirm what to bring. You can also prepare your forms before your appointment.
            </p>
          </motion.div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            <motion.a
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              href={phoneHref(COMPANY.phone)}
              className="group rounded-[2rem] border border-cyan-100 bg-white/90 p-6 text-center shadow-xl shadow-slate-900/5 backdrop-blur transition hover:border-cyan-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300"
            >
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-700 text-white shadow-lg shadow-cyan-500/20 transition group-hover:scale-110">
                <Phone size={27} />
              </div>
              <h3 className="text-xl font-black text-slate-950">Call the office</h3>
              <p className="mt-2 font-bold text-cyan-700">{COMPANY.phone}</p>
              <p className="mt-3 leading-7 text-slate-600">Best for scheduling, questions, and quick appointment help.</p>
            </motion.a>

            <motion.a
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              href="#forms"
              className="group rounded-[2rem] border border-cyan-100 bg-white/90 p-6 text-center shadow-xl shadow-slate-900/5 backdrop-blur transition hover:border-cyan-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300"
            >
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-lg shadow-cyan-500/20 transition group-hover:scale-110">
                <ClipboardCheck size={27} />
              </div>
              <h3 className="text-xl font-black text-slate-950">Prepare forms</h3>
              <p className="mt-2 font-bold text-cyan-700">Download & print</p>
              <p className="mt-3 leading-7 text-slate-600">Complete the fillable PDFs before your visit and bring them with you.</p>
            </motion.a>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection id="contact" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-cyan-200 bg-gradient-to-br from-sky-800 via-cyan-700 to-blue-900 shadow-2xl shadow-cyan-500/20">
          <div className="grid lg:grid-cols-[1fr_0.9fr]">
            <div className="p-8 text-white sm:p-12">
              <p className="mb-3 text-sm font-black uppercase tracking-[0.28em] text-cyan-200">Contact</p>
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Contact and directions.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-cyan-50/85">
                Use the contact details below for office questions, location information, or directions to Star Care in Largo.
              </p>
              <div className="mt-8 grid gap-4">
                <motion.a whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.16)" }} className="flex items-center gap-3 rounded-3xl bg-white/10 p-5 font-black backdrop-blur transition" href={phoneHref(COMPANY.phone)}>
                  <Phone className="text-cyan-200" /> Office: {COMPANY.phone}
                </motion.a>
                <motion.div whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.16)" }} className="flex items-center gap-3 rounded-3xl bg-white/10 p-5 font-black backdrop-blur">
                  <Phone className="text-cyan-200" /> Fax: {COMPANY.fax}
                </motion.div>
                <motion.a whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.16)" }} className="flex items-center gap-3 rounded-3xl bg-white/10 p-5 font-black backdrop-blur transition" href={`mailto:${COMPANY.email}`}>
                  <Mail className="text-cyan-200" /> {COMPANY.email}
                </motion.a>
                <motion.div whileHover={{ x: 6, backgroundColor: "rgba(255,255,255,0.16)" }} className="flex items-start gap-3 rounded-3xl bg-white/10 p-5 font-black backdrop-blur">
                  <MapPin className="mt-1 text-cyan-200" /> {COMPANY.address}
                </motion.div>
              </div>
            </div>
            <div className="min-h-96 bg-white/10 p-6 backdrop-blur">
              <motion.div whileHover={{ y: -6, scale: 1.01 }} className="grid h-full min-h-80 place-items-center rounded-[2rem] border border-white/30 bg-white/95 p-8 text-center shadow-2xl shadow-slate-950/10">
                <div>
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-700 text-white shadow-lg shadow-cyan-500/25">
                    <MapPin size={34} />
                  </div>
                  <h3 className="mt-4 text-2xl font-black text-slate-950">Find Star Care on Google Maps</h3>
                  <p className="mt-2 text-slate-600">Use this map link for directions, location details, and the Star Care Google listing.</p>
                  <PrimaryButton className="mt-6 px-6 py-3" href="https://share.google/LM7EZtY4cAG0q7Dqm">
                    Open Google Map
                  </PrimaryButton>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatedSection>

      <footer className="border-t border-cyan-100 bg-gradient-to-r from-slate-50 via-white to-cyan-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl font-black text-slate-950">{COMPANY.name}</p>
            <p className="mt-1 text-sm font-semibold text-cyan-700">{COMPANY.tagline}</p>
          </div>
          <div className="flex flex-col gap-2 text-sm font-semibold text-slate-600 md:text-right">
            <p>{COMPANY.address}</p>
            <p>Office {COMPANY.phone} · Fax {COMPANY.fax}</p>
            <p>© {new Date().getFullYear()} Star Care, Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cyan-200 bg-white/95 p-3 shadow-2xl backdrop-blur md:hidden">
        <div className="grid grid-cols-2 gap-3">
          <motion.a whileTap={{ scale: 0.97 }} className="rounded-2xl border border-cyan-200 bg-white px-4 py-3 text-center font-black text-slate-900 shadow-sm" href={phoneHref(COMPANY.phone)}>
            Call
          </motion.a>
          <motion.a whileTap={{ scale: 0.97 }} className="rounded-2xl bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-700 px-4 py-3 text-center font-black text-white shadow-lg shadow-cyan-400/30" href="#appointment">
            Request Visit
          </motion.a>
        </div>
      </div>
    </main>
  );
}

export default App;
