// 角色基础属性
export interface CharacterAttributes {
  /** 臂力 - 影响体力上限和力量操作 */
  strength: number
  /** 灵敏 - 影响操作效果和命中率 */
  dexterity: number
  /** 定力 - 影响心神值上限和抵抗能力 */
  willpower: number
  /** 体质 - 影响高潮阈值和体力恢复 */
  constitution: number
  /** 根骨 - 影响初始体力和体力流失 */
  vitality: number
  /** 悟性 - 影响G点探查和技巧学习 */
  insight: number
}

// 角色状态数值
export interface CharacterStats {
  /** 体力值 (0-100) */
  stamina: number
  /** 心神值 (0-100) */
  mental: number
  /** 兴奋值 (0-∞) */
  arousal: number
  /** 快感值 (0-∞) */
  pleasure: number
}

// 角色状态效果
export interface CharacterStatus {
  /** 是否虚脱 (体力<=0) */
  isExhausted: boolean
  /** 是否意乱情迷 (心神>60) */
  isConfused: boolean
  /** 是否失神边缘 (心神>80) */
  isDazed: boolean
  /** 是否心神崩溃 (心神=100) */
  isMentalBreakdown: boolean
}

// G点信息
export interface GPoint {
  id: string
  name: string
  description: string
  /** 基础快感倍率 */
  pleasureMultiplier: number
  /** 是否已被发现 */
  discovered: boolean
}

// 性癖信息
export interface SexualPreference {
  id: string
  name: string
  description: string
  /** 兴奋值加成倍率 */
  arousalMultiplier: number
  /** 快感值加成倍率 */
  pleasureMultiplier: number
  /** 是否已被发现 */
  discovered: boolean
}

// 特殊体质
export interface SpecialConstitution {
  id: string
  name: string
  description: string
  /** 体质效果函数 */
  effects: (character: Character) => Partial<CharacterStats>
}

// 角色类
export interface Character {
  id: string
  name: string
  attributes: CharacterAttributes
  stats: CharacterStats
  status: CharacterStatus
  gPoints: GPoint[]
  sexualPreferences: SexualPreference[]
  specialConstitution?: SpecialConstitution
  /** 高潮阈值 = 体质 * 15 */
  climaxThreshold: number
}

// 操作类型
export type ActionType = 'primary' | 'secondary' | 'reaction'

// 操作目标
export type ActionTarget = 'opponent' | 'self' | 'environment'

// 操作效果
export interface ActionEffect {
  /** 体力消耗 */
  staminaCost: number
  /** 心神变化 */
  mentalChange: number
  /** 兴奋值变化 */
  arousalChange: number
  /** 快感值变化 */
  pleasureChange: number
  /** 是否针对G点 */
  targetsGPoint?: string
  /** 是否针对性癖 */
  targetsPreference?: string
}

// 操作定义
export interface Action {
  id: string
  name: string
  description: string
  type: ActionType
  target: ActionTarget
  /** 操作条件 */
  conditions: (character: Character, opponent: Character) => boolean
  /** 操作效果 */
  effects: (character: Character, opponent: Character) => ActionEffect
  /** 操作成功率 */
  successRate: (character: Character, opponent: Character) => number
}

// 姿势定义
export interface Position {
  id: string
  name: string
  description: string
  /** 发起条件 */
  conditions: (character: Character, opponent: Character) => boolean
  /** 每回合体力消耗 */
  staminaCostPerTurn: number
  /** 主动方每回合效果 */
  activeEffects: (character: Character, opponent: Character) => ActionEffect
  /** 被动方每回合效果 */
  passiveEffects: (character: Character, opponent: Character) => ActionEffect
}

// 游戏状态
export interface GameState {
  /** 当前回合数 */
  turn: number
  /** 当前行动者 */
  currentActor: 'player1' | 'player2'
  /** 当前阶段 */
  phase: 'action' | 'position' | 'status' | 'update'
  /** 当前姿势 */
  currentPosition?: Position
  /** 姿势发起者 */
  positionInitiator?: 'player1' | 'player2'
  /** 游戏是否结束 */
  isGameOver: boolean
  /** 获胜者 */
  winner?: 'player1' | 'player2'
}

// 战斗日志条目
export interface BattleLogEntry {
  turn: number
  phase: string
  actor: string
  action: string
  target: string
  effects: ActionEffect
  success: boolean
  message: string
}

