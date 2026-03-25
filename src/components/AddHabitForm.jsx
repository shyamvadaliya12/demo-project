import { useState } from 'react'

export default function AddHabitForm({ onAddHabit, darkMode }) {
  const [habitName, setHabitName] = useState('')
  const [frequency, setFrequency] = useState('daily')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!habitName.trim()) {
      setError('Habit name cannot be empty')
      return
    }
    
    if (habitName.trim().length < 2) {
      setError('Habit name must be at least 2 characters')
      return
    }

    onAddHabit(habitName.trim(), frequency)
    setHabitName('')
    setFrequency('daily')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className={`${darkMode ? 'dark:bg-slate-800 dark:border-slate-700' : 'bg-white border-slate-100'} card p-6 mb-8`}>
      <h2 className={`${darkMode ? 'dark:text-white' : 'text-slate-900'} text-xl font-semibold mb-4`}>
        Add New Habit
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <input
          type="text"
          value={habitName}
          onChange={(e) => {
            setHabitName(e.target.value)
            setError('')
          }}
          placeholder="Enter habit name (e.g., Exercise, Read, Meditate)"
          className={`${darkMode ? 'dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400' : 'bg-white border-slate-200 text-slate-900'} input-field`}
        />
        
        <select
          value={frequency}
          onChange={(e) => setFrequency(e.target.value)}
          className={`${darkMode ? 'dark:bg-slate-700 dark:border-slate-600 dark:text-white' : 'bg-white border-slate-200 text-slate-900'} input-field`}
        >
          <option value="daily">Daily (7 days)</option>
          <option value="weekly">Weekly (4 days)</option>
        </select>
        
        <button
          type="submit"
          className="btn-primary whitespace-nowrap"
        >
          + Add Habit
        </button>
      </div>
      
      {error && (
        <p className="text-red-600 text-sm font-medium">
          {error}
        </p>
      )}
    </form>
  )
}
