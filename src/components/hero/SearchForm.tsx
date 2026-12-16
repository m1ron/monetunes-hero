// Artist search: input with a search icon and the primary call to action
import { useId, useRef, useState, type FormEvent } from 'react'
import { Button } from '../ui/Button'

export function SearchForm() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const statusId = useId()

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = query.trim()
    if (!value) {
      setStatus('Enter an artist name or a Spotify link.')
      inputRef.current?.focus()
      return
    }
    // The scan itself is the product's API and out of scope here: confirm the input instead.
    // Copy pending client review.
    setStatus(`Searching 200+ societies for “${value}”…`)
  }

  return (
    <>
      <form role="search" onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="size-4 text-fg-secondary absolute top-1/2 left-4 -translate-y-1/2 pointer-events-none"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            name="artist"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Artist name or Spotify link"
            aria-label="Artist name or Spotify link"
            aria-describedby={statusId}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className="w-full h-12 pl-11 pr-4 border border-fg/14 rounded-sm text-fg bg-surface-1 placeholder:text-fg-secondary focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/25 [&::-webkit-search-cancel-button]:appearance-none"
          />
        </div>
        <Button type="submit" size="lg">
          Find my royalties
        </Button>
      </form>
      <p id={statusId} aria-live="polite" className="mt-3 text-fg-secondary text-sm empty:mt-0">
        {status}
      </p>
    </>
  )
}
