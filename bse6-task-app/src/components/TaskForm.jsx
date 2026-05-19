import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('You must be logged in to add tasks')

      const { error } = await supabase
        .from('tasks')
        .insert([
          {
            title,
            description,
            user_id: user.id,
            completed: false,
          },
        ])

      if (error) throw error

      setTitle('')
      setDescription('')
      if (onTaskAdded) onTaskAdded()
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Task description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Task'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}
