import { useCallback, useEffect, useState } from 'react'
import Game from './pages/Game.jsx'
import Home from './pages/Home.jsx'
import Ranking from './pages/Ranking.jsx'
import { addScore, readScores, saveScores } from './services/scoreStorage.js'

function App() {
  const [screen, setScreen] = useState('home')
  const [game, setGame] = useState(null)
  const [scores, setScores] = useState(readScores)

  useEffect(() => {
    saveScores(scores)
  }, [scores])

  const finishGame = useCallback((result) => {
    setScores((previous) => addScore(previous, result))
  }, [])

  function startGame(playerName) {
    const id = crypto.getRandomValues(new Uint32Array(4)).join('-')
    setGame({ id, playerName })
    setScreen('game')
  }

  if (screen === 'game' && game) {
    return (
      <Game
        key={game.id}
        gameId={game.id}
        playerName={game.playerName}
        rank={scores.findIndex(({ id }) => id === game.id)}
        onFinish={finishGame}
        onReplay={() => startGame(game.playerName)}
        onRanking={() => setScreen('ranking')}
        onBack={() => setScreen('home')}
      />
    )
  }

  if (screen === 'ranking') {
    return (
      <Ranking
        scores={scores}
        highlightId={game?.id}
        onBack={() => setScreen('home')}
      />
    )
  }

  return (
    <Home
      scores={scores}
      initialName={game?.playerName ?? ''}
      onPlay={startGame}
      onRanking={() => setScreen('ranking')}
    />
  )
}

export default App
