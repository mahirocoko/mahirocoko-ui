import { useDocsSearch } from 'fumadocs-core/search/client'
import { fetchClient } from 'fumadocs-core/search/client/fetch'
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Link, useNavigate } from 'react-router'
import { Button, Dialog } from '@/lib/foundation'
import { useAppI18n } from '@/lib/i18n'

const SearchIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="8.75" cy="8.75" r="5.25" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="m12.75 12.75 3.25 3.25"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
  </svg>
)

const cleanResultText = (value: string) =>
  value
    .replace(/<\/?mark>/g, '')
    .replace(/[`*_#]/g, '')
    .trim()

const DocsSearch = () => {
  const { locale, isThai } = useAppI18n()
  const [open, setOpen] = useState(false)
  const [activeResult, setActiveResult] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const resultRefs = useRef(new Map<string, HTMLAnchorElement>())
  const searchListId = `${useId()}-results`
  const navigate = useNavigate()
  const client = useMemo(() => fetchClient({ api: '/api/search', locale }), [locale])
  const { search, setSearch, query } = useDocsSearch(
    {
      client,
      delayMs: 120,
    },
    [locale],
  )
  const resultEntries = useMemo(
    () =>
      Array.isArray(query.data)
        ? query.data.slice(0, 10).map((result, index) => ({
            key: `${result.id}-${result.url}`,
            optionId: `${searchListId}-option-${index}`,
            result,
          }))
        : [],
    [query.data, searchListId],
  )
  const hasQuery = search.trim().length > 0

  useEffect(() => {
    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || (!event.metaKey && !event.ctrlKey)) return
      event.preventDefault()
      setOpen(true)
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    setActiveResult(resultEntries[0]?.key ?? null)
  }, [resultEntries])

  useEffect(() => {
    if (!activeResult) return
    resultRefs.current.get(activeResult)?.scrollIntoView({ block: 'nearest' })
  }, [activeResult])

  const handleSearchKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (resultEntries.length === 0 || event.nativeEvent.isComposing) return
    const currentIndex = Math.max(
      0,
      resultEntries.findIndex((entry) => entry.key === activeResult),
    )

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const delta = event.key === 'ArrowDown' ? 1 : -1
      const nextIndex = (currentIndex + delta + resultEntries.length) % resultEntries.length
      setActiveResult(resultEntries[nextIndex]?.key ?? null)
      event.preventDefault()
    }

    if (event.key === 'Enter') {
      const selected = resultEntries[currentIndex]
      if (!selected) return
      navigate(selected.result.url)
      setOpen(false)
      event.preventDefault()
    }
  }

  const status = !hasQuery
    ? isThai
      ? 'พิมพ์เพื่อค้นหาในเอกสาร'
      : 'Type to search the documentation.'
    : query.isLoading
      ? isThai
        ? 'กำลังค้นหา…'
        : 'Searching documentation…'
      : query.error
        ? isThai
          ? 'ค้นหาตอนนี้ไม่ได้ ลองอีกครั้งภายหลัง'
          : 'Search is temporarily unavailable.'
        : isThai
          ? `พบ ${resultEntries.length} รายการ`
          : `${resultEntries.length} ${resultEntries.length === 1 ? 'result' : 'results'}`

  return (
    <Dialog
      trigger={
        <Button className="docs-search-trigger site-header-icon-action" leading={<SearchIcon />}>
          <span className="site-visually-hidden">{isThai ? 'ค้นหาเอกสาร' : 'Search docs'}</span>
        </Button>
      }
      title={
        <span className="site-visually-hidden">
          {isThai ? 'ค้นหาในเอกสาร' : 'Search documentation'}
        </span>
      }
      body={
        <div className="docs-search-body">
          <label className="docs-search-input">
            <span className="site-visually-hidden">
              {isThai ? 'ค้นหาในเอกสาร' : 'Search documentation'}
            </span>
            <SearchIcon />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={hasQuery && resultEntries.length > 0}
              aria-controls={hasQuery && resultEntries.length > 0 ? searchListId : undefined}
              aria-activedescendant={
                resultEntries.find((entry) => entry.key === activeResult)?.optionId
              }
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder={isThai ? 'ค้นหาหน้าหรือหัวข้อ' : 'Search pages and headings'}
              autoComplete="off"
              onKeyDown={handleSearchKeyDown}
            />
          </label>

          <p className="docs-search-status" role="status" aria-live="polite">
            {status}
          </p>

          {hasQuery && !query.isLoading && !query.error ? (
            resultEntries.length > 0 ? (
              <div
                id={searchListId}
                className="docs-search-results"
                role="listbox"
                aria-label={isThai ? 'ผลการค้นหาเอกสาร' : 'Documentation search results'}
              >
                {resultEntries.map(({ key, optionId, result }) => (
                  <div key={key} className="docs-search-result" role="none">
                    <Link
                      id={optionId}
                      ref={(element) => {
                        if (element) resultRefs.current.set(key, element)
                        else resultRefs.current.delete(key)
                      }}
                      role="option"
                      aria-selected={activeResult === key}
                      tabIndex={-1}
                      to={result.url}
                      data-active={activeResult === key ? '' : undefined}
                      onFocus={() => setActiveResult(key)}
                      onPointerMove={() => setActiveResult(key)}
                      onClick={() => setOpen(false)}
                    >
                      <span>{cleanResultText(result.content)}</span>
                      {result.breadcrumbs && result.breadcrumbs.length > 0 ? (
                        <small>{result.breadcrumbs.map(cleanResultText).join(' / ')}</small>
                      ) : null}
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="docs-search-empty">
                {isThai
                  ? `ไม่พบเอกสารที่ตรงกับ “${search.trim()}”`
                  : `No documentation matches “${search.trim()}”.`}
              </p>
            )
          ) : null}
        </div>
      }
      footer={
        <p className="docs-search-help" aria-hidden="true">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            {isThai ? 'เลือก' : 'Navigate'}
          </span>
          <span>
            <kbd>↵</kbd>
            {isThai ? 'เปิด' : 'Open'}
          </span>
          <span>
            <kbd>Esc</kbd>
            {isThai ? 'ปิด' : 'Close'}
          </span>
        </p>
      }
      open={open}
      onOpenChange={setOpen}
      closeLabel={isThai ? 'ปิดหน้าต่างค้นหา' : 'Close search dialog'}
      className="docs-search-dialog"
    />
  )
}

export { DocsSearch }
