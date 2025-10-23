import { Character, GameState, BattleLogEntry, Action, Position } from './types'
import { executeAction } from './actions'
import { maintainPosition, canMaintainPosition, breakPosition, initiatePosition } from './positions'
import { isClimax, updateCharacterStatus } from './character'

// 创建游戏状态
export function createGameState(): GameState {
  return {
    turn: 1,
    currentActor: 'player1',
    phase: 'action',
    isGameOver: false
  }
}

// 判定先手
export function determineFirstPlayer(player1: Character, player2: Character): 'player1' | 'player2' {
  const player1Initiative = player1.attributes.dexterity + player1.attributes.insight
  const player2Initiative = player2.attributes.dexterity + player2.attributes.insight
  
  if (player1Initiative > player2Initiative) {
    return 'player1'
  } else if (player2Initiative > player1Initiative) {
    return 'player2'
  } else {
    return Math.random() < 0.5 ? 'player1' : 'player2'
  }
}

// 执行回合
export function executeTurn(
  gameState: GameState,
  player1: Character,
  player2: Character,
  player1Action?: Action,
  player2Action?: Action
): {
  gameState: GameState,
  player1: Character,
  player2: Character,
  log: BattleLogEntry[]
} {
  const log: BattleLogEntry[] = []
  let newPlayer1 = { ...player1 }
  let newPlayer2 = { ...player2 }
  let newGameState = { ...gameState }

  // 行动阶段
  if (newGameState.phase === 'action') {
    const { player1: p1, player2: p2, log: actionLog } = executeActionPhase(
      newGameState,
      newPlayer1,
      newPlayer2,
      player1Action,
      player2Action
    )
    newPlayer1 = p1
    newPlayer2 = p2
    log.push(...actionLog)
    newGameState.phase = 'position'
  }

  // 姿势结算阶段
  if (newGameState.phase === 'position' && newGameState.currentPosition) {
    const { player1: p1, player2: p2, log: positionLog } = executePositionPhase(
      newGameState,
      newPlayer1,
      newPlayer2
    )
    newPlayer1 = p1
    newPlayer2 = p2
    log.push(...positionLog)
    newGameState.phase = 'status'
  }

  // 状态结算阶段
  if (newGameState.phase === 'status') {
    const { player1: p1, player2: p2, log: statusLog } = executeStatusPhase(
      newGameState,
      newPlayer1,
      newPlayer2
    )
    newPlayer1 = p1
    newPlayer2 = p2
    log.push(...statusLog)
    newGameState.phase = 'update'
  }

  // 数值更新阶段
  if (newGameState.phase === 'update') {
    const { player1: p1, player2: p2, log: updateLog, gameState: gs } = executeUpdatePhase(
      newGameState,
      newPlayer1,
      newPlayer2
    )
    newPlayer1 = p1
    newPlayer2 = p2
    log.push(...updateLog)
    newGameState = gs
  }

  return {
    gameState: newGameState,
    player1: newPlayer1,
    player2: newPlayer2,
    log
  }
}

// 执行行动阶段
function executeActionPhase(
  gameState: GameState,
  player1: Character,
  player2: Character,
  player1Action?: Action,
  player2Action?: Action
): {
  player1: Character,
  player2: Character,
  log: BattleLogEntry[]
} {
  const log: BattleLogEntry[] = []
  let newPlayer1 = { ...player1 }
  let newPlayer2 = { ...player2 }

  // 先手方行动
  if (gameState.currentActor === 'player1' && player1Action) {
    const result = executeAction(player1Action, newPlayer1, newPlayer2)
    newPlayer1 = result.character
    newPlayer2 = result.opponent
    
    log.push({
      turn: gameState.turn,
      phase: 'action',
      actor: 'player1',
      action: player1Action.name,
      target: 'player2',
      effects: result.effects,
      success: result.success,
      message: result.success 
        ? `${newPlayer1.name}对${newPlayer2.name}使用了${player1Action.name}`
        : `${newPlayer1.name}的${player1Action.name}失败了`
    })
  }

  // 后手方行动
  if (player2Action) {
    const result = executeAction(player2Action, newPlayer2, newPlayer1)
    newPlayer2 = result.character
    newPlayer1 = result.opponent
    
    log.push({
      turn: gameState.turn,
      phase: 'action',
      actor: 'player2',
      action: player2Action.name,
      target: 'player1',
      effects: result.effects,
      success: result.success,
      message: result.success 
        ? `${newPlayer2.name}对${newPlayer1.name}使用了${player2Action.name}`
        : `${newPlayer2.name}的${player2Action.name}失败了`
    })
  }

  return { player1: newPlayer1, player2: newPlayer2, log }
}

