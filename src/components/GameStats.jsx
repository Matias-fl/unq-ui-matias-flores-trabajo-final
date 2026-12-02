import { useEffect, useState } from 'react'
import { TURN_SECONDS } from '../utils/gameRules.js'

const RADIUS = 50
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const GAIN_DURATION = 2000

function timerTone(secondsLeft, hasStarted) {
  if (!hasStarted) return 'idle'
  if (secondsLeft <= 3) return 'low'
  if (secondsLeft > 10) return 'ok'
  return 'mid'
}

function timerNote(secondsLeft, hasStarted) {
  if (!hasStarted) return 'El reloj arranca con tu primera palabra válida'
  if (secondsLeft === TURN_SECONDS) return '¡Reloj de nuevo en 15!'
  if (secondsLeft <= 3) return '¡Apurate, se termina el tiempo!'
  return 'Las palabras rechazadas no reinician el reloj'
}

export default function GameStats({ score, wordCount, lastWord, secondsLeft, hasStarted }) {
  const progress = secondsLeft / TURN_SECONDS
  const [hiddenGainFor, setHiddenGainFor] = useState(0)
  const showGain = wordCount > 0 && hiddenGainFor !== wordCount

  useEffect(() => {
    if (wordCount === 0) return
    const timeout = setTimeout(() => setHiddenGainFor(wordCount), GAIN_DURATION)
    return () => clearTimeout(timeout)
  }, [wordCount])

  return (
    <section className="timer-card" aria-label="Tiempo y puntaje">
      <div className="timer-card__box">
        <div role="timer" aria-label={`Quedan ${secondsLeft} de ${TURN_SECONDS} segundos`} className={`timer-ring timer-ring--${timerTone(secondsLeft, hasStarted)}`}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="timer-ring__track" cx="60" cy="60" r={RADIUS} />
            <circle
              className="timer-ring__value"
              cx="60"
              cy="60"
              r={RADIUS}
              strokeDasharray={`${CIRCUMFERENCE * progress} ${CIRCUMFERENCE}`}
              transform="rotate(-90 60 60)"
            />
          </svg>
          <span>{secondsLeft}</span>
        </div>
        <dl className="timer-card__stats">
          <div>
            <dt>Puntaje</dt>
            <dd className="timer-card__score">
              {score}
              {showGain && (
                <span key={wordCount} className="timer-card__gain" aria-hidden="true">+{lastWord.length}</span>
              )}
            </dd>
          </div>
          <div>
            <dt>Palabras</dt>
            <dd className="timer-card__words">{wordCount}</dd>
          </div>
        </dl>
      </div>
      <p className="timer-card__note">{timerNote(secondsLeft, hasStarted)}</p>
    </section>
  )
}
