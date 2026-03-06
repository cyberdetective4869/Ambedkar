import SectionContainer from "@/src/components/SectionContainer"

const movements = [
  {
    name: "Mahad Satyagraha (1927)",
    detail:
      "A direct action campaign asserting Dalit rights to access public water resources."
  },
  {
    name: "Kalaram Temple Entry Movement (1930)",
    detail:
      "A mass protest for equal religious access and against caste-based exclusion."
  },
  {
    name: "Political Representation Efforts",
    detail:
      "Advocated separate electorates and robust constitutional safeguards for marginalized groups."
  }
]

export default function MovementsSection() {
  return (
    <SectionContainer id="movements">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <h2 className="section-title mb-4">Social and Political Movements</h2>
        <p className="section-copy">
          Ambedkar&apos;s activism connected ground-level mobilization with policy
          reform and legal guarantees.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {movements.map((movement) => (
          <article key={movement.name} className="surface-card p-6">
            <h3 className="mb-3 text-lg font-semibold text-[#0f2143]">{movement.name}</h3>
            <p className="section-copy">{movement.detail}</p>
          </article>
        ))}
      </div>
    </SectionContainer>
  )
}
