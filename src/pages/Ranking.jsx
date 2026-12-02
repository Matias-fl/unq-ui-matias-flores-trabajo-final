import Logo from '../components/Logo.jsx'
import { SCORE_LIMIT } from '../services/scoreStorage.js'
import { pointsLabel } from '../utils/gameRules.js'
import './Ranking.css'

const PODIUM_ORDER = [1, 0, 2]

export default function Ranking({ scores, highlightId, onBack }) {
  const emptySlots = Math.max(0, SCORE_LIMIT - scores.length)

  return (
    <main className="page ranking">
      <header className="ranking__header">
        <div className="brand">
          <Logo />
          <span>Palabras encadenadas</span>
        </div>
        <nav className="ranking__nav" aria-label="Navegación">
          <button className="button button--light" type="button" onClick={onBack}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            Volver al inicio
          </button>
        </nav>
      </header>

      <div className="ranking__title">
        <h1>Mejores puntajes</h1>
        <p>Top {SCORE_LIMIT} mejores puntajes</p>
      </div>

      {scores.length === 0 ? (
        <p className="ranking__empty">Todavía no hay puntajes. ¡Jugá una partida para estrenar el ranking!</p>
      ) : (
        <div className="ranking__layout">
          <section className="ranking__podium" aria-label="Podio">
            {PODIUM_ORDER.filter((index) => scores[index]).map((index) => {
              const { id, playerName, score } = scores[index]
              return (
                <div key={id} className={`podium podium--${index + 1}`}>
                  <span className="podium__name">{playerName}</span>
                  <span className="podium__score">{score} pts</span>
                  <div className="podium__block" aria-label={`Puesto ${index + 1}`}>{index + 1}</div>
                </div>
              )
            })}
          </section>

          <section className="ranking__table-card" aria-label="Tabla de puntajes">
            <table className="ranking__table">
              <thead>
                <tr>
                  <th scope="col">Puesto</th>
                  <th scope="col">Jugador</th>
                  <th scope="col" className="ranking__number">Palabras</th>
                  <th scope="col" className="ranking__number">Puntaje</th>
                </tr>
              </thead>
              <tbody>
                {scores.map(({ id, playerName, score, wordCount }, index) => (
                  <tr key={id} className={id === highlightId ? 'ranking__row--last' : undefined}>
                    <td className="ranking__rank">{index + 1}</td>
                    <td className="ranking__player">
                      {playerName}
                      {id === highlightId && <span className="ranking__badge">última partida</span>}
                    </td>
                    <td className="ranking__number">{wordCount ?? '—'}</td>
                    <td className="ranking__number ranking__score">
                      {score} <span className="ranking__unit">{pointsLabel(score)}</span>
                    </td>
                  </tr>
                ))}
                {Array.from({ length: emptySlots }, (_, index) => (
                  <tr key={`empty-${index}`} className="ranking__row--empty">
                    <td className="ranking__rank">{scores.length + index + 1}</td>
                    <td colSpan={3}>Lugar libre</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}
    </main>
  )
}
