import { Position, Character, ActionEffect } from './types'

// 姿势定义
export const positions: Position[] = [
  {
    id: 'cowgirl',
    name: '骑乘位',
    description: '主动方骑在被动方身上，掌握主动权',
  conditions: (character, _opponent) => 
    !character.status.isExhausted && 
    character.stats.arousal >= 40 &&
    character.attributes.strength >= 15,
  staminaCostPerTurn: 8,
  activeEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 5,
    arousalChange: 15,
    pleasureChange: 20
  }),
  passiveEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 10,
    arousalChange: 20,
    pleasureChange: 25
  })
  },
  {
    id: 'doggy_style',
    name: '后背位',
    description: '从后方进入，深度刺激',
  conditions: (character, _opponent) => 
    !character.status.isExhausted && 
    character.stats.arousal >= 50 &&
    character.attributes.strength >= 20,
  staminaCostPerTurn: 10,
  activeEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 8,
    arousalChange: 18,
    pleasureChange: 22
  }),
  passiveEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 12,
    arousalChange: 22,
    pleasureChange: 28
  })
  },
  {
    id: 'sixty_nine',
    name: '六九式',
    description: '双方互相口部服务，同时获得快感',
  conditions: (character, opponent) => 
    !character.status.isExhausted && 
    character.stats.arousal >= 35 &&
    opponent.stats.arousal >= 35,
  staminaCostPerTurn: 6,
  activeEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 6,
    arousalChange: 12,
    pleasureChange: 18
  }),
  passiveEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 6,
    arousalChange: 12,
    pleasureChange: 18
  })
  },
  {
    id: 'missionary',
    name: '传教士位',
    description: '传统的面对面姿势，温柔而深入',
  conditions: (character, _opponent) => 
    !character.status.isExhausted && 
    character.stats.arousal >= 30,
  staminaCostPerTurn: 5,
  activeEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 3,
    arousalChange: 10,
    pleasureChange: 15
  }),
  passiveEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 8,
    arousalChange: 15,
    pleasureChange: 20
  })
  },
  {
    id: 'restraint',
    name: '束缚调教位',
    description: '束缚对手进行调教，需要强大的力量',
  conditions: (character, _opponent) => 
    !character.status.isExhausted && 
    character.attributes.strength >= 25 &&
    character.stats.arousal >= 60,
  staminaCostPerTurn: 12,
  activeEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 15,
    arousalChange: 25,
    pleasureChange: 30
  }),
  passiveEffects: (_character, _opponent) => ({
    staminaCost: 0,
    mentalChange: 20,
    arousalChange: 30,
    pleasureChange: 35
  })
  }
]

// 发起姿势
export function initiatePosition(
  position: Position,
  character: Character,
  opponent: Character
): { success: boolean, character: Character, opponent: Character } {
  if (!position.conditions(character, opponent)) {
    return { success: false, character, opponent }
  }
  
  // 发起姿势消耗额外体力
  const initiationCost = position.staminaCostPerTurn * 2
  const newCharacter = {
    ...character,
    stats: {
      ...character.stats,
      stamina: Math.max(0, character.stats.stamina - initiationCost)
    }
  }
  
  return { success: true, character: newCharacter, opponent }
}

// 维持姿势
export function maintainPosition(
  position: Position,
  character: Character,
  opponent: Character
): { character: Character, opponent: Character, effects: { active: ActionEffect, passive: ActionEffect } } {
  // 主动方消耗体力
  const newCharacter = {
    ...character,
    stats: {
      ...character.stats,
      stamina: Math.max(0, character.stats.stamina - position.staminaCostPerTurn)
    }
  }
  
  // 计算效果
  const activeEffects = position.activeEffects(newCharacter, opponent)
  const passiveEffects = position.passiveEffects(newCharacter, opponent)
  
  // 应用效果
  const finalCharacter = applyPositionEffects(newCharacter, activeEffects, true)
  const finalOpponent = applyPositionEffects(opponent, passiveEffects, false)
  
  return {
    character: finalCharacter,
    opponent: finalOpponent,
    effects: { active: activeEffects, passive: passiveEffects }
  }
}

// 应用姿势效果
function applyPositionEffects(
  character: Character,
  effects: ActionEffect,
  isActive: boolean
): Character {
  const newStats = { ...character.stats }
  
  if (isActive) {
    // 主动方效果
    newStats.mental = Math.max(0, Math.min(100, newStats.mental + effects.mentalChange))
    newStats.arousal = Math.max(0, newStats.arousal + effects.arousalChange)
    newStats.pleasure = Math.max(0, newStats.pleasure + effects.pleasureChange)
  } else {
    // 被动方效果
    newStats.mental = Math.max(0, Math.min(100, newStats.mental + effects.mentalChange))
    newStats.arousal = Math.max(0, newStats.arousal + effects.arousalChange)
    newStats.pleasure = Math.max(0, newStats.pleasure + effects.pleasureChange)
  }
  
  const updatedCharacter = { ...character, stats: newStats }
  return updateCharacterStatus(updatedCharacter)
}

// 打断姿势
export function breakPosition(
  character: Character,
  opponent: Character,
  position: Position
): { character: Character, opponent: Character, success: boolean } {
  // 打断需要消耗大量体力
  const breakCost = position.staminaCostPerTurn * 3
  const newCharacter = {
    ...character,
    stats: {
      ...character.stats,
      stamina: Math.max(0, character.stats.stamina - breakCost)
    }
  }
  
  // 打断成功率基于力量对比
  const successRate = character.attributes.strength / (character.attributes.strength + opponent.attributes.strength)
  const success = Math.random() < successRate
  
  return {
    character: newCharacter,
    opponent,
    success
  }
}

// 检查姿势是否可以维持
export function canMaintainPosition(
  character: Character,
  position: Position
): boolean {
  return character.stats.stamina >= position.staminaCostPerTurn && 
         !character.status.isExhausted &&
         !character.status.isConfused
}

// 从character.ts导入updateCharacterStatus
import { updateCharacterStatus } from './character'