// 执行姿势结算阶段
function executePositionPhase(
  gameState: GameState,
  player1: Character,
  player2: Character
): {
  player1: Character,
  player2: Character,
  log: BattleLogEntry[]
} {
  const log: BattleLogEntry[] = []
  let newPlayer1 = { ...player1 }
  let newPlayer2 = { ...player2 }

  if (!gameState.currentPosition) {
    return { player1: newPlayer1, player2: newPlayer2, log }
  }

  const position = gameState.currentPosition
  const initiator = gameState.positionInitiator

  if (initiator === 'player1') {
    if (canMaintainPosition(newPlayer1, position)) {
      const result = maintainPosition(position, newPlayer1, newPlayer2)
      newPlayer1 = result.character
      newPlayer2 = result.opponent
      
      log.push({
        turn: gameState.turn,
        phase: 'position',
        actor: 'player1',
        action: `维持${position.name}`,
        target: 'both',
        effects: result.effects.active,
        success: true,
        message: `${newPlayer1.name}维持了${position.name}`
      })
    } else {
      log.push({
        turn: gameState.turn,
        phase: 'position',
        actor: 'player1',
        action: `维持${position.name}`,
        target: 'both',
        effects: { staminaCost: 0, mentalChange: 0, arousalChange: 0, pleasureChange: 0 },
        success: false,
        message: `${newPlayer1.name}无法维持${position.name}`
      })
    }
  } else if (initiator === 'player2') {
    if (canMaintainPosition(newPlayer2, position)) {
      const result = maintainPosition(position, newPlayer2, newPlayer1)
      newPlayer2 = result.character
      newPlayer1 = result.opponent
      
      log.push({
        turn: gameState.turn,
        phase: 'position',
        actor: 'player2',
        action: `维持${position.name}`,
        target: 'both',
        effects: result.effects.active,
        success: true,
        message: `${newPlayer2.name}维持了${position.name}`
      })
    } else {
      log.push({
        turn: gameState.turn,
        phase: 'position',
        actor: 'player2',
        action: `维持${position.name}`,
        target: 'both',
        effects: { staminaCost: 0, mentalChange: 0, arousalChange: 0, pleasureChange: 0 },
        success: false,
        message: `${newPlayer2.name}无法维持${position.name}`
      })
    }
  }

  return { player1: newPlayer1, player2: newPlayer2, log }
}

// 执行状态结算阶段
function executeStatusPhase(
  _gameState: GameState,
  player1: Character,
  player2: Character
): {
  player1: Character,
  player2: Character,
  log: BattleLogEntry[]
} {
  const log: BattleLogEntry[] = []
  let newPlayer1 = updateCharacterStatus(player1)
  let newPlayer2 = updateCharacterStatus(player2)

  // 检查特殊体质效果
  if (newPlayer1.specialConstitution) {
    newPlayer1 = applySpecialConstitution(newPlayer1)
  }
  if (newPlayer2.specialConstitution) {
    newPlayer2 = applySpecialConstitution(newPlayer2)
  }

  return { player1: newPlayer1, player2: newPlayer2, log }
}

// 执行数值更新阶段
function executeUpdatePhase(
  gameState: GameState,
  player1: Character,
  player2: Character
): {
  player1: Character,
  player2: Character,
  log: BattleLogEntry[],
  gameState: GameState
} {
  const log: BattleLogEntry[] = []
  let newPlayer1 = { ...player1 }
  let newPlayer2 = { ...player2 }
  let newGameState = { ...gameState }

  // 检查高潮条件
  const player1Climax = isClimax(newPlayer1)
  const player2Climax = isClimax(newPlayer2)

  if (player1Climax && player2Climax) {
    // 平局，随机决定
    newGameState.isGameOver = true
    newGameState.winner = Math.random() < 0.5 ? 'player1' : 'player2'
    log.push({
      turn: gameState.turn,
      phase: 'update',
      actor: 'both',
      action: '高潮',
      target: 'both',
      effects: { staminaCost: 0, mentalChange: 0, arousalChange: 0, pleasureChange: 0 },
      success: true,
      message: '双方同时达到高潮！'
    })
  } else if (player1Climax) {
    newGameState.isGameOver = true
    newGameState.winner = 'player2'
    log.push({
      turn: gameState.turn,
      phase: 'update',
      actor: 'player1',
      action: '高潮',
      target: 'self',
      effects: { staminaCost: 0, mentalChange: 0, arousalChange: 0, pleasureChange: 0 },
      success: true,
      message: `${newPlayer1.name}达到高潮，${newPlayer2.name}获胜！`
    })
  } else if (player2Climax) {
    newGameState.isGameOver = true
    newGameState.winner = 'player1'
    log.push({
      turn: gameState.turn,
      phase: 'update',
      actor: 'player2',
      action: '高潮',
      target: 'self',
      effects: { staminaCost: 0, mentalChange: 0, arousalChange: 0, pleasureChange: 0 },
      success: true,
      message: `${newPlayer2.name}达到高潮，${newPlayer1.name}获胜！`
    })
  } else {
    // 继续游戏，切换到下一回合
    newGameState.turn += 1
    newGameState.currentActor = newGameState.currentActor === 'player1' ? 'player2' : 'player1'
    newGameState.phase = 'action'
  }

  return { player1: newPlayer1, player2: newPlayer2, log, gameState: newGameState }
}

