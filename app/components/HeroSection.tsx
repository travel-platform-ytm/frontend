'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import TourSearchForm from './TourSearchForm'

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Тропический океан"
        fill
        priority
        className="object-cover z-0"
        sizes="100vw"
      />

      {/* Color overlay for brand consistency */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(175deg, rgba(6,25,38,0.7) 0%, rgba(14,140,164,0.3) 50%, rgba(10,45,63,0.7) 100%)',
        }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 z-[2] bg-dark/40" />

      {/* Content */}
      <div
        className={`
          relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8
          pt-32 pb-16 sm:pt-36 sm:pb-20
          flex flex-col items-center text-center
          transition-all duration-1000 ease-out
          ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
        `}
      >
        {/* Decorative top line */}
        <div
          className={`
            w-12 h-[2px] bg-gold mb-8
            transition-all duration-700 delay-200
            ${mounted ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}
          `}
        />

        {/* Headline */}
        <h1
          className={`
            text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem]
            font-extrabold text-white tracking-tight leading-tight
            max-w-3xl
            transition-all duration-700 delay-300
            ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
          `}
        >
          ВАШЕ ПРИКЛЮЧЕНИЕ
          <br />
          НАЧИНАЕТСЯ ЗДЕСЬ
        </h1>

        {/* Subtitle */}
        <p
          className={`
            mt-5 text-lg sm:text-xl md:text-2xl
            font-medium text-gold
            tracking-wide
            transition-all duration-700 delay-500
            ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
          `}
        >
          Я, ты, море — и горизонты впереди
        </p>

        {/* Subtext */}
        <p
          className={`
            mt-3 text-[15px] sm:text-base md:text-lg
            text-white/70 font-light tracking-wide
            transition-all duration-700 delay-700
            ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
          `}
        >
          Элитные туры и лучшие отели по всему миру
        </p>

        {/* Search form */}
        <div
          className={`
            mt-10 sm:mt-14 w-full
            transition-all duration-700 delay-900
            ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
          `}
        >
          <TourSearchForm />
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`
          absolute bottom-6 left-1/2 -translate-x-1/2 z-10
          flex flex-col items-center gap-2
          transition-all duration-700 delay-[1200ms]
          ${mounted ? 'opacity-60' : 'opacity-0'}
        `}
      >
        <span className="text-white/50 text-[11px] tracking-[0.2em] uppercase">
          Листайте вниз
        </span>
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
