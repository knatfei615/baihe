import { Character, CharacterAttributes, CharacterStats, CharacterStatus, GPoint, SexualPreference, SpecialConstitution } from './types'

// 创建角色
export function createCharacter(
  id: string,
  name: string,
  attributes: CharacterAttributes,
  gPoints: GPoint[] = [],
  sexualPreferences: SexualPreference[] = [],
  specialConstitution?: SpecialConstitution
): Character {
  const stats: CharacterStats = {
    stamina: attributes.vitality * 12 + 50, // 初始体力 = 根骨 * 12 + 50
    mental: 0,
    arousal: 0,
    pleasure: 0
  }

  const status: CharacterStatus = {
    isExhausted: false,
    isConfused: false,
    isDazed: false,
    isMentalBreakdown: false
  }

  const climaxThreshold = attributes.constitution * 15 // 高潮阈值 = 体质 * 15

  return {
    id,
    name,
    attributes,
    stats,
    status,
    gPoints,
    sexualPreferences,
    specialConstitution,
    climaxThreshold
  }
}

// 更新角色状态
export function updateCharacterStatus(character: Character): Character {
  const { stats } = character
  const newStatus: CharacterStatus = {
    isExhausted: stats.stamina <= 0,
    isConfused: stats.mental > 60,
    isDazed: stats.mental > 80,
    isMentalBreakdown: stats.mental >= 100
  }

  return {
    ...character,
    status: newStatus
  }
}

// 应用特殊体质效果
export function applySpecialConstitution(character: Character): Character {
  if (!character.specialConstitution) return character

  const effects = character.specialConstitution.effects(character)
  const newStats = { ...character.stats, ...effects }

  return {
    ...character,
    stats: newStats
  }
}

// 计算体力上限
export function getMaxStamina(character: Character): number {
  return 100 + character.attributes.strength * 5
}

// 计算心神上限
export function getMaxMental(_character: Character): number {
  return 100
}

// 检查是否达到高潮
export function isClimax(character: Character): boolean {
  return character.stats.pleasure >= character.climaxThreshold || character.status.isMentalBreakdown
}

// 计算快感获取效率（考虑兴奋值）
export function getPleasureEfficiency(character: Character): number {
  return 1 + character.stats.arousal / 100
}

// 计算体力影响下的快感获取效率
export function getStaminaPleasureEfficiency(character: Character): number {
  const staminaPercent = character.stats.stamina / getMaxStamina(character)
  return 1 + (1 - staminaPercent) / 2
}

// 计算定力抵抗效果
export function getWillpowerResistance(character: Character): number {
  return character.attributes.willpower / 200
}

// 计算G点探查成功率
export function getGPointDiscoveryChance(character: Character): number {
  return character.attributes.insight * 0.02 // 悟性 * 2%
}

// 计算性癖发现成功率
export function getPreferenceDiscoveryChance(character: Character): number {
  return character.attributes.insight * 0.015 // 悟性 * 1.5%
}

// 计算操作命中率
export function getActionHitRate(character: Character, baseRate: number = 0.8): number {
  return Math.min(0.95, baseRate + character.attributes.dexterity * 0.005)
}

// 计算G点命中率
export function getGPointHitRate(character: Character, baseRate: number = 0.3): number {
  return Math.min(0.8, baseRate + character.attributes.dexterity * 0.005)
}

// 恢复体力
export function restoreStamina(character: Character, amount: number): Character {
  const maxStamina = getMaxStamina(character)
  const newStamina = Math.min(maxStamina, character.stats.stamina + amount)
  
  return {
    ...character,
    stats: {
      ...character.stats,
      stamina: newStamina
    }
  }
}

// 恢复心神
export function restoreMental(character: Character, amount: number): Character {
  const newMental = Math.max(0, character.stats.mental - amount)
  
  return {
    ...character,
    stats: {
      ...character.stats,
      mental: newMental
    }
  }
}