// 应用特殊体质效果
function applySpecialConstitution(character: Character): Character {
  if (!character.specialConstitution) return character

  const effects = character.specialConstitution.effects(character)
  const newStats = { ...character.stats, ...effects }

  return {
    ...character,
    stats: newStats
  }
}

// 发起姿势
export function initiatePositionAction(
  position: Position,
  gameState: GameState,
  player1: Character,
  player2: Character
): {
  gameState: GameState,
  player1: Character,
  player2: Character,
  success: boolean,
  log: BattleLogEntry
} {
  const initiator = gameState.currentActor
  const character = initiator === 'player1' ? player1 : player2
  const opponent = initiator === 'player1' ? player2 : player1

  const { success, character: newCharacter, opponent: newOpponent } = initiatePosition(
    position,
    character,
    opponent
  )

  const newGameState = {
    ...gameState,
    currentPosition: success ? position : undefined,
    positionInitiator: success ? initiator : undefined
  }

  const log: BattleLogEntry = {
    turn: gameState.turn,
    phase: 'action',
    actor: initiator,
    action: `发起${position.name}`,
    target: 'opponent',
    effects: { staminaCost: position.staminaCostPerTurn * 2, mentalChange: 0, arousalChange: 0, pleasureChange: 0 },
    success,
    message: success 
      ? `${character.name}发起了${position.name}`
      : `${character.name}无法发起${position.name}`
  }

  return {
    gameState: newGameState,
    player1: initiator === 'player1' ? newCharacter : newOpponent,
    player2: initiator === 'player1' ? newOpponent : newCharacter,
    success,
    log
  }
}

// 打断姿势
export function breakPositionAction(
  gameState: GameState,
  player1: Character,
  player2: Character
): {
  gameState: GameState,
  player1: Character,
  player2: Character,
  success: boolean,
  log: BattleLogEntry
} {
  if (!gameState.currentPosition) {
    return {
      gameState,
      player1,
      player2,
      success: false,
      log: {
        turn: gameState.turn,
        phase: 'action',
        actor: 'none',
        action: '打断姿势',
        target: 'none',
        effects: { staminaCost: 0, mentalChange: 0, arousalChange: 0, pleasureChange: 0 },
        success: false,
        message: '没有正在进行的姿势'
      }
    }
  }

  const breaker = gameState.currentActor
  const character = breaker === 'player1' ? player1 : player2
  const opponent = breaker === 'player1' ? player2 : player1

  const { character: newCharacter, opponent: newOpponent, success } = breakPosition(
    character,
    opponent,
    gameState.currentPosition
  )

  const newGameState = {
    ...gameState,
    currentPosition: success ? undefined : gameState.currentPosition,
    positionInitiator: success ? undefined : gameState.positionInitiator
  }

  const log: BattleLogEntry = {
    turn: gameState.turn,
    phase: 'action',
    actor: breaker,
    action: `打断${gameState.currentPosition.name}`,
    target: 'opponent',
    effects: { staminaCost: gameState.currentPosition.staminaCostPerTurn * 3, mentalChange: 0, arousalChange: 0, pleasureChange: 0 },
    success,
    message: success 
      ? `${character.name}成功打断了${gameState.currentPosition.name}`
      : `${character.name}无法打断${gameState.currentPosition.name}`
  }

  return {
    gameState: newGameState,
    player1: breaker === 'player1' ? newCharacter : newOpponent,
    player2: breaker === 'player1' ? newOpponent : newCharacter,
    success,
    log
  }
}

