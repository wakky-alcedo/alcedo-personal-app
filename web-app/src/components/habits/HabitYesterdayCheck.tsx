import React from 'react'
import type { Habit } from '../../api.ts'
import { previousDay } from '../../timeUtils.ts'

type Props = {
  habits: Habit[]
  doneMap: Record<string, Set<string>>
  /** Effective today (YYYY-MM-DD, 6am boundary). */
  today: string
  disabled: boolean
  onCheckIn: (habit: Habit, doneDate: string) => void
}

/** Late check-in for habits left unchecked yesterday. Renders nothing when none are missing. */
export default function HabitYesterdayCheck({ habits, doneMap, today, disabled, onCheckIn }: Props) {
  const yesterday = previousDay(today)
  const missed = habits.filter(habit => !doneMap[habit.id]?.has(yesterday))
  if (missed.length === 0) return null

  return (
    <div className="habit-yesterday">
      <span className="habit-yesterday-label">昨日（{Number(yesterday.slice(5, 7))}/{Number(yesterday.slice(8, 10))}）の分</span>
      {missed.map(habit => (
        <button
          key={habit.id}
          type="button"
          className="habit-yesterday-btn"
          onClick={() => onCheckIn(habit, yesterday)}
          disabled={disabled}
          aria-label={`昨日の分を記録: ${habit.name}`}
        >
          {habit.name}
        </button>
      ))}
    </div>
  )
}
