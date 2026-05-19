import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'
import { TaskItem } from './TaskItem'

export function TaskList() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchTasks()

    // Subscribe to real-time updates
    const subscription = supabase
      .from('tasks')
      .on('*', () => {
        fetchTasks()
      })
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('You must be logged in')

      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setTasks(data || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading tasks...</div>

  return (
    <div className="task-list">
      {error && <p className="error">{error}</p>}
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Create your first one!</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onTaskUpdated={fetchTasks}
            onTaskDeleted={fetchTasks}
          />
        ))
      )}
    </div>
  )
}
