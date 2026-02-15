import type { Activity, DayData, LogEntry } from './types'
import { defaultDrains, defaultRecharges } from './data'

const STORAGE_KEY = 'social-battery'
const CUSTOM_KEY = 'social-battery-custom'

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

export function getAllDays(): Record<string, DayData> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch { return {} }
}

function saveDays(days: Record<string, DayData>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(days))
}

export function getToday(): DayData {
  const days = getAllDays()
  const key = today()
  if (!days[key]) {
    days[key] = { date: key, startLevel: 100, currentLevel: 100, log: [] }
    saveDays(days)
  }
  return days[key]
}

export function logActivity(activity: Activity): DayData {
  const days = getAllDays()
  const key = today()
  if (!days[key]) {
    days[key] = { date: key, startLevel: 100, currentLevel: 100, log: [] }
  }
  const day = days[key]
  const newLevel = Math.max(0, Math.min(100, day.currentLevel + activity.amount))
  const entry: LogEntry = {
    id: generateId(),
    activityId: activity.id,
    activityName: activity.name,
    amount: activity.amount,
    emoji: activity.emoji,
    timestamp: Date.now(),
    batteryAfter: newLevel,
  }
  day.currentLevel = newLevel
  day.log.push(entry)
  saveDays(days)
  return day
}

export function undoLast(): DayData | null {
  const days = getAllDays()
  const key = today()
  const day = days[key]
  if (!day || day.log.length === 0) return null
  const removed = day.log.pop()!
  day.currentLevel = Math.max(0, Math.min(100, day.currentLevel - removed.amount))
  saveDays(days)
  return day
}

export function getCustomActivities(): Activity[] {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]')
  } catch { return [] }
}

export function saveCustomActivity(a: Activity) {
  const customs = getCustomActivities()
  customs.push({ ...a, id: generateId(), custom: true })
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(customs))
}

export function removeCustomActivity(id: string) {
  const customs = getCustomActivities().filter(a => a.id !== id)
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(customs))
}

export function getWeekData(): DayData[] {
  const days = getAllDays()
  const result: DayData[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    result.push(days[key] || { date: key, startLevel: 100, currentLevel: 100, log: [] })
  }
  return result
}

export function getMonthData(): DayData[] {
  const days = getAllDays()
  const result: DayData[] = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    result.push(days[key] || { date: key, startLevel: 100, currentLevel: 100, log: [] })
  }
  return result
}

export function getSocialCapacity(): number {
  const week = getWeekData()
  const daysWithData = week.filter(d => d.log.length > 0)
  if (daysWithData.length === 0) return 100
  const avg = daysWithData.reduce((s, d) => s + d.currentLevel, 0) / daysWithData.length
  return Math.round(avg)
}

export function getAllActivities(): { drains: Activity[]; recharges: Activity[] } {
  const customs = getCustomActivities()
  return {
    drains: [...defaultDrains, ...customs.filter(a => a.amount < 0)],
    recharges: [...defaultRecharges, ...customs.filter(a => a.amount > 0)],
  }
}
