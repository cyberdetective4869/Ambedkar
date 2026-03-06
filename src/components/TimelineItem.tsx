"use client"

import { motion } from "framer-motion"

interface TimelineItemData {
  year: string
  title: string
  description: string
}

export default function TimelineItem({ item }: { item: TimelineItemData }) {
  return (
    <motion.div
      className="relative mb-10 pl-8"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="absolute left-[-0.78rem] top-2 h-5 w-5 rounded-full border-4 border-[#f8f5ee] bg-[#1f3f83]" />

      <div className="surface-card p-5">
        <div className="mb-2 text-sm font-bold uppercase tracking-wide text-[#355ca8]">
          {item.year}
        </div>
        <h3 className="mb-2 text-xl font-semibold text-[#112447]">{item.title}</h3>
        <p className="section-copy">{item.description}</p>
      </div>
    </motion.div>
  )
}
