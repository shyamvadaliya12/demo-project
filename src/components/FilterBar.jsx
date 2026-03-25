export default function FilterBar({ 
  filter, 
  setFilter, 
  searchTerm, 
  setSearchTerm,
  darkMode 
}) {
  const filters = [
    { value: 'all', label: 'All' },
    { value: 'completed', label: 'Completed Today' },
    { value: 'incomplete', label: 'Not Completed' }
  ]

  return (
    <div className={`${darkMode ? 'dark:bg-slate-800 dark:border-slate-700' : 'bg-white border-slate-100'} card p-6 mb-6`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search Input */}
        <div>
          <label className={`${darkMode ? 'dark:text-slate-300' : 'text-slate-600'} text-sm font-medium block mb-2`}>
            Search Habits
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by habit name..."
            className={`${darkMode ? 'dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400' : 'bg-slate-50 border-slate-200 text-slate-900'} input-field`}
          />
        </div>

        {/* Filter Buttons */}
        <div>
          <label className={`${darkMode ? 'dark:text-slate-300' : 'text-slate-600'} text-sm font-medium block mb-2`}>
            Filter
          </label>
          <div className="flex gap-2 flex-wrap">
            {filters.map(f => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`${
                  filter === f.value
                    ? 'bg-indigo-600 text-white'
                    : darkMode
                    ? 'dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                } px-4 py-2 rounded-lg font-medium transition-colors duration-200`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
