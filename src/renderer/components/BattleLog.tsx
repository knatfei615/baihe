import React from 'react'
import { BattleLogEntry } from '../../game/types'

interface BattleLogProps {
  entries: BattleLogEntry[]
}

const BattleLog: React.FC<BattleLogProps> = ({ entries }) => {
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
      case 'both':
        return '双方'
      case 'none':
        return '系统'
      default:
        return actor
    }
  }

  const getEffectText = (effects: any) => {
    const parts = []
    if (effects.staminaCost > 0) {
      parts.push(`体力-${effects.staminaCost}`)
    }
    if (effects.mentalChange !== 0) {
      parts.push(`心神${effects.mentalChange > 0 ? '+' : ''}${effects.mentalChange}`)
    }
    if (effects.arousalChange !== 0) {
      parts.push(`兴奋${effects.arousalChange > 0 ? '+' : ''}${effects.arousalChange}`)
    }
    if (effects.pleasureChange !== 0) {
      parts.push(`快感${effects.pleasureChange > 0 ? '+' : ''}${effects.pleasureChange}`)
    }
    return parts.length > 0 ? parts.join(', ') : '无效果'
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-bold text-purple-800 mb-4">战斗日志</h3>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {entries.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">暂无战斗记录</p>
        ) : (
          entries.map((entry, index) => (
            <div
              key={index}
              className={`p-3 rounded border-l-4 ${
                entry.success
                  ? 'border-green-500 bg-green-50'
                  : 'border-red-500 bg-red-50'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-sm font-medium text-gray-700">
                  第{entry.turn}回合 - {getPhaseLabel(entry.phase)}
                </span>
                <span className={`text-xs px-2 py-1 rounded ${
                  entry.success
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {entry.success ? '成功' : '失败'}
                </span>
              </div>
              
              <div className="text-sm text-gray-600 mb-1">
                <span className="font-medium">{getActorLabel(entry.actor)}</span>
                {entry.action && (
                  <>
                    <span className="mx-1">使用了</span>
                    <span className="font-medium text-purple-600">{entry.action}</span>
                  </>
                )}
                {entry.target && entry.target !== 'none' && (
                  <>
                    <span className="mx-1">对</span>
                    <span className="font-medium">{getActorLabel(entry.target)}</span>
                  </>
                )}
              </div>
              
              <p className="text-sm text-gray-700 mb-2">{entry.message}</p>
              
              {getEffectText(entry.effects) !== '无效果' && (
                <div className="text-xs text-gray-500">
                  效果: {getEffectText(entry.effects)}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default BattleLog

