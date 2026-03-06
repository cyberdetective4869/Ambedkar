"use client"

import SectionContainer from "@/src/components/SectionContainer"
import TimelineItem from "@/src/components/TimelineItem"
import { timeline } from "@/src/data/timelineData"

export default function TimelineSection() {
  return (
    <SectionContainer id="timeline">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <h2 className="section-title mb-4">Life Timeline</h2>
        <p className="section-copy">
          From early education to constitutional leadership, key milestones in
          Ambedkar&apos;s life show a sustained project of justice and reform.
        </p>
      </div>

      <div className="mx-auto max-w-4xl border-l-2 border-[#b4c3df] pl-2 md:pl-7">
        {timeline.map((item, index) => (
          <TimelineItem
            key={index}
            item={item}
          />
        ))}
      </div>
    </SectionContainer>
  )
}
