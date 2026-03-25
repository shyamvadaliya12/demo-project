import { useState, useEffect } from 'react'
import Header from './components/Header'
import AddHabitForm from './components/AddHabitForm'
import HabitList from './components/HabitList'
import FilterBar from './components/FilterBar'
import EmptyState from './components/EmptyState'

export default function App() {
  const [habits, setHabits] = useState([])
  const [filter, setFilter] = useState('all') // all, completed, incomplete
  const [searchTerm, setSearchTerm] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  // Load habits from localStorage on mount
  useEffect(() => {
    const savedHabits = localStorage.getItem('habits')
    if (savedHabits) {
      try {
        setHabits(JSON.parse(savedHabits))
      } catch (e) {
        console.error('Failed to load habits:', e)
      }
    }

    // Check for saved dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode')
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode))
    }
  }, [])

  // Save habits to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  const addHabit = (habitName, frequency) => {
    const newHabit = {
      id: Date.now(),
      name: habitName,
      frequency,
      completedDays: 0,
      targetDays: frequency === 'daily' ? 7 : 4,
      createdAt: new Date().toISOString(),
      completionDates: []
    }
    setHabits([...habits, newHabit])
  }

  const deleteHabit = (id) => {
    setHabits(habits.filter(habit => habit.id !== id))
  }

  const toggleCompletion = (id) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const today = new Date().toDateString()
        const isCompletedToday = habit.completionDates.includes(today)
        
        return {
          ...habit,
          completionDates: isCompletedToday
            ? habit.completionDates.filter(date => date !== today)
            : [...habit.completionDates, today],
          completedDays: isCompletedToday
            ? habit.completedDays - 1
            : habit.completedDays + 1
        }
      }
      return habit
    }))
  }

  const getFilteredHabits = () => {
    let filtered = habits.filter(habit => {
      const matchesSearch = habit.name.toLowerCase().includes(searchTerm.toLowerCase())
      
      if (filter === 'completed') {
        const today = new Date().toDateString()
        return matchesSearch && habit.completionDates.includes(today)
      }
      
      if (filter === 'incomplete') {
        const today = new Date().toDateString()
        return matchesSearch && !habit.completionDates.includes(today)
      }
      
      return matchesSearch
    })
    return filtered
  }

  const filteredHabits = getFilteredHabits()

  return (
    <div className={darkMode ? 'dark bg-slate-900 min-h-screen' : 'bg-slate-50 min-h-screen'}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main className="max-w-5xl mx-auto px-4 py-8">
        <AddHabitForm onAddHabit={addHabit} darkMode={darkMode} />
        
        {habits.length > 0 ? (
          <>
            <FilterBar 
              filter={filter} 
              setFilter={setFilter}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              darkMode={darkMode}
            />
            <HabitList 
              habits={filteredHabits}
              onDeleteHabit={deleteHabit}
              onToggleCompletion={toggleCompletion}
              darkMode={darkMode}
            />
          </>
        ) : (
          <EmptyState darkMode={darkMode} />
        )}
      </main>
    </div>
  )
}
