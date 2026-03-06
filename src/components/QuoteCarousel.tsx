"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface QuoteCarouselProps {
  quotes: string[]
}

export default function QuoteCarousel({ quotes }: QuoteCarouselProps) {
  const [index, setIndex] = useState(0)

  const nextQuote = () => setIndex((prev) => (prev + 1) % quotes.length)
  const previousQuote = () => setIndex((prev) => (prev - 1 + quotes.length) % quotes.length)

  if (!quotes.length) {
    return null
  }

  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="surface-card p-8 md:p-10">
        <p className="display-font text-2xl italic leading-relaxed text-[#15284d] md:text-3xl">
          &quot;{quotes[index]}&quot;
        </p>
        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={previousQuote}
            className="rounded-full border border-[#c8d1e2] p-2 text-[#1f3f83] transition hover:bg-[#eef2fb]"
            aria-label="Previous quote"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-sm text-[#5b6678]">
            {index + 1} / {quotes.length}
          </span>
          <button
            type="button"
            onClick={nextQuote}
            className="rounded-full border border-[#c8d1e2] p-2 text-[#1f3f83] transition hover:bg-[#eef2fb]"
            aria-label="Next quote"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
