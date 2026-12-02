import { useEffect, useRef, useState } from 'react'
import './WordChain.css'

const ROW_HEIGHT = 112
const LONG_WORD = 9
const TOP_OFFSET = 44
const NARROW_QUERY = '(max-width: 40rem)'
const COLUMN_X = {
  2: [24, 76],
  3: [17, 50, 83],
}

function getColumns() {
  return window.matchMedia(NARROW_QUERY).matches ? 2 : 3
}


function slotPosition(index, columns) {
  const row = Math.floor(index / columns)
  const column = index % columns
  const xs = COLUMN_X[columns]
  return {
    x: xs[row % 2 === 0 ? column : columns - 1 - column],
    y: TOP_OFFSET + row * ROW_HEIGHT,
  }
}

export default function WordChain({ words, lastLetter, isFinished }) {
  const [columns, setColumns] = useState(getColumns)
  const markerRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia(NARROW_QUERY)
    const updateColumns = () => setColumns(media.matches ? 2 : 3)
    media.addEventListener('change', updateColumns)
    return () => media.removeEventListener('change', updateColumns)
  }, [])

  useEffect(() => {
    markerRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [words.length])

  const markerIndex = words.length
  const slotCount = Math.max(columns * 3, (Math.ceil((markerIndex + 1) / columns) + 1) * columns)
  const rowCount = slotCount / columns
  const height = TOP_OFFSET * 2 + (rowCount - 1) * ROW_HEIGHT
  const slots = Array.from({ length: slotCount }, (_, index) => slotPosition(index, columns))
  const roadSegments = slots.slice(1).map((to, index) => {
    const from = slots[index]
    if (from.y === to.y) {
      const left = Math.min(from.x, to.x)
      return {
        direction: 'horizontal',
        style: { left: `calc(${left}% - 14px)`, width: `calc(${Math.abs(to.x - from.x)}% + 28px)`, top: from.y },
      }
    }
    return {
      direction: 'vertical',
      style: { left: `${from.x}%`, top: from.y - 14, height: to.y - from.y + 28 },
    }
  })
  const marker = slots[markerIndex]

  let title = '¿Hasta dónde llegás?'
  if (isFinished) title = 'Tu camino final'
  else if (words.length === 0) title = 'Tu camino empieza acá'

  return (
    <section className="path-board" aria-labelledby="path-board-title">
      <h2 id="path-board-title" className="path-board__title">{title}</h2>
      <div className="path-board__scroll">
        <div className={`path-board__track path-board__track--cols-${columns}`} style={{ height }}>
          {roadSegments.map(({ direction, style }, index) => (
            <span key={`road-${index}`} className={`path-road path-road--${direction}`} style={style} aria-hidden="true" />
          ))}

          {slots.slice(markerIndex + 1).map(({ x, y }, index) => (
            <span
              key={`slot-${markerIndex + 1 + index}`}
              className="path-board__slot"
              style={{ left: `${x}%`, top: y }}
              aria-hidden="true"
            />
          ))}

          <ol className="path-board__words" aria-label="Cadena de palabras">
            {words.map((word, index) => {
              const { x, y } = slots[index]
              const isNewest = !isFinished && index === words.length - 1
              const className = [
                'path-node',
                word.length > LONG_WORD && 'path-node--long',
                isNewest && 'path-node--newest',
              ].filter(Boolean).join(' ')
              return (
                <li
                  key={word}
                  className={className}
                  style={{ left: `${x}%`, top: y }}
                >
                  {word}
                </li>
              )
            })}
          </ol>

          {isFinished ? (
            <span ref={markerRef} className="path-board__flag" style={{ left: `${marker.x}%`, top: marker.y }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
              </svg>
              Llegaste hasta acá
            </span>
          ) : (
            <span ref={markerRef} className="path-board__current" style={{ left: `${marker.x}%`, top: marker.y }} aria-hidden="true">
              {lastLetter ? `${lastLetter}…` : 'Salida'}
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
