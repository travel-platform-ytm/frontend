'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { navLinks } from '@/src/data/mock'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header
      className={`
        fixed top-10 left-0 right-0 z-40
        transition-all duration-500 ease-out
        ${scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
          : 'bg-transparent'
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group shrink-0">
          <Image
            src="/images/logo.jpg"
            alt="Я, ты, море"
            width={44}
            height={44}
            className="rounded-full ring-2 ring-gold/30 group-hover:ring-gold/60 transition-all duration-300"
          />
          <span
            className={`
              text-lg font-bold tracking-tight transition-colors duration-500
              ${scrolled ? 'text-dark' : 'text-white'}
            `}
          >
            Я, ты, море
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`
                relative px-4 py-2 text-[15px] font-medium tracking-wide
                transition-colors duration-300
                after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
                after:w-0 after:h-[2px] after:bg-gold after:rounded-full
                after:transition-all after:duration-300
                hover:after:w-3/5
                ${scrolled
                  ? 'text-dark/70 hover:text-dark'
                  : 'text-white/80 hover:text-white'
                }
              `}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="#tours"
            className="
              hidden sm:inline-flex items-center
              bg-gold text-white font-semibold text-[14px] tracking-wide
              px-6 py-2.5 rounded-full
              shadow-[0_4px_14px_rgba(197,165,90,0.4)]
              hover:shadow-[0_6px_20px_rgba(197,165,90,0.55)]
              hover:brightness-110
              active:scale-[0.97]
              transition-all duration-300
            "
          >
            Подобрать тур
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Меню"
            className={`
              lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-[5px]
              transition-colors duration-300
              ${scrolled ? 'text-dark' : 'text-white'}
            `}
          >
            <span
              className={`
                block w-6 h-[2px] bg-current rounded-full
                transition-all duration-300 origin-center
                ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}
              `}
            />
            <span
              className={`
                block w-6 h-[2px] bg-current rounded-full
                transition-all duration-300
                ${mobileOpen ? 'opacity-0 scale-x-0' : ''}
              `}
            />
            <span
              className={`
                block w-6 h-[2px] bg-current rounded-full
                transition-all duration-300 origin-center
                ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}
              `}
            />
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={`
          lg:hidden fixed inset-0 top-[112px] z-30
          transition-all duration-400
          ${mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
          }
        `}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Menu panel */}
        <div
          className={`
            relative bg-white rounded-b-2xl shadow-2xl mx-4 mt-2
            transition-all duration-400 ease-out
            ${mobileOpen
              ? 'translate-y-0 opacity-100'
              : '-translate-y-4 opacity-0'
            }
          `}
        >
          <nav className="flex flex-col py-4">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="
                  px-6 py-3.5 text-dark/80 hover:text-dark
                  hover:bg-gold/5 text-[16px] font-medium
                  transition-colors duration-200
                  border-b border-gray-100 last:border-b-0
                "
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </a>
            ))}

            <div className="px-6 pt-4 pb-2">
              <a
                href="#tours"
                onClick={() => setMobileOpen(false)}
                className="
                  block w-full text-center bg-gold text-white
                  font-semibold text-[15px] py-3 rounded-full
                  shadow-[0_4px_14px_rgba(197,165,90,0.4)]
                  active:scale-[0.97] transition-all duration-300
                "
              >
                Подобрать тур
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
