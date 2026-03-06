"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface BookCardProps {
  title: string
  summary: string
}

export default function BookCard({ title, summary }: BookCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <button
      type="button"
      onClick={() => setOpen((prev) => !prev)}
      className="surface-card text-left transition hover:-translate-y-1"
    >
      <div className="flex items-center justify-between gap-4 p-5">
        <h3 className="text-lg font-semibold text-[#0f2143]">{title}</h3>
        <ChevronDown
          className={`text-[#355ca8] transition ${open ? "rotate-180" : ""}`}
          size={20}
        />
      </div>
      {open ? <p className="section-copy border-t border-[#e3e7ef] px-5 py-4">{summary}</p> : null}
    </button>
  )
}
