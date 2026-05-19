import { supabase } from '../lib/supabaseClient'

export function TaskItem({ task, onTaskUpdated, onTaskDeleted }) {
  const toggleComplete = async () => {
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ completed: !task.completed })
        .eq('id', task.id)

      if (error) throw error
      if (onTaskUpdated) onTaskUpdated()
    } catch (error) {
      console.error('Error updating task:', error.message)
    }
  }

  const deleteTask = async () => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', task.id)

      if (error) throw error
      if (onTaskDeleted) onTaskDeleted()
    } catch (error) {
      console.error('Error deleting task:', error.message)
    }
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={toggleComplete}
        />
        <div>
          <h3>{task.title}</h3>
          {task.description && <p>{task.description}</p>}
        </div>
      </div>
      <button onClick={deleteTask} className="delete-btn">
        Delete
      </button>
    </div>
  )
}
