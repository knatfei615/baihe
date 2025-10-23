import React from 'react'
import { GameState } from '../../game/types'

interface GameStatusProps {
  gameState: GameState
}

const GameStatus: React.FC<GameStatusProps> = ({ gameState }) => {
  const getPhaseLabel = (phase: string) => {
    switch (phase) {
      case 'action':
        return '行动阶段'
      case 'position':
        return '姿势结算'
      case 'status':
        return '状态结算'
      case 'update':
        return '数值更新'
      default:
        return phase
    }
  }

  const getActorLabel = (actor: string) => {
    switch (actor) {
      case 'player1':
        return '玩家1'
      case 'player2':
        return '玩家2'
      default:
        return actor
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-bold text-purple-800 mb-4">游戏状态</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">当前回合</span>
          <span className="text-lg font-bold text-purple-600">第{gameState.turn}回合</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">当前阶段</span>
          <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-sm font-medium">
            {getPhaseLabel(gameState.phase)}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">行动者</span>
          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-medium">
            {getActorLabel(gameState.currentActor)}
          </span>
        </div>
        
        {gameState.currentPosition && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-yellow-800">当前姿势</span>
              <span className="text-xs text-yellow-600">
                发起者: {getActorLabel(gameState.positionInitiator || '')}
              </span>
            </div>
            <p className="text-sm text-yellow-700">{gameState.currentPosition.name}</p>
            <p className="text-xs text-yellow-600 mt-1">{gameState.currentPosition.description}</p>
          </div>
        )}
        
        {gameState.isGameOver && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded">
            <div className="text-center">
              <h4 className="text-lg font-bold text-red-800 mb-2">游戏结束</h4>
              <p className="text-sm text-red-700">
                获胜者: {getActorLabel(gameState.winner || '')}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default GameStatus

