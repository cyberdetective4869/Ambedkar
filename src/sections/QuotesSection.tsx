import QuoteCarousel from "@/src/components/QuoteCarousel"
import SectionContainer from "@/src/components/SectionContainer"
import { quotes } from "@/src/data/quotesData"

export default function QuotesSection() {
  return (
    <SectionContainer id="quotes">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <h2 className="section-title mb-4">Selected Quotes</h2>
        <p className="section-copy">
          Words that continue to shape conversations around liberty, social
          democracy, and constitutional ethics.
        </p>
      </div>
      <QuoteCarousel quotes={quotes} />
    </SectionContainer>
  )
}
