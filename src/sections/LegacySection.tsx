import SectionContainer from "@/src/components/SectionContainer"

const legacyPoints = [
  "Constitutional safeguards for civil liberties and social justice",
  "Enduring influence on anti-discrimination law and rights discourse",
  "Inspiration for democratic movements centered on dignity and access",
  "Foundational scholarship spanning economics, law, and social theory"
]

export default function LegacySection() {
  return (
    <SectionContainer id="legacy">
      <div className="surface-card p-8 md:p-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="section-title mb-4">Enduring Legacy</h2>
          <p className="section-copy mb-8">
            Ambedkar&apos;s work continues to guide constitutional interpretation,
            social policy, and the global language of equal citizenship.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {legacyPoints.map((item) => (
            <div key={item} className="rounded-xl border border-[#dbe1ec] bg-white p-4 text-[#2d3b53]">
              {item}
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  )
}
