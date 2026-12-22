import { BookCover } from './BookCover'

const formatAuthors = ([first, second, ...others]) => {
  if (!first) return 'Author not listed'
  if (!second) return first
  return others.length > 0 ? `${first}, ${second} and others` : `${first} and ${second}`
}

const formatDetails = ({ year, editions }) =>
  [year, editions > 1 && `${editions} editions`].filter(Boolean).join(', ')

export function BookGrid({ books, isStale }) {
  return (
    <ul className={isStale ? 'book-grid is-stale' : 'book-grid'}>
      {books.map((book) => (
        <li key={book.id} className="book">
          <a href={book.url} target="_blank" rel="noreferrer">
            <BookCover title={book.title} coverUrl={book.coverUrl} />
            <h3>{book.title}</h3>
          </a>
          <p>{formatAuthors(book.authors)}</p>
          <p className="book__details">{formatDetails(book)}</p>
        </li>
      ))}
    </ul>
  )
}

export function BookGridSkeleton({ count = 12 }) {
  return (
    <div role="status">
      <span className="visually-hidden">Searching Open Library</span>
      <ul className="book-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className="book">
            <div className="book__cover skeleton" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line is-short" />
          </li>
        ))}
      </ul>
    </div>
  )
}
