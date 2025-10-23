import React from 'react'
import { Character } from '../../game/types'

interface CharacterPanelProps {
  character: Character
  isActive: boolean
  title: string
}

const CharacterPanel: React.FC<CharacterPanelProps> = ({ character, isActive, title }) => {
  const maxStamina = 100 + character.attributes.strength * 5
  const maxMental = 100
  const staminaPercent = (character.stats.stamina / maxStamina) * 100
  const mentalPercent = (character.stats.mental / maxMental) * 100
  const arousalPercent = Math.min(100, (character.stats.arousal / 100) * 100)
  const pleasurePercent = Math.min(100, (character.stats.pleasure / character.climaxThreshold) * 100)

  const getStatusColor = (percent: number) => {
    if (percent >= 80) return 'bg-red-500'
    if (percent >= 60) return 'bg-yellow-500'
    if (percent >= 40) return 'bg-blue-500'
    return 'bg-green-500'
  }

  const getStatusText = () => {
    if (character.status.isMentalBreakdown) return '心神崩溃'
    if (character.status.isDazed) return '失神边缘'
    if (character.status.isConfused) return '意乱情迷'
    if (character.status.isExhausted) return '虚脱'
    return '正常'
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg p-4 border-2 ${isActive ? 'border-purple-500' : 'border-gray-200'}`}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-bold text-purple-800">{title}</h3>
        <span className={`px-2 py-1 rounded text-sm font-medium ${
          isActive ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-600'
        }`}>
          {isActive ? '行动中' : '等待中'}
        </span>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold text-gray-700 mb-2">{character.name}</h4>
        <div className="text-sm text-gray-600">
          <p>状态: <span className="font-medium">{getStatusText()}</span></p>
          {character.specialConstitution && (
            <p>体质: <span className="font-medium text-purple-600">{character.specialConstitution.name}</span></p>
          )}
        </div>
      </div>

      {/* 属性值 */}
      <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
        <div className="flex justify-between">
          <span>臂力:</span>
          <span className="font-medium">{character.attributes.strength}</span>
        </div>
        <div className="flex justify-between">
          <span>灵敏:</span>
          <span className="font-medium">{character.attributes.dexterity}</span>
        </div>
        <div className="flex justify-between">
          <span>定力:</span>
          <span className="font-medium">{character.attributes.willpower}</span>
        </div>
        <div className="flex justify-between">
          <span>体质:</span>
          <span className="font-medium">{character.attributes.constitution}</span>
        </div>
        <div className="flex justify-between">
          <span>根骨:</span>
          <span className="font-medium">{character.attributes.vitality}</span>
        </div>
        <div className="flex justify-between">
          <span>悟性:</span>
          <span className="font-medium">{character.attributes.insight}</span>
        </div>
      </div>

      {/* 状态条 */}
      <div className="space-y-3">
        {/* 体力 */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>体力</span>
            <span>{character.stats.stamina.toFixed(0)}/{maxStamina}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getStatusColor(staminaPercent)}`}
              style={{ width: `${staminaPercent}%` }}
            ></div>
          </div>
        </div>

        {/* 心神 */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>心神</span>
            <span>{character.stats.mental.toFixed(0)}/{maxMental}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getStatusColor(mentalPercent)}`}
              style={{ width: `${mentalPercent}%` }}
            ></div>
          </div>
        </div>

        {/* 兴奋值 */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>兴奋值</span>
            <span>{character.stats.arousal.toFixed(0)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getStatusColor(arousalPercent)}`}
              style={{ width: `${arousalPercent}%` }}
            ></div>
          </div>
        </div>

        {/* 快感值 */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>快感值</span>
            <span>{character.stats.pleasure.toFixed(0)}/{character.climaxThreshold}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getStatusColor(pleasurePercent)}`}
              style={{ width: `${pleasurePercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* G点和性癖 */}
      <div className="mt-4 space-y-2">
        <div>
          <h5 className="text-sm font-semibold text-gray-700 mb-1">G点</h5>
          <div className="text-xs text-gray-600">
            {character.gPoints.map(gp => (
              <div key={gp.id} className="flex justify-between">
                <span>{gp.name}</span>
                <span className={gp.discovered ? 'text-green-600' : 'text-gray-400'}>
                  {gp.discovered ? '已发现' : '未发现'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h5 className="text-sm font-semibold text-gray-700 mb-1">性癖</h5>
          <div className="text-xs text-gray-600">
            {character.sexualPreferences.map(sp => (
              <div key={sp.id} className="flex justify-between">
                <span>{sp.name}</span>
                <span className={sp.discovered ? 'text-green-600' : 'text-gray-400'}>
                  {sp.discovered ? '已发现' : '未发现'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CharacterPanel

