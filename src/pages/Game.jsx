import { useEffect, useRef } from 'react'
import GameResult from '../components/GameResult.jsx'
import GameStats from '../components/GameStats.jsx'
import Logo from '../components/Logo.jsx'
import WordChain from '../components/WordChain.jsx'
import WordForm from '../components/WordForm.jsx'
import useTurnTimer from '../hooks/useTurnTimer.js'
import { useValidateWord } from '../hooks/useValidateWord.js'
import { keepFocusInDialog } from '../utils/dialogFocus.js'
import { pointsLabel } from '../utils/gameRules.js'
import './Game.css'

export default function Game({ gameId, playerName, rank, onFinish, onReplay, onRanking, onBack }) {
  const { input, updateInput, usedWords: words, error, isValidating, validateWord } = useValidateWord()
  const { deadline, secondsLeft, startTurn } = useTurnTimer()
  const exitDialog = useRef(null)

  const lastWord = words.at(-1)
  const score = words.reduce((sum, word) => sum + word.length, 0)
  const hasStarted = deadline !== null
  const isFinished = hasStarted && secondsLeft === 0

  useEffect(() => {
    if (isFinished) onFinish({ id: gameId, playerName, score, wordCount: words.length })
  }, [gameId, isFinished, onFinish, playerName, score, words.length])

  useEffect(() => {
    if (isFinished) exitDialog.current?.close()
  }, [isFinished])

  function requestExit() {
    if (words.length === 0) {
      onBack()
      return
    }
    exitDialog.current.showModal()
  }

  async function submitWord() {
    const validatedAt = await validateWord(deadline)
    if (validatedAt !== null) startTurn(validatedAt)
  }

  return (
    <main className="page game">
      <header className="game__header">
        <div className="brand">
          <Logo />
          <h1>Palabras encadenadas</h1>
        </div>
        <div className="game__player">
          <p>{isFinished ? 'Jugador' : 'Jugando'}: <strong>{playerName}</strong></p>
          {!isFinished && (
            <button className="button button--ghost" type="button" onClick={requestExit}>Salir</button>
          )}
        </div>
      </header>

      <div className={isFinished ? 'game__layout game__layout--finished' : 'game__layout'}>
        <WordChain words={words} lastLetter={lastWord?.at(-1)} isFinished={isFinished} />

        {isFinished ? (
          <GameResult
            score={score}
            wordCount={words.length}
            rank={rank}
            onReplay={onReplay}
            onRanking={onRanking}
            onBack={onBack}
          />
        ) : (
          <aside className="game__side">
            <GameStats score={score} wordCount={words.length} lastWord={lastWord} secondsLeft={secondsLeft} hasStarted={hasStarted} />
            <WordForm
              input={input}
              error={error}
              isValidating={isValidating}
              lastWord={lastWord}
              onChange={updateInput}
              onSubmit={submitWord}
            />
          </aside>
        )}
      </div>

      <dialog
        ref={exitDialog}
        className="confirm-dialog"
        aria-labelledby="exit-title"
        aria-describedby="exit-text"
        onKeyDown={keepFocusInDialog}
      >
        <h2 id="exit-title">¿Abandonar la partida?</h2>
        <p id="exit-text">
          Vas a perder tu camino de {words.length} {words.length === 1 ? 'palabra' : 'palabras'} y {score} {pointsLabel(score)}.
          Esta partida no se guarda en el ranking. El reloj sigue corriendo mientras decidís.
        </p>
        <div className="confirm-dialog__actions">
          <button className="button" type="button" onClick={() => exitDialog.current.close()}>
            Seguir jugando
          </button>
          <button className="button confirm-dialog__leave" type="button" onClick={onBack}>
            Salir igual
          </button>
        </div>
      </dialog>
    </main>
  )
}
