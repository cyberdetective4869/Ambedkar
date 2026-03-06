import BookCard from "@/src/components/BookCard"
import SectionContainer from "@/src/components/SectionContainer"
import { books } from "@/src/data/booksData"

export default function BooksSection() {
  return (
    <SectionContainer id="books">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <h2 className="section-title mb-4">Major Writings</h2>
        <p className="section-copy">
          Ambedkar&apos;s books combined legal argument, historical method, and
          policy insight. Click a title to read a short summary.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {books.map((book) => (
          <BookCard key={book.title} title={book.title} summary={book.summary} />
        ))}
      </div>
    </SectionContainer>
  )
}
