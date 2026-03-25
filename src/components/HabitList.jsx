import HabitCard from './HabitCard'

export default function HabitList({ 
  habits, 
  onDeleteHabit, 
  onToggleCompletion,
  darkMode 
}) {
  if (habits.length === 0) {
    return (
      <div className={`${darkMode ? 'dark:bg-slate-800 dark:border-slate-700' : 'bg-white border-slate-100'} card p-12 text-center`}>
        <p className={`${darkMode ? 'dark:text-slate-400' : 'text-slate-500'} text-lg`}>
          No habits found matching your filters.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {habits.map(habit => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onDelete={onDeleteHabit}
          onToggleCompletion={onToggleCompletion}
          darkMode={darkMode}
        />
      ))}
    </div>
  )
}
