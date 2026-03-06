"use client"

import { motion } from "framer-motion"
import ScrollIndicator from "@/src/components/ScrollIndicator"

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#0e234f] via-[#1f3f83] to-[#355ca8] px-6 pb-16 pt-28 text-white"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 inline-block rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm tracking-wide">
            14 April 1891 - 6 December 1956
          </p>

          <h1 className="display-font mb-5 text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Dr. Bhimrao Ramji Ambedkar
          </h1>

          <p className="max-w-2xl text-lg text-[#e5ebff]">
            Jurist, economist, social reformer, and principal architect of the
            Constitution of India. His work reshaped law, citizenship, and the
            fight for equal dignity.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#timeline"
              className="rounded-full bg-[#f5c983] px-6 py-3 font-semibold text-[#21293d] transition hover:bg-[#f3bc60]"
            >
              Explore Timeline
            </a>
            <a
              href="#references"
              className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/15"
            >
              Read References
            </a>
          </div>
        </motion.div>

        <motion.div
          className="surface-card-dark p-6 md:p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/10">
            <span className="display-font text-4xl">BRA</span>
          </div>
          <p className="display-font text-2xl italic leading-relaxed">
            &quot;Life should be great rather than long.&quot;
          </p>
          <p className="mt-5 text-sm text-[#d6e1ff]">
            This page honors his enduring work for constitutional morality,
            social democracy, and universal rights.
          </p>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  )
}
