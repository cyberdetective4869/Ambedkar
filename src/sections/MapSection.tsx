import SectionContainer from "@/src/components/SectionContainer"

const places = [
  { city: "Mhow", note: "Birthplace (1891)" },
  { city: "Mumbai", note: "Education and public life" },
  { city: "New York", note: "Columbia University studies" },
  { city: "London", note: "Legal and economic studies" },
  { city: "Nagpur", note: "Buddhist conversion (1956)" },
  { city: "Delhi", note: "Constitutional drafting and ministry" }
]

export default function MapSection() {
  return (
    <SectionContainer id="map">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <h2 className="section-title mb-4">Places of Influence</h2>
        <p className="section-copy">
          Cities that shaped Ambedkar&apos;s scholarship, activism, and leadership.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <div className="surface-card p-6">
          <div className="grid h-64 place-items-center rounded-xl border border-dashed border-[#c0cade] bg-gradient-to-br from-[#f6f8ff] to-[#eef3ff] text-center text-[#42506a]">
            <div>
              <p className="text-sm uppercase tracking-widest">Map Layer</p>
              <p className="display-font mt-2 text-xl text-[#243558]">Historical Journey Overview</p>
            </div>
          </div>
        </div>

        <div className="surface-card p-6">
          <h3 className="mb-4 font-semibold text-[#0f2143]">Key Locations</h3>
          <ul className="space-y-3">
            {places.map((place) => (
              <li key={place.city} className="rounded-lg bg-[#f5f7fc] px-4 py-3">
                <p className="font-semibold text-[#1f3f83]">{place.city}</p>
                <p className="text-sm text-[#5b6678]">{place.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionContainer>
  )
}
