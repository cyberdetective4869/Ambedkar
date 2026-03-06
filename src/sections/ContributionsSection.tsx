"use client"

import SectionContainer from "@/src/components/SectionContainer"
import ContributionCard from "@/src/components/ContributionCard"
import { contributions } from "@/src/data/contributionsData"

import {
  Scale,
  Users,
  Briefcase,
  BookOpen,
  GraduationCap
} from "lucide-react"

const icons = [
  Scale,
  Users,
  Briefcase,
  GraduationCap,
  BookOpen
]

export default function ContributionsSection() {
  return (
    <SectionContainer id="contributions">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <h2 className="section-title mb-4">Contributions to Modern India</h2>
        <p className="section-copy">
          Ambedkar&apos;s interventions were legal, social, and institutional.
          Together they built structural pathways for equality.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {contributions.map((item, index) => (
          <ContributionCard
            key={index}
            title={item.title}
            description={item.description}
            icon={icons[index]}
          />
        ))}
      </div>
    </SectionContainer>
  )
}
