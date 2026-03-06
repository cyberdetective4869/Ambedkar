import SectionContainer from "@/src/components/SectionContainer"

const references = [
  {
    title: "Constituent Assembly Debates",
    source: "Parliament of India Archives",
    url: "https://eparlib.nic.in"
  },
  {
    title: "Dr. Babasaheb Ambedkar Writings and Speeches",
    source: "Government Publications",
    url: "https://drambedkarwritings.gov.in"
  },
  {
    title: "Columbia University Records",
    source: "Columbia Libraries",
    url: "https://library.columbia.edu"
  },
  {
    title: "Ministry of Social Justice and Empowerment",
    source: "Government of India",
    url: "https://socialjustice.gov.in"
  }
]

export default function ReferencesSection() {
  return (
    <SectionContainer id="references" className="pb-16">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h2 className="section-title mb-4">References</h2>
        <p className="section-copy">
          Starting points for deeper reading and archival research.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {references.map((reference) => (
          <a
            key={reference.title}
            href={reference.url}
            target="_blank"
            rel="noreferrer"
            className="surface-card block p-5 transition hover:-translate-y-1"
          >
            <h3 className="font-semibold text-[#0f2143]">{reference.title}</h3>
            <p className="mt-1 text-sm text-[#5b6678]">{reference.source}</p>
            <p className="mt-3 text-sm text-[#355ca8]">Visit source</p>
          </a>
        ))}
      </div>
    </SectionContainer>
  )
}
