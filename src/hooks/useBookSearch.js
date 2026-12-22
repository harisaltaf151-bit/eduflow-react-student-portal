import { useEffect, useState } from 'react'

const SEARCH_URL = 'https://openlibrary.org/search.json'
const FIELDS = 'key,title,author_name,cover_i,first_publish_year,edition_count'
const TIMEOUT_MS = 20000

export const PAGE_SIZE = 18
export const MIN_QUERY_LENGTH = 3

const emptyResult = { requestKey: '', books: [], total: 0, error: '' }

const toBook = ({ key, title, author_name: authors = [], cover_i: coverId, ...rest }) => ({
  id: key,
  title,
  authors,
  coverUrl: coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : '',
  year: rest.first_publish_year,
  editions: rest.edition_count ?? 0,
  url: `https://openlibrary.org${key}`,
})

const getErrorMessage = (error) => {
  if (!navigator.onLine) return 'You appear to be offline. Reconnect, then try again.'
  if (error.name === 'TimeoutError') return 'Open Library took too long to answer. Try again in a moment.'
  if (error.status === 429) return 'Open Library is limiting requests. Wait a minute, then try again.'
  if (error.status) return `Open Library returned an error (${error.status}). Try again in a moment.`
  return 'EduFlow could not reach Open Library. Check your connection, then try again.'
}

// Searches Open Library whenever the query or page changes. The cleanup function
// aborts the previous request so a slow response cannot replace a newer one.
export function useBookSearch(query, page) {
  const [result, setResult] = useState(emptyResult)
  const [attempt, setAttempt] = useState(0)

  const isSearchable = query.length >= MIN_QUERY_LENGTH
  const requestKey = `${query}|${page}|${attempt}`

  useEffect(() => {
    if (!isSearchable) return undefined

    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(TIMEOUT_MS)])

    const loadBooks = async () => {
      try {
        const params = new URLSearchParams({ q: query, page, limit: PAGE_SIZE, fields: FIELDS })
        const response = await fetch(`${SEARCH_URL}?${params}`, { signal })
        if (!response.ok) {
          throw Object.assign(new Error('Request failed'), { status: response.status })
        }
        const { docs, numFound } = await response.json()
        setResult({ requestKey, books: docs.map(toBook), total: numFound, error: '' })
      } catch (error) {
        if (controller.signal.aborted) return
        setResult({ ...emptyResult, requestKey, error: getErrorMessage(error) })
      }
    }

    loadBooks()
    return () => controller.abort()
  }, [query, page, requestKey, isSearchable])

  // A result only counts once it belongs to the current request. Until then the
  // previous books stay available so the page can dim them instead of jumping.
  const getStatus = () => {
    if (!isSearchable) return 'idle'
    if (result.requestKey !== requestKey) return 'loading'
    return result.error ? 'error' : 'success'
  }

  const retry = () => setAttempt((count) => count + 1)
  const { books, total, error } = isSearchable ? result : emptyResult

  return { status: getStatus(), books, total, error, retry }
}
