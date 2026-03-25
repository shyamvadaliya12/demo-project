export default function HabitCard({ 
  habit, 
  onDelete, 
  onToggleCompletion,
  darkMode 
}) {
  const today = new Date().toDateString()
  const isCompletedToday = habit.completionDates.includes(today)
  const progressPercentage = (habit.completedDays / habit.targetDays) * 100

  const frequencyLabel = habit.frequency === 'daily' ? 'Daily' : 'Weekly'
  const frequencyColor = habit.frequency === 'daily' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'

  return (
    <div className={`${darkMode ? 'dark:bg-slate-800 dark:border-slate-700' : 'bg-white border-slate-100'} card p-6`}>
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className={`${darkMode ? 'dark:text-white' : 'text-slate-900'} text-lg font-semibold`}>
            {habit.name}
          </h3>
          <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${frequencyColor}`}>
            {frequencyLabel}
          </span>
        </div>
        
        <button
          onClick={() => onDelete(habit.id)}
          className="btn-danger"
          title="Delete habit"
        >
          ✕
        </button>
      </div>

      {/* Progress Info */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className={`${darkMode ? 'dark:text-slate-400' : 'text-slate-600'} text-sm font-medium`}>
            Progress
          </span>
          <span className={`${darkMode ? 'dark:text-slate-300' : 'text-slate-700'} text-sm font-semibold`}>
            {habit.completedDays}/{habit.targetDays} days
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className={`${darkMode ? 'dark:bg-slate-700' : 'bg-slate-200'} progress-bar`}>
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Completion Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggleCompletion(habit.id)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
            isCompletedToday
              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
              : darkMode
              ? 'dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span className="text-lg">
            {isCompletedToday ? '✓' : '○'}
          </span>
          <span>
            {isCompletedToday ? 'Done Today' : 'Mark Done'}
          </span>
        </button>
      </div>

      {/* Streak Info */}
      <div className={`${darkMode ? 'dark:text-slate-400' : 'text-slate-500'} text-xs mt-4 pt-4 border-t ${darkMode ? 'dark:border-slate-700' : 'border-slate-200'}`}>
        <p>Added {new Date(habit.createdAt).toLocaleDateString()}</p>
      </div>
    </div>
  )
}
