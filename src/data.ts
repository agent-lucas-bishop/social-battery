import type { Activity } from './types'

export const defaultDrains: Activity[] = [
  { id: 'zoom', name: 'Zoom Meeting', amount: -15, emoji: '💻' },
  { id: 'phone', name: 'Phone Call', amount: -10, emoji: '📱' },
  { id: 'smalltalk', name: 'Small Talk', amount: -10, emoji: '💬' },
  { id: 'party', name: 'Party', amount: -40, emoji: '🎉' },
  { id: 'group-dinner', name: 'Group Dinner', amount: -25, emoji: '🍽️' },
  { id: 'networking', name: 'Networking Event', amount: -30, emoji: '🤝' },
  { id: 'presentation', name: 'Presentation', amount: -20, emoji: '📊' },
  { id: 'conflict', name: 'Difficult Conversation', amount: -25, emoji: '😤' },
]

export const defaultRecharges: Activity[] = [
  { id: 'alone-30', name: '30 Min Alone', amount: 20, emoji: '🧘' },
  { id: 'walk', name: 'Walk Outside', amount: 15, emoji: '🚶' },
  { id: 'nap', name: 'Nap', amount: 25, emoji: '😴' },
  { id: 'reading', name: 'Reading', amount: 15, emoji: '📖' },
  { id: 'music', name: 'Music Session', amount: 10, emoji: '🎧' },
  { id: 'cooking', name: 'Cooking', amount: 10, emoji: '🍳' },
  { id: 'bath', name: 'Hot Bath', amount: 20, emoji: '🛁' },
  { id: 'pet', name: 'Pet Time', amount: 15, emoji: '🐱' },
]

export const rechargesSuggestions = [
  'Take a 10-minute walk outside 🌿',
  'Put on your favorite album 🎵',
  'Make yourself a warm drink ☕',
  'Do some gentle stretching 🧘',
  'Look out the window for a bit 🪟',
  'Text a close friend instead of calling 💬',
  'Take a power nap (20 min) 😴',
  'Doodle or journal for 5 minutes ✏️',
  'Pet an animal if one is nearby 🐕',
  'Sit in silence for 5 minutes 🤫',
]
