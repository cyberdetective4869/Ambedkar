"use client"

import { motion } from "framer-motion"

export default function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center text-white/85"
      animate={{ y: [0, 10, 0] }}
      transition={{
        repeat: Infinity,
        duration: 1.5
      }}
    >

      <span className="text-xs tracking-widest">SCROLL</span>

      <div className="mt-2 h-8 w-[2px] bg-white/80"></div>

    </motion.div>
  )
}
