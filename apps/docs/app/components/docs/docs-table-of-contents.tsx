import * as FumadocsToc from 'fumadocs-core/toc'
import { type CSSProperties, type ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import { Collapsible } from '@/lib/foundation'
import { useAppI18n } from '@/lib/i18n'

type TrackPosition = [top: number, bottom: number, x: number]
type TrackLength = [top: number, bottom: number]

interface IComputedTrack {
  width: number
  height: number
  path: string
  positions: TrackPosition[]
  itemLineLengths: TrackLength[]
}

interface IPreviousTrack {
  startIndex: number
  endIndex: number
  isUp: boolean
}

const ContentsIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M4 6h2M4 10h2M4 14h2M9 6h7M9 10h7M9 14h7"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.4"
    />
  </svg>
)

const getLineOffset = (depth: number) => {
  if (depth <= 2) return 8
  if (depth === 3) return 16
  return 24
}

const getItemOffset = (depth: number) => {
  if (depth <= 2) return 20
  if (depth === 3) return 32
  return 44
}

const TocTrack = ({ computed }: { computed: IComputedTrack }) => {
  const trackRef = useRef<HTMLSpanElement>(null)
  const previousRef = useRef<IPreviousTrack | null>(null)
  const toc = FumadocsToc.useTOC()

  const calculate = (items: FumadocsToc.TOCItemInfo[]) => {
    const values: Record<string, string> = {
      '--track-opacity': '0',
      '--track-top': '0px',
      '--track-bottom': '0px',
      '--offset-distance': '0px',
    }
    const startIndex = items.findIndex((item) => item.active)
    if (startIndex < 0) return values

    const endIndex = items.findLastIndex((item) => item.active)
    values['--track-top'] = `${computed.positions[startIndex]?.[0] ?? 0}px`
    values['--track-bottom'] = `${computed.positions[endIndex]?.[1] ?? 0}px`

    let isUp = false
    if (previousRef.current) {
      const previous = previousRef.current
      isUp =
        previous.startIndex > startIndex ||
        previous.endIndex > endIndex ||
        (previous.startIndex === startIndex && previous.endIndex === endIndex && previous.isUp)
    }
    previousRef.current = { startIndex, endIndex, isUp }

    const activeIndex = isUp ? startIndex : endIndex
    const activeLength = computed.itemLineLengths[activeIndex]
    if (activeLength) {
      values['--offset-distance'] = `${activeLength[isUp ? 0 : 1]}px`
      values['--track-opacity'] = '1'
    }
    return values
  }

  FumadocsToc.useTOCListener((items) => {
    const track = trackRef.current
    if (!track) return
    for (const [name, value] of Object.entries(calculate(items))) {
      track.style.setProperty(name, value)
    }
  })

  return (
    <span
      ref={trackRef}
      className="toc-track"
      aria-hidden="true"
      style={
        {
          width: computed.width,
          height: computed.height,
          ...calculate(toc.get()),
        } as CSSProperties
      }
    >
      <svg viewBox={`0 0 ${computed.width} ${computed.height}`} aria-hidden="true">
        <path className="toc-track-base" d={computed.path} />
      </svg>
      <svg
        className="toc-track-active"
        viewBox={`0 0 ${computed.width} ${computed.height}`}
        aria-hidden="true"
      >
        <path d={computed.path} />
      </svg>
      <span className="toc-track-thumb" style={{ offsetPath: `path("${computed.path}")` }} />
    </span>
  )
}

