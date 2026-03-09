'use client'

import { useState } from 'react'
import Image from 'next/image'

interface DestinationCardProps {
  name: string
  description: string
  price: string
  image: string
}

// Gradient placeholders that evoke each destination's atmosphere
const gradientMap: Record<string, string> = {
  '/images/maldives.jpg': `
    linear-gradient(165deg, #0ea5e9 0%, #06b6d4 30%, #22d3ee 50%, #a5f3fc 70%, #e0f2fe 90%),
    radial-gradient(ellipse 60% 50% at 50% 80%, rgba(255,255,255,0.3) 0%, transparent 70%)
  `,
  '/images/seychelles.jpg': `
    linear-gradient(150deg, #065f46 0%, #059669 25%, #10b981 50%, #34d399 70%, #6ee7b7 90%),
    radial-gradient(ellipse 70% 40% at 30% 70%, rgba(14,140,164,0.4) 0%, transparent 60%)
  `,
  '/images/greece.jpg': `
    linear-gradient(160deg, #1e3a5f 0%, #1d4ed8 25%, #3b82f6 45%, #93c5fd 65%, #f0f9ff 90%),
    radial-gradient(ellipse 50% 50% at 70% 30%, rgba(255,255,255,0.25) 0%, transparent 60%)
  `,
}

const fallbackGradient = `linear-gradient(160deg, #0E8CA4 0%, #1A1A2E 100%)`

export default function DestinationCard({
  name,
  description,
  price,
  image,
}: DestinationCardProps) {
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const gradient = gradientMap[image] || fallbackGradient
  const showGradient = imgError || !imgLoaded

  return (
    <article
      className="
        group relative flex flex-col
        bg-white rounded-2xl overflow-hidden
        shadow-[0_4px_24px_rgba(0,0,0,0.06)]
        transition-all duration-500 ease-out
        hover:shadow-[0_16px_48px_rgba(14,140,164,0.15)]
        hover:-translate-y-2
        cursor-pointer
      "
    >
      {/* Image / gradient area */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        {/* Gradient placeholder — always rendered as base layer */}
        <div
          className="absolute inset-0 z-0"
          style={{ background: gradient }}
        />

        {/* Decorative wave overlay on gradient */}
        <div
          className="absolute inset-0 z-[1] opacity-20 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 50% 100%, rgba(255,255,255,0.4) 0%, transparent 60%),
              radial-gradient(ellipse 40% 30% at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)
            `,
          }}
        />

        {/* Destination name overlay on image */}
        <div className="absolute bottom-0 left-0 right-0 z-[3] p-5 bg-gradient-to-t from-black/50 via-black/20 to-transparent">
          <h3 className="text-white text-xl sm:text-2xl font-bold tracking-wide drop-shadow-md">
            {name}
          </h3>
        </div>

        {/* Actual image — tries to load on top of gradient */}
        {!imgError && (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={`
              object-cover z-[2]
              transition-all duration-700 ease-out
              group-hover:scale-105
              ${imgLoaded ? 'opacity-100' : 'opacity-0'}
            `}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        )}

        {/* Subtle grain on image area */}
        <div
          className="absolute inset-0 z-[4] opacity-[0.03] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: '128px 128px',
          }}
        />
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <p className="text-dark/70 text-sm sm:text-[15px] leading-relaxed font-light">
          {description}
        </p>

        <div className="mt-auto pt-5 flex items-center justify-between">
          {/* Price badge */}
          <span
            className="
              inline-flex items-center
              px-4 py-1.5 rounded-full
              bg-gold/10 text-gold
              text-sm font-semibold tracking-wide
              border border-gold/20
              transition-colors duration-300
              group-hover:bg-gold group-hover:text-white group-hover:border-gold
            "
          >
            {price}
          </span>

          {/* Arrow indicator */}
          <span
            className="
              flex items-center justify-center
              w-9 h-9 rounded-full
              bg-teal/10 text-teal
              transition-all duration-300
              group-hover:bg-teal group-hover:text-white
              group-hover:translate-x-0.5
            "
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </article>
  )
}
