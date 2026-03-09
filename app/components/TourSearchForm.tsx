'use client'

import { useState } from 'react'
import Modal from './Modal'

const tabs = [
  'Индивидуальный подбор тура',
  'Эксклюзивные направления',
  'Авторские туры',
] as const

const countries = [
  'Мальдивы',
  'Сейшелы',
  'Греция',
  'Турция',
  'Египет',
  'Таиланд',
  'Бали',
  'Доминикана',
  'Италия',
  'Испания',
]

const budgets = [
  'до 100 000 ₽',
  '100 000 — 200 000 ₽',
  '200 000 — 500 000 ₽',
  '500 000 — 1 000 000 ₽',
  'от 1 000 000 ₽',
]

export default function TourSearchForm() {
  const [activeTab, setActiveTab] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)

  const [country, setCountry] = useState('')
  const [dates, setDates] = useState('')
  const [guests, setGuests] = useState(2)
  const [budget, setBudget] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setModalOpen(true)
  }

  return (
    <>
      <div
        className="
          w-full max-w-4xl mx-auto
          bg-white/12 backdrop-blur-xl
          border border-white/20
          rounded-2xl
          shadow-[0_8px_60px_rgba(0,0,0,0.3)]
          overflow-hidden
        "
      >
        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-white/10 scrollbar-none">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`
                flex-1 min-w-0 px-2 sm:px-3 py-4 text-[11px] sm:text-[14px] font-medium tracking-wide
                transition-all duration-300 relative whitespace-nowrap
                ${activeTab === i
                  ? 'text-gold bg-white/8'
                  : 'text-white/60 hover:text-white/90 hover:bg-white/5'
                }
              `}
            >
              {tab}
              {activeTab === i && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-gold rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Country */}
            <div className="flex flex-col gap-1.5">
              <label className="text-white/50 text-[12px] font-medium tracking-wider uppercase">
                Страна
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="
                  bg-white/10 border border-white/15 rounded-lg
                  px-3.5 py-3 text-white text-[14px]
                  outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30
                  transition-all duration-200
                  appearance-none cursor-pointer
                  [&>option]:bg-dark [&>option]:text-white
                "
              >
                <option value="">Выберите страну</option>
                {countries.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Dates */}
            <div className="flex flex-col gap-1.5">
              <label className="text-white/50 text-[12px] font-medium tracking-wider uppercase">
                Даты
              </label>
              <input
                type="date"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="
                  bg-white/10 border border-white/15 rounded-lg
                  px-3.5 py-3 text-white text-[14px]
                  outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30
                  transition-all duration-200
                  [color-scheme:dark]
                "
              />
            </div>

            {/* Guests */}
            <div className="flex flex-col gap-1.5">
              <label className="text-white/50 text-[12px] font-medium tracking-wider uppercase">
                Кол-во гостей
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="
                  bg-white/10 border border-white/15 rounded-lg
                  px-3.5 py-3 text-white text-[14px]
                  outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30
                  transition-all duration-200
                "
              />
            </div>

            {/* Budget */}
            <div className="flex flex-col gap-1.5">
              <label className="text-white/50 text-[12px] font-medium tracking-wider uppercase">
                Бюджет
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="
                  bg-white/10 border border-white/15 rounded-lg
                  px-3.5 py-3 text-white text-[14px]
                  outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/30
                  transition-all duration-200
                  appearance-none cursor-pointer
                  [&>option]:bg-dark [&>option]:text-white
                "
              >
                <option value="">Укажите бюджет</option>
                {budgets.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="
              mt-6 w-full
              bg-gold text-white font-bold text-[15px] tracking-wider uppercase
              py-4 rounded-xl
              shadow-[0_4px_24px_rgba(197,165,90,0.4)]
              hover:shadow-[0_8px_32px_rgba(197,165,90,0.55)]
              hover:brightness-110
              active:scale-[0.99]
              transition-all duration-300
            "
          >
            Подобрать идеальный тур
          </button>
        </form>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
