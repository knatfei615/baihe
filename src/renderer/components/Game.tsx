import React, { useState } from 'react'
import { Character, GameState, BattleLogEntry } from '../../game/types'
import { createSampleCharacters } from '../../game/presets'
import { createGameState, determineFirstPlayer, executeTurn } from '../../game/battle'
import CharacterPanel from './CharacterPanel'
import ActionPanel from './ActionPanel'
import BattleLog from './BattleLog'
import GameStatus from './GameStatus'

const Game: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(createGameState())
  const [player1, setPlayer1] = useState<Character | null>(null)
  const [player2, setPlayer2] = useState<Character | null>(null)
  const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([])
  const [isGameStarted, setIsGameStarted] = useState(false)

  // 初始化游戏
  const initializeGame = () => {
    const { player1: p1, player2: p2 } = createSampleCharacters()
    const firstPlayer = determineFirstPlayer(p1, p2)
    const newGameState = createGameState()
    newGameState.currentActor = firstPlayer
    
    setPlayer1(p1)
    setPlayer2(p2)
    setGameState(newGameState)
    setBattleLog([])
    setIsGameStarted(true)
  }

  // 执行操作
  const executeAction = (_actionId: string) => {
    if (!player1 || !player2 || gameState.isGameOver) return

    // 这里需要根据actionId找到对应的Action对象
    // 暂时使用占位符
    const result = executeTurn(gameState, player1, player2)
    
    setGameState(result.gameState)
    setPlayer1(result.player1)
    setPlayer2(result.player2)
    setBattleLog(prev => [...prev, ...result.log])
  }

  // 重置游戏
  const resetGame = () => {
    setIsGameStarted(false)
    setPlayer1(null)
    setPlayer2(null)
    setGameState(createGameState())
    setBattleLog([])
  }

  if (!isGameStarted) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-purple-800 mb-6">
          欢迎来到百合战域
        </h2>
        <p className="text-lg text-purple-600 mb-8">
          两名女性角色通过性技巧对决，目标是让对手先达到高潮
        </p>
        <button
          onClick={initializeGame}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-colors"
        >
          开始游戏
        </button>
      </div>
    )
  }

  if (!player1 || !player2) {
    return (
      <div className="text-center">
        <p className="text-red-600">游戏初始化失败</p>
        <button
          onClick={resetGame}
          className="mt-4 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        >
          重新开始
        </button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 左侧：角色面板 */}
      <div className="space-y-4">
        <CharacterPanel
          character={player1}
          isActive={gameState.currentActor === 'player1' && !gameState.isGameOver}
          title="玩家1"
        />
        <CharacterPanel
          character={player2}
          isActive={gameState.currentActor === 'player2' && !gameState.isGameOver}
          title="玩家2"
        />
      </div>

      {/* 中间：游戏状态和操作面板 */}
      <div className="space-y-4">
        <GameStatus gameState={gameState} />
        {!gameState.isGameOver && (
          <ActionPanel
            character={gameState.currentActor === 'player1' ? player1 : player2}
            opponent={gameState.currentActor === 'player1' ? player2 : player1}
            gameState={gameState}
            onAction={executeAction}
          />
        )}
        {gameState.isGameOver && (
          <div className="text-center">
            <h3 className="text-xl font-bold text-purple-800 mb-4">
              {gameState.winner === 'player1' ? player1.name : player2.name} 获胜！
            </h3>
            <button
              onClick={resetGame}
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
            >
              重新开始
            </button>
          </div>
        )}
      </div>

      {/* 右侧：战斗日志 */}
      <div>
        <BattleLog entries={battleLog} />
      </div>
    </div>
  )
}

export default Game

