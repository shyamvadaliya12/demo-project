export default function Header({ darkMode, setDarkMode }) {
  return (
    <header className={`${darkMode ? 'dark:bg-slate-800 dark:border-slate-700' : 'bg-white border-slate-100'} border-b sticky top-0 z-10`}>
      <div className="max-w-5xl mx-auto px-4 py-6 flex justify-between items-center">
        <div>
          <h1 className={`${darkMode ? 'dark:text-white' : 'text-slate-900'} text-3xl font-bold`}>
            Habit Tracker
          </h1>
          <p className={`${darkMode ? 'dark:text-slate-400' : 'text-slate-500'} text-sm mt-1`}>
            Build better habits, one day at a time
          </p>
        </div>
        
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`${
            darkMode 
              ? 'dark:bg-slate-700 dark:text-yellow-400' 
              : 'bg-slate-100 text-slate-700'
          } p-3 rounded-lg font-medium transition-colors duration-200 hover:${darkMode ? 'dark:bg-slate-600' : 'bg-slate-200'}`}
          title={darkMode ? 'Light mode' : 'Dark mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}
