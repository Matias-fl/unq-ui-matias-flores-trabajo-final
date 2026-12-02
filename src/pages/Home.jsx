import { useRef, useState } from 'react'
import Logo from '../components/Logo.jsx'
import { pointsLabel, RULES, TURN_SECONDS } from '../utils/gameRules.js'
import { keepFocusInDialog } from '../utils/dialogFocus.js'
import './Home.css'

const EXAMPLE = [
  { start: '', middle: 'gat', end: 'o' },
  { start: 'o', middle: 'vej', end: 'a' },
  { start: 'a', middle: 'vión', end: '' },
]
const PREVIEW_LIMIT = 5

export default function Home({ scores, initialName, onPlay, onRanking }) {
  const [playerName, setPlayerName] = useState(initialName)
  const rulesDialog = useRef(null)

  function openRules() {
    rulesDialog.current.showModal()
    rulesDialog.current.focus()
  }

  const preview = scores.slice(0, PREVIEW_LIMIT)

  function handlePlay(event) {
    event.preventDefault()
    const name = playerName.trim()
    if (name) onPlay(name)
  }

  return (
    <main className="page home">
      <div className="home__top">
        <button
          type="button"
          className="button button--light home__rules"
          aria-haspopup="dialog"
          onClick={openRules}
        >
          <span className="home__rules-icon" aria-hidden="true">?</span>
          ¿Cómo se juega?
        </button>
      </div>

      <div className="home__layout">
        <section className="home__intro">
          <div className="home__kicker">
            <Logo />
            <span>Juego de palabras</span>
          </div>

          <div>
            <h1>Palabras<br />encadenadas</h1>
            <p className="home__lead">
              Formá la cadena más larga que puedas antes de que se acabe el tiempo. 
              Tenés {TURN_SECONDS} segundos por turno.
            </p>
          </div>

          <div className="home__example" aria-label="Ejemplo: gato, oveja, avión suma 14 puntos">
            {EXAMPLE.map(({ start, middle, end }) => (
              <span key={middle} className="home__example-word" aria-hidden="true">
                {start && <u>{start}</u>}{middle}{end && <u>{end}</u>}
              </span>
            ))}
            <span className="home__example-total" aria-hidden="true">= 14 pts</span>
          </div>

          <form className="home__form" onSubmit={handlePlay}>
            <label htmlFor="player-name">¿Cómo te llamás?</label>
            <div className="home__form-row">
              <div className="home__name">
                <input
                  id="player-name"
                  autoComplete="nickname"
                  value={playerName}
                  onChange={(event) => setPlayerName(event.target.value)}
                  maxLength={20}
                  required
                />
                <small aria-hidden="true">{playerName.length}/20</small>
              </div>
              <button className="button" type="submit" disabled={!playerName.trim()}>
                Empezar partida
              </button>
            </div>
          </form>
        </section>

        <aside className="home__scores" aria-labelledby="home-scores-title">
          <div className="home__scores-header">
            <h2 id="home-scores-title">Mejores puntajes</h2>
            {scores.length > 0 && (
              <button type="button" className="link-button" onClick={onRanking}>Ver todos</button>
            )}
          </div>
          {preview.length === 0 ? (
            <p className="home__scores-empty">Todavía no hay puntajes. ¡Sé el primero en el ranking!</p>
          ) : (
            <ol className="home__score-list" role="list">
              {preview.map(({ id, playerName: name, score }, index) => (
                <li key={id} className={index < 3 ? `home__score home__score--top${index + 1}` : 'home__score'}>
                  <span className="home__score-rank">{index + 1}</span>
                  <span className="home__score-name">{name}</span>
                  <strong>{score} {pointsLabel(score)}</strong>
                </li>
              ))}
            </ol>
          )}
          <p className="home__scores-note">Se guardan los 10 mejores puntajes</p>
        </aside>
      </div>

      <dialog
        ref={rulesDialog}
        className="rules-dialog"
        aria-labelledby="rules-title"
        tabIndex={-1}
        onKeyDown={keepFocusInDialog}
      >
        <form method="dialog" className="rules-dialog__content">
          <div className="rules-dialog__header">
            <h2 id="rules-title">Cómo se juega</h2>
            <button className="rules-dialog__close" aria-label="Cerrar reglas">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <ol className="rules-dialog__list">
            {RULES.map(({ title, text }, index) => (
              <li key={title}>
                <span className="rules-dialog__number" aria-hidden="true">{index + 1}</span>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </form>
      </dialog>
    </main>
  )
}
