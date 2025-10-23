import { Action, ActionEffect, Character, ActionType } from './types'

// 基础操作效果计算
function calculateBaseEffects(
  character: Character,
  opponent: Character,
  baseStaminaCost: number = 0,
  baseMentalChange: number = 0,
  baseArousalChange: number = 0,
  basePleasureChange: number = 0
): ActionEffect {
  // 计算兴奋值对快感的影响
  const arousalMultiplier = 1 + character.stats.arousal / 100
  
  // 计算体力对快感获取效率的影响
  const staminaEfficiency = getStaminaPleasureEfficiency(character)
  
  // 计算定力抵抗
  const willpowerResistance = getWillpowerResistance(opponent)
  
  // 计算灵敏对操作效果的影响
  const dexterityMultiplier = 1 + character.attributes.dexterity / 100
  
  const finalPleasureChange = basePleasureChange * arousalMultiplier * staminaEfficiency * dexterityMultiplier * (1 - willpowerResistance)
  
  return {
    staminaCost: baseStaminaCost,
    mentalChange: baseMentalChange,
    arousalChange: baseArousalChange,
    pleasureChange: Math.max(0, finalPleasureChange)
  }
}

// 从character.ts导入辅助函数
function getStaminaPleasureEfficiency(character: Character): number {
  const maxStamina = 100 + character.attributes.strength * 5
  const staminaPercent = character.stats.stamina / maxStamina
  return 1 + (1 - staminaPercent) / 2
}

function getWillpowerResistance(character: Character): number {
  return character.attributes.willpower / 200
}

// 主要操作
export const primaryActions: Action[] = [
  {
    id: 'kiss',
    name: '亲吻',
    description: '轻柔地亲吻对手的唇部，增加双方的兴奋值',
    type: 'primary',
    target: 'opponent',
    conditions: (character, _opponent) => !character.status.isExhausted,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      5, // 体力消耗
      0, // 心神变化
      10, // 兴奋值增加
      5   // 快感值增加
    ),
    successRate: (_character, _opponent) => 0.9
  },
  {
    id: 'caress_breast',
    name: '抚摸胸部',
    description: '温柔地抚摸对手的胸部，带来强烈的快感',
    type: 'primary',
    target: 'opponent',
    conditions: (character, _opponent) => !character.status.isExhausted && character.stats.arousal >= 30,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      8,
      5,
      15,
      12
    ),
    successRate: (_character, _opponent) => 0.85
  },
  {
    id: 'caress_vagina',
    name: '抚摸阴部',
    description: '直接刺激对手的阴部，带来强烈的快感',
    type: 'primary',
    target: 'opponent',
    conditions: (character, _opponent) => !character.status.isExhausted && character.stats.arousal >= 50,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      12,
      10,
      20,
      25
    ),
    successRate: (_character, _opponent) => 0.8
  },
  {
    id: 'oral_service',
    name: '口部服务',
    description: '用口部为对手服务，带来极致的快感',
    type: 'primary',
    target: 'opponent',
    conditions: (character, _opponent) => !character.status.isExhausted && character.stats.arousal >= 40,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      15,
      15,
      25,
      30
    ),
    successRate: (_character, _opponent) => 0.75
  },
  {
    id: 'strong_press',
    name: '强力压制',
    description: '用力量压制对手，消耗大量体力但效果显著',
    type: 'primary',
    target: 'opponent',
    conditions: (character, opponent) => 
      !character.status.isExhausted && 
      character.attributes.strength > opponent.attributes.strength,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      20,
      20,
      30,
      35
    ),
    successRate: (_character, _opponent) => 0.7
  }
]

