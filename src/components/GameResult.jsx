import { SCORE_LIMIT } from '../services/scoreStorage.js'

export default function GameResult({ score, wordCount, rank, onReplay, onRanking, onBack }) {
  return (
    <section className="game-result" aria-labelledby="game-result-title" aria-live="polite">
      <p className="game-result__kicker">Se terminó el tiempo</p>
      <h2 id="game-result-title">¡Partida terminada!</h2>
      <dl className="game-result__stats">
        <div>
          <dt>Puntaje final</dt>
          <dd>{score}</dd>
        </div>
        <div>
          <dt>Palabras encadenadas</dt>
          <dd>{wordCount}</dd>
        </div>
      </dl>
      <p className={rank >= 0 ? 'status status--ok' : 'status status--info'}>
        {rank >= 0
          ? `Entraste al ranking en el puesto ${rank + 1}`
          : `Esta vez no entraste al top ${SCORE_LIMIT}. ¡Probá de nuevo!`}
      </p>
      <div className="game-result__actions">
        <button className="button" type="button" onClick={onReplay}>Jugar otra vez</button>
        <button className="button button--outline" type="button" onClick={onRanking}>Ver ranking</button>
        <button className="link-button" type="button" onClick={onBack}>Volver al inicio</button>
      </div>
    </section>
  )
}
