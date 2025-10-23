import React, { useState } from 'react'
import { Character, GameState, Action, ActionType } from '../../game/types'
import { getAvailableActions } from '../../game/actions'

interface ActionPanelProps {
  character: Character
  opponent: Character
  gameState: GameState
  onAction: (actionId: string) => void
}

const ActionPanel: React.FC<ActionPanelProps> = ({ character, opponent, gameState, onAction }) => {
  const [selectedActionType, setSelectedActionType] = useState<ActionType>('primary')
  const [selectedAction, setSelectedAction] = useState<Action | null>(null)

  const availableActions = getAvailableActions(character, opponent, selectedActionType)

  const handleActionSelect = (action: Action) => {
    setSelectedAction(action)
  }

  const handleExecuteAction = () => {
    if (selectedAction) {
      onAction(selectedAction.id)
      setSelectedAction(null)
    }
  }

  const getActionTypeLabel = (type: ActionType) => {
    switch (type) {
      case 'primary':
        return '主要操作'
      case 'secondary':
        return '次要操作'
      case 'reaction':
        return '反应动作'
      default:
        return type
    }
  }

  const getActionTypeDescription = (type: ActionType) => {
    switch (type) {
      case 'primary':
        return '消耗较多体力，效果显著的操作'
      case 'secondary':
        return '消耗较少体力，效果温和的操作'
      case 'reaction':
        return '对对手操作的反应'
      default:
        return ''
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-bold text-purple-800 mb-4">操作面板</h3>

      {/* 操作类型选择 */}
      <div className="mb-4">
        <div className="flex space-x-2 mb-2">
          {(['primary', 'secondary', 'reaction'] as ActionType[]).map(type => (
            <button
              key={type}
              onClick={() => setSelectedActionType(type)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                selectedActionType === type
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {getActionTypeLabel(type)}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-600">{getActionTypeDescription(selectedActionType)}</p>
      </div>

      {/* 可用操作列表 */}
      <div className="mb-4">
        <h4 className="font-semibold text-gray-700 mb-2">可用操作</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {availableActions.length === 0 ? (
            <p className="text-sm text-gray-500">当前没有可用的操作</p>
          ) : (
            availableActions.map(action => (
              <div
                key={action.id}
                className={`p-3 rounded border cursor-pointer transition-colors ${
                  selectedAction?.id === action.id
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => handleActionSelect(action)}
              >
                <div className="flex justify-between items-start mb-1">
                  <h5 className="font-medium text-gray-800">{action.name}</h5>
                  <span className="text-xs text-gray-500">
                    成功率: {Math.round(action.successRate(character, opponent) * 100)}%
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{action.description}</p>
                <div className="text-xs text-gray-500">
                  <span>体力消耗: {action.effects(character, opponent).staminaCost}</span>
                  {action.effects(character, opponent).mentalChange !== 0 && (
                    <span className="ml-2">
                      心神: {action.effects(character, opponent).mentalChange > 0 ? '+' : ''}
                      {action.effects(character, opponent).mentalChange}
                    </span>
                  )}
                  {action.effects(character, opponent).arousalChange !== 0 && (
                    <span className="ml-2">
                      兴奋: {action.effects(character, opponent).arousalChange > 0 ? '+' : ''}
                      {action.effects(character, opponent).arousalChange}
                    </span>
                  )}
                  {action.effects(character, opponent).pleasureChange !== 0 && (
                    <span className="ml-2">
                      快感: {action.effects(character, opponent).pleasureChange > 0 ? '+' : ''}
                      {action.effects(character, opponent).pleasureChange}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 执行按钮 */}
      {selectedAction && (
        <div className="border-t pt-4">
          <div className="mb-3">
            <h5 className="font-semibold text-gray-700 mb-1">选中操作</h5>
            <p className="text-sm text-gray-600">{selectedAction.name}</p>
          </div>
          <button
            onClick={handleExecuteAction}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            执行操作
          </button>
        </div>
      )}

      {/* 当前姿势信息 */}
      {gameState.currentPosition && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
          <h5 className="font-semibold text-yellow-800 mb-1">当前姿势</h5>
          <p className="text-sm text-yellow-700">
            {gameState.currentPosition.name} - {gameState.currentPosition.description}
          </p>
          <p className="text-xs text-yellow-600 mt-1">
            发起者: {gameState.positionInitiator === 'player1' ? '玩家1' : '玩家2'}
          </p>
        </div>
      )}
    </div>
  )
}

export default ActionPanel

