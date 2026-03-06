import SectionContainer from "@/src/components/SectionContainer"

export default function BuddhismSection() {
  return (
    <SectionContainer id="buddhism">
      <div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="section-title mb-4">Turn to Buddhism</h2>
          <p className="section-copy mb-4">
            On 14 October 1956 in Nagpur, Ambedkar embraced Buddhism and led a
            historic conversion movement. He framed it as an ethical and social
            path grounded in liberty, equality, and fraternity.
          </p>
          <p className="section-copy">
            For him, Dhamma was a framework for reasoned morality and
            collective dignity, not ritual hierarchy.
          </p>
        </div>

        <div className="surface-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-[#0f2143]">Three Core Emphases</h3>
          <ul className="space-y-3 text-[#2e3b52]">
            <li className="rounded-lg bg-[#f3f6ff] px-4 py-3">Ethical action over ritual status</li>
            <li className="rounded-lg bg-[#fdf5e6] px-4 py-3">Compassion as social responsibility</li>
            <li className="rounded-lg bg-[#eef6f2] px-4 py-3">Human equality as non-negotiable</li>
          </ul>
        </div>
      </div>
    </SectionContainer>
  )
}