// 次要操作
export const secondaryActions: Action[] = [
  {
    id: 'verbal_tease',
    name: '言语挑逗',
    description: '用言语挑逗对手，增加兴奋值',
    type: 'secondary',
    target: 'opponent',
    conditions: (character, _opponent) => !character.status.isExhausted,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      2,
      5,
      8,
      3
    ),
    successRate: (_character, _opponent) => 0.95
  },
  {
    id: 'adjust_position',
    name: '调整位置',
    description: '调整自己的位置，为后续操作做准备',
    type: 'secondary',
    target: 'self',
    conditions: (character, _opponent) => !character.status.isExhausted,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      3,
      0,
      0,
      0
    ),
    successRate: (_character, _opponent) => 1.0
  },
  {
    id: 'observe_opponent',
    name: '观察对手',
    description: '仔细观察对手的反应，可能发现其弱点',
    type: 'secondary',
    target: 'opponent',
    conditions: (character, _opponent) => !character.status.isExhausted,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      1,
      0,
      0,
      0
    ),
    successRate: (_character, _opponent) => 1.0
  },
  {
    id: 'gentle_touch',
    name: '轻柔抚摸',
    description: '轻柔地抚摸对手，增加兴奋值',
    type: 'secondary',
    target: 'opponent',
    conditions: (character, _opponent) => !character.status.isExhausted,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      4,
      2,
      6,
      4
    ),
    successRate: (_character, _opponent) => 0.9
  }
]

// 反应动作
export const reactionActions: Action[] = [
  {
    id: 'resist',
    name: '轻微抵抗',
    description: '轻微抵抗对手的操作，减少效果',
    type: 'reaction',
    target: 'self',
    conditions: (character, _opponent) => !character.status.isExhausted,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      5,
      -5,
      -3,
      -2
    ),
    successRate: (_character, _opponent) => 0.8
  },
  {
    id: 'comply',
    name: '迎合',
    description: '迎合对手的操作，增加效果',
    type: 'reaction',
    target: 'self',
    conditions: (character, _opponent) => !character.status.isExhausted,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      2,
      5,
      8,
      6
    ),
    successRate: (_character, _opponent) => 1.0
  },
  {
    id: 'defend',
    name: '专注防御',
    description: '专注于防御，减少受到的伤害',
    type: 'reaction',
    target: 'self',
    conditions: (character, _opponent) => !character.status.isExhausted,
    effects: (character, opponent) => calculateBaseEffects(
      character, opponent,
      3,
      -3,
      -2,
      -1
    ),
    successRate: (_character, _opponent) => 0.9
  }
]

// 所有操作
export const allActions = [...primaryActions, ...secondaryActions, ...reactionActions]

// 根据类型获取操作
export function getActionsByType(type: ActionType): Action[] {
  switch (type) {
    case 'primary':
      return primaryActions
    case 'secondary':
      return secondaryActions
    case 'reaction':
      return reactionActions
    default:
      return []
  }
}

// 获取可用操作
export function getAvailableActions(
  character: Character, 
  opponent: Character, 
  actionType: ActionType
): Action[] {
  const actions = getActionsByType(actionType)
  return actions.filter(action => action.conditions(character, opponent))
}

// 执行操作
export function executeAction(
  action: Action,
  character: Character,
  opponent: Character
): { character: Character, opponent: Character, success: boolean, effects: ActionEffect } {
  const success = Math.random() < action.successRate(character, opponent)
  const effects = action.effects(character, opponent)
  
  if (!success) {
    return { character, opponent, success: false, effects }
  }
  
  // 应用效果到角色
  const newCharacter = applyEffects(character, effects, true)
  const newOpponent = applyEffects(opponent, effects, false)
  
  return { 
    character: newCharacter, 
    opponent: newOpponent, 
    success: true, 
    effects 
  }
}

// 应用效果到角色
function applyEffects(
  character: Character, 
  effects: ActionEffect, 
  isSelf: boolean
): Character {
  const newStats = { ...character.stats }
  
  if (isSelf) {
    // 对自己应用效果
    newStats.stamina = Math.max(0, newStats.stamina - effects.staminaCost)
    newStats.mental = Math.max(0, Math.min(100, newStats.mental + effects.mentalChange))
    newStats.arousal = Math.max(0, newStats.arousal + effects.arousalChange)
    newStats.pleasure = Math.max(0, newStats.pleasure + effects.pleasureChange)
  } else {
    // 对对手应用效果
    newStats.mental = Math.max(0, Math.min(100, newStats.mental + effects.mentalChange))
    newStats.arousal = Math.max(0, newStats.arousal + effects.arousalChange)
    newStats.pleasure = Math.max(0, newStats.pleasure + effects.pleasureChange)
  }
  
  const updatedCharacter = { ...character, stats: newStats }
  return updateCharacterStatus(updatedCharacter)
}

// 从character.ts导入updateCharacterStatus
import { updateCharacterStatus } from './character'

