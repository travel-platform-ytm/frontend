'use client'

import { useEffect, useRef, useState } from 'react'
import { destinations } from '@/src/data/mock'
import DestinationCard from './DestinationCard'

export default function DestinationsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="relative bg-white py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Subtle background decoration */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(197,165,90,0.3) 50%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`
            text-center mb-14 sm:mb-18 lg:mb-20
            transition-all duration-700 ease-out
            ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}
        >
          {/* Decorative line */}
          <div
            className={`
              mx-auto w-12 h-[2px] bg-gold mb-6
              transition-all duration-600 delay-200
              ${visible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}
            `}
          />

          <h2 className="text-dark text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            Популярные направления
          </h2>

          <p className="mt-4 text-dark/50 text-base sm:text-lg font-light tracking-wide max-w-xl mx-auto">
            Откройте мир с лучшими предложениями для незабываемого отдыха
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {destinations.map((dest, i) => (
            <div
              key={dest.id}
              className={`
                transition-all duration-700 ease-out
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
              `}
              style={{
                transitionDelay: visible ? `${300 + i * 150}ms` : '0ms',
              }}
            >
              <DestinationCard
                name={dest.name}
                description={dest.description}
                price={dest.price}
                image={dest.image}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom decorative gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, transparent, rgba(26,26,46,0.02))',
        }}
      />
    </section>
  )
}
