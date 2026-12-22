import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { BookGrid, BookGridSkeleton } from '../components/resources/BookGrid'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { MIN_QUERY_LENGTH, PAGE_SIZE, useBookSearch } from '../hooks/useBookSearch'

const DEFAULT_QUERY = 'computer science'
const TYPING_DELAY_MS = 600
const suggestedTopics = ['computer science', 'algorithms', 'javascript', 'databases', 'linear algebra', 'machine learning']

export function ResourcesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? DEFAULT_QUERY
  const page = Math.max(1, Number.parseInt(searchParams.get('page'), 10) || 1)

  const [input, setInput] = useState(query)
  const { status, books, total, error, retry } = useBookSearch(query, page)

  const search = (text) => {
    setInput(text)
    setSearchParams({ q: text.trim() })
  }

  // Search shortly after the student stops typing.
  useEffect(() => {
    const text = input.trim()
    if (text === query || text.length < MIN_QUERY_LENGTH) return undefined
    const timer = setTimeout(() => setSearchParams({ q: text }), TYPING_DELAY_MS)
    return () => clearTimeout(timer)
  }, [input, query, setSearchParams])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (input.trim().length >= MIN_QUERY_LENGTH) search(input)
  }

  const goToPage = (nextPage) => {
    setSearchParams({ q: query, page: nextPage })
    window.scrollTo(0, 0)
  }

  const isTooShort = input.trim().length < MIN_QUERY_LENGTH
  const isLoading = status === 'loading'
  const lastPage = Math.ceil(total / PAGE_SIZE)

  return (
    <>
      <title>Resources | EduFlow</title>
      <PageHeader title="Resource library">
        Search millions of books in Open Library, a free catalogue run by the Internet Archive.
      </PageHeader>

      <form className="filters" role="search" onSubmit={handleSubmit}>
        <div className="filters__row">
          <label className="search-field">
            <span className="visually-hidden">Search books</span>
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={input}
              onChange={({ target }) => setInput(target.value)}
              placeholder="Search by title, author or subject"
            />
          </label>
          <Button type="submit" disabled={isTooShort}>
            Search
          </Button>
        </div>
        <div className="chips" role="group" aria-label="Suggested topics">
          {suggestedTopics.map((topic) => (
            <button key={topic} type="button" className="chip" aria-pressed={query === topic} onClick={() => search(topic)}>
              {topic}
            </button>
          ))}
        </div>
      </form>

      <div className="results-bar">
        <p role="status">
          {isTooShort && 'Type at least 3 characters to search.'}
          {!isTooShort && isLoading && `Searching for “${query}”`}
          {!isTooShort && status === 'success' && total > 0 && `${total.toLocaleString('en')} results for “${query}”`}
        </p>
      </div>

      {isLoading && books.length === 0 && <BookGridSkeleton />}

      {status === 'error' && (
        <div role="alert">
          <EmptyState title="Books could not be loaded" action={<Button onClick={retry}>Try again</Button>}>
            {error}
          </EmptyState>
        </div>
      )}

      {status === 'success' && books.length === 0 && (
        <EmptyState
          title={`No books found for “${query}”`}
          action={<Button onClick={() => search(DEFAULT_QUERY)}>Show computer science</Button>}
        >
          Check the spelling, or search for a broader subject.
        </EmptyState>
      )}

      {books.length > 0 && (
        <>
          <BookGrid books={books} isStale={isLoading} />
          <nav className="pager" aria-label="Result pages">
            <Button variant="secondary" disabled={page === 1 || isLoading} onClick={() => goToPage(page - 1)}>
              Previous
            </Button>
            <span>
              Page {page.toLocaleString('en')} of {lastPage.toLocaleString('en')}
            </span>
            <Button variant="secondary" disabled={page >= lastPage || isLoading} onClick={() => goToPage(page + 1)}>
              Next
            </Button>
          </nav>
        </>
      )}
    </>
  )
}
