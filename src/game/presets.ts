import { Character, CharacterAttributes, GPoint, SexualPreference, SpecialConstitution } from './types'
import { createCharacter } from './character'

// 预设角色属性
export const characterPresets: Record<string, CharacterAttributes> = {
  // 平衡型
  balanced: {
    strength: 15,
    dexterity: 15,
    willpower: 15,
    constitution: 15,
    vitality: 15,
    insight: 15
  },
  
  // 力量型
  strong: {
    strength: 25,
    dexterity: 10,
    willpower: 12,
    constitution: 18,
    vitality: 20,
    insight: 8
  },
  
  // 技巧型
  agile: {
    strength: 10,
    dexterity: 25,
    willpower: 15,
    constitution: 12,
    vitality: 12,
    insight: 20
  },
  
  // 耐力型
  enduring: {
    strength: 12,
    dexterity: 12,
    willpower: 25,
    constitution: 25,
    vitality: 20,
    insight: 10
  },
  
  // 智慧型
  wise: {
    strength: 8,
    dexterity: 18,
    willpower: 20,
    constitution: 12,
    vitality: 10,
    insight: 25
  },
  
  // 敏感型
  sensitive: {
    strength: 8,
    dexterity: 20,
    willpower: 8,
    constitution: 8,
    vitality: 12,
    insight: 25
  }
}

// 预设G点
export const gPointPresets: GPoint[] = [
  {
    id: 'clitoris',
    name: '阴蒂',
    description: '最敏感的部位，直接刺激带来强烈快感',
    pleasureMultiplier: 2.0,
    discovered: false
  },
  {
    id: 'g_spot',
    name: 'G点',
    description: '阴道内的敏感区域，需要技巧才能找到',
    pleasureMultiplier: 1.8,
    discovered: false
  },
  {
    id: 'cervix',
    name: '子宫口',
    description: '最深处的敏感点，刺激需要小心',
    pleasureMultiplier: 1.5,
    discovered: false
  },
  {
    id: 'breast',
    name: '乳房敏感带',
    description: '胸部周围的敏感区域',
    pleasureMultiplier: 1.2,
    discovered: false
  },
  {
    id: 'anus',
    name: '后庭',
    description: '后门的敏感区域',
    pleasureMultiplier: 1.3,
    discovered: false
  }
]

// 预设性癖
export const sexualPreferencePresets: SexualPreference[] = [
  {
    id: 'dominant',
    name: '支配欲',
    description: '喜欢控制和支配对手',
    arousalMultiplier: 1.3,
    pleasureMultiplier: 1.2,
    discovered: false
  },
  {
    id: 'submissive',
    name: '服从欲',
    description: '喜欢被控制和支配',
    arousalMultiplier: 1.4,
    pleasureMultiplier: 1.3,
    discovered: false
  },
  {
    id: 'verbal_humiliation',
    name: '言语羞辱',
    description: '对羞辱性言语有特殊反应',
    arousalMultiplier: 1.5,
    pleasureMultiplier: 1.1,
    discovered: false
  },
  {
    id: 'gentle_touch',
    name: '温柔对待',
    description: '喜欢被温柔地对待',
    arousalMultiplier: 1.2,
    pleasureMultiplier: 1.4,
    discovered: false
  },
  {
    id: 'foot_fetish',
    name: '恋足',
    description: '对足部有特殊偏好',
    arousalMultiplier: 1.3,
    pleasureMultiplier: 1.1,
    discovered: false
  },
  {
    id: 'toy_play',
    name: '道具迷恋',
    description: '喜欢使用各种道具',
    arousalMultiplier: 1.2,
    pleasureMultiplier: 1.3,
    discovered: false
  }
]

// 预设特殊体质
export const specialConstitutionPresets: SpecialConstitution[] = [
  {
    id: 'high_sensitivity',
    name: '感度奇高',
    description: '对刺激极其敏感，快感获取效率高但容易心神不稳',
    effects: (character) => ({
      pleasure: character.stats.pleasure * 0.1, // 快感获取效率+10%
      mental: character.stats.mental * 0.05 // 心神上升速度+5%
    })
  },
  {
    id: 'burning_blood',
    name: '燃血之躯',
    description: '低体力时兴奋度和快感获取效率激增',
    effects: (character) => {
      const staminaPercent = character.stats.stamina / (100 + character.attributes.strength * 5)
      if (staminaPercent < 0.3) {
        return {
          arousal: character.stats.arousal * 0.2, // 兴奋度+20%
          pleasure: character.stats.pleasure * 0.15 // 快感获取效率+15%
        }
      }
      return {}
    }
  },
  {
    id: 'ice_bone',
    name: '冰肌玉骨',
    description: '对前戏需求低，但达到高兴奋度较难',
    effects: (character) => ({
      arousal: character.stats.arousal * -0.1 // 兴奋度上升速度-10%
    })
  },
  {
    id: 'mental_fortress',
    name: '心神堡垒',
    description: '心神值上升速度显著变慢',
    effects: (character) => ({
      mental: character.stats.mental * -0.3 // 心神上升速度-30%
    })
  },
  {
    id: 'gifted_body',
    name: '天赋异禀',
    description: '拥有非常规敏感点',
    effects: (character) => ({
      arousal: character.stats.arousal * 0.1 // 兴奋度上升速度+10%
    })
  }
]

// 创建预设角色
export function createPresetCharacter(
  name: string,
  presetType: keyof typeof characterPresets,
  gPointIds: string[] = [],
  preferenceIds: string[] = [],
  constitutionId?: string
): Character {
  const attributes = characterPresets[presetType]
  const gPoints = gPointPresets.filter(gp => gPointIds.includes(gp.id))
  const preferences = sexualPreferencePresets.filter(sp => preferenceIds.includes(sp.id))
  const constitution = constitutionId ? specialConstitutionPresets.find(sc => sc.id === constitutionId) : undefined

  return createCharacter(name, name, attributes, gPoints, preferences, constitution)
}

// 创建示例角色
export function createSampleCharacters(): { player1: Character, player2: Character } {
  const player1 = createPresetCharacter(
    '艾莉娅',
    'agile',
    ['clitoris', 'g_spot'],
    ['dominant', 'verbal_humiliation'],
    'burning_blood'
  )

  const player2 = createPresetCharacter(
    '露娜',
    'enduring',
    ['breast', 'cervix'],
    ['submissive', 'gentle_touch'],
    'mental_fortress'
  )

  return { player1, player2 }
}

