"use client"

import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"

interface ContributionCardProps {
  title: string
  description: string
  icon: LucideIcon
}

export default function ContributionCard({
  title,
  description,
  icon: Icon
}: ContributionCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="surface-card h-full p-6 transition"
    >
      <div className="mb-4 inline-flex rounded-xl bg-[#e8efff] p-3">
        <Icon className="text-[#1f3f83]" size={26} />
      </div>

      <h3 className="mb-3 text-xl font-semibold text-[#112447]">{title}</h3>

      <p className="section-copy">{description}</p>
    </motion.div>
  )
}
