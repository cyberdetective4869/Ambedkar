"use client"

import { motion } from "framer-motion"

export default function Navbar() {
  const links = [
    { href: "#timeline", label: "Timeline" },
    { href: "#contributions", label: "Contributions" },
    { href: "#movements", label: "Movements" },
    { href: "#buddhism", label: "Buddhism" },
    { href: "#books", label: "Books" },
    { href: "#legacy", label: "Legacy" }
  ]

  return (
    <motion.nav
      className="fixed left-0 top-0 z-50 w-full border-b border-white/30 bg-[#f8f5eeda] backdrop-blur-md"
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-4">
        <a href="#top" className="display-font text-lg font-bold text-[#0e234f]">
          Ambedkar Tribute
        </a>

        <div className="no-scrollbar flex max-w-[65vw] items-center gap-4 overflow-x-auto text-sm md:max-w-none md:gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[#2d3b53] transition hover:text-[#1f3f83]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}
