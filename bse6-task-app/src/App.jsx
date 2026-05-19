import { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'
import { Auth } from './components/Auth'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null)
    })

    return () => {
      authListener?.subscription?.unsubscribe()
    }
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  if (loading) {
    return <div className="app">Loading...</div>
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        {user && (
          <div className="user-info">
            <span>{user.email}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}
      </header>

      <main className="app-main">
        {!user ? (
          <Auth />
        ) : (
          <div className="task-container">
            <TaskForm onTaskAdded={() => {}} />
            <TaskList />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
