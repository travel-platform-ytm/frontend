'use client'

import { useEffect, useRef } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  children?: React.ReactNode
}

export default function Modal({ open, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  // Close on Escape key
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  // Lock body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="
        fixed inset-0 z-[100] flex items-center justify-center p-4
        animate-[fadeIn_0.3s_ease-out]
      "
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-dark/70 backdrop-blur-sm" />

      {/* Dialog */}
      <div
        ref={dialogRef}
        className="
          relative z-10 w-full max-w-md
          bg-white rounded-2xl shadow-2xl
          px-8 py-10
          animate-[slideUp_0.35s_ease-out]
        "
      >
        {/* Close X button */}
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="
            absolute top-4 right-4
            w-8 h-8 flex items-center justify-center
            text-dark/40 hover:text-dark
            transition-colors duration-200
            rounded-full hover:bg-dark/5
          "
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        {children || (
          <div className="text-center">
            {/* Success icon */}
            <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-dark mb-2">Заявка принята!</h3>
            <p className="text-dark/60 text-[15px] leading-relaxed">
              Мы свяжемся с вами в ближайшее время.
            </p>
          </div>
        )}

        {/* Close text button */}
        <button
          onClick={onClose}
          className="
            mt-6 mx-auto block
            px-8 py-2.5 rounded-full
            bg-gold text-white font-semibold text-[14px] tracking-wide
            shadow-[0_4px_14px_rgba(197,165,90,0.35)]
            hover:shadow-[0_6px_20px_rgba(197,165,90,0.5)]
            hover:brightness-110
            active:scale-[0.97]
            transition-all duration-300
          "
        >
          Закрыть
        </button>
      </div>
    </div>
  )
}
