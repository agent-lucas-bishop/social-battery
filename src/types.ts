export interface Activity {
  id: string
  name: string
  amount: number // negative = drain, positive = recharge
  emoji: string
  custom?: boolean
}

export interface LogEntry {
  id: string
  activityId: string
  activityName: string
  amount: number
  emoji: string
  timestamp: number
  batteryAfter: number
}

export interface DayData {
  date: string // YYYY-MM-DD
  startLevel: number
  currentLevel: number
  log: LogEntry[]
}

export type Tab = 'battery' | 'log' | 'stats'