const TocList = ({
  toc,
  onItemClick,
}: {
  toc: FumadocsToc.TOCItemType[]
  onItemClick?: () => void
}) => {
  const listRef = useRef<HTMLUListElement>(null)
  const [computed, setComputed] = useState<IComputedTrack | null>(null)

  const measure = useCallback(() => {
    const list = listRef.current
    if (!list || list.clientHeight === 0 || toc.length === 0) return

    let width = 0
    let height = 0
    let path = ''
    const positions: TrackPosition[] = []
    const listRect = list.getBoundingClientRect()

    toc.forEach((item) => {
      const anchor = list.querySelector<HTMLElement>(`a[href="${item.url}"]`)
      if (!anchor) return

      const styles = getComputedStyle(anchor)
      const anchorRect = anchor.getBoundingClientRect()
      const x = getLineOffset(item.depth) + 0.5
      const top = anchorRect.top - listRect.top + Number.parseFloat(styles.paddingTop)
      const bottom = anchorRect.bottom - listRect.top - Number.parseFloat(styles.paddingBottom)
      const previous = positions.at(-1)

      width = Math.max(width, x + 8)
      height = Math.max(height, bottom)
      path += previous
        ? ` C ${previous[2]} ${top - 4} ${x} ${previous[1] + 4} ${x} ${top} L ${x} ${bottom}`
        : ` M ${x} ${top} L ${x} ${bottom}`
      positions.push([top, bottom, x])
    })

    if (positions.length === 0) return

    const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    pathElement.setAttribute('d', path)
    const totalLength = pathElement.getTotalLength()
    const itemLineLengths: TrackLength[] = []

    positions.forEach(([top, bottom], index) => {
      let length =
        index > 0
          ? (itemLineLengths[index - 1]?.[1] ?? 0) + (top - (positions[index - 1]?.[1] ?? 0))
          : top
      while (length < totalLength && pathElement.getPointAtLength(length).y < top) length += 1
      itemLineLengths.push([length, length + bottom - top])
    })

    setComputed({ width, height, path, positions, itemLineLengths })
  }, [toc])

  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const observer = new ResizeObserver(measure)
    observer.observe(list)
    measure()
    return () => observer.disconnect()
  }, [measure])

  return (
    <ul ref={listRef} className="toc-list">
      {computed ? <TocTrack computed={computed} /> : null}
      {toc.map((item) => (
        <li key={item.url} className="toc-list-item">
          <FumadocsToc.TOCItem
            href={item.url}
            onClick={onItemClick}
            style={{ '--toc-offset': `${getItemOffset(item.depth)}px` } as CSSProperties}
          >
            {item.title}
          </FumadocsToc.TOCItem>
        </li>
      ))}
    </ul>
  )
}

const DocsTableOfContents = ({ toc }: { toc: FumadocsToc.TOCItemType[] }) => {
  const { isThai } = useAppI18n()
  const containerRef = useRef<HTMLElement>(null)
  const title = isThai ? 'ในหน้านี้' : 'On this page'

  return (
    <div className="docs-toc">
      <nav className="docs-toc-inner" ref={containerRef} aria-label={title}>
        <p className="toc-title">
          <ContentsIcon />
          {title}
        </p>
        <FumadocsToc.ScrollProvider containerRef={containerRef}>
          <TocList toc={toc} />
        </FumadocsToc.ScrollProvider>
      </nav>
    </div>
  )
}

const ProgressCircle = ({ value }: { value: number }) => {
  const radius = 7.25
  const circumference = 2 * Math.PI * radius

  return (
    <svg className="docs-toc-progress" viewBox="0 0 18 18" aria-hidden="true">
      <circle cx="9" cy="9" r={radius} />
      <circle
        className="docs-toc-progress-value"
        cx="9"
        cy="9"
        r={radius}
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - value)}
      />
    </svg>
  )
}

const MobileTocLabel = ({ toc, open }: { toc: FumadocsToc.TOCItemType[]; open: boolean }) => {
  const { isThai } = useAppI18n()
  const items = FumadocsToc.useItems()
  const activeIndex = items.findLastIndex((item) => item.active)
  const activeTitle: ReactNode = activeIndex >= 0 ? items[activeIndex]?.original.title : null
  const progress = activeIndex >= 0 ? (activeIndex + 1) / Math.max(1, toc.length) : 0

  return (
    <span className="docs-toc-mobile-label">
      <ProgressCircle value={progress} />
      <span>{!open && activeTitle ? activeTitle : isThai ? 'ในหน้านี้' : 'On this page'}</span>
    </span>
  )
}

const DocsMobileTableOfContents = ({ toc }: { toc: FumadocsToc.TOCItemType[] }) => {
  const { isThai } = useAppI18n()
  const [open, setOpen] = useState(false)
  const title = isThai ? 'ในหน้านี้' : 'On this page'

  return (
    <Collapsible
      className="docs-toc-mobile"
      trigger={<MobileTocLabel toc={toc} open={open} />}
      open={open}
      onOpenChange={setOpen}
    >
      <nav aria-label={title}>
        <TocList toc={toc} onItemClick={() => setOpen(false)} />
      </nav>
    </Collapsible>
  )
}

export { DocsMobileTableOfContents, DocsTableOfContents }
