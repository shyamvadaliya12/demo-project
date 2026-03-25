export default function EmptyState({ darkMode }) {
  return (
    <div className={`${darkMode ? 'dark:bg-slate-800 dark:border-slate-700' : 'bg-white border-slate-100'} card p-16 text-center`}>
      <div className="text-5xl mb-4">📝</div>
      <h3 className={`${darkMode ? 'dark:text-white' : 'text-slate-900'} text-2xl font-semibold mb-2`}>
        No Habits Yet
      </h3>
      <p className={`${darkMode ? 'dark:text-slate-400' : 'text-slate-500'} mb-6`}>
        Start building better habits by creating your first one above.
      </p>
      <ul className={`${darkMode ? 'dark:text-slate-400' : 'text-slate-600'} text-sm text-left inline-block`}>
        <li className="mb-2">💪 Track your daily progress</li>
        <li className="mb-2">📊 Watch your streaks grow</li>
        <li>🎯 Build lasting habits</li>
      </ul>
    </div>
  )
}
