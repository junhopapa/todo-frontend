import { CATEGORY_MAP, REPEAT_MAP } from '../constants'

export default function TodoItem({ task, onEdit, onDelete, onToggleComplete, busy }) {
  return (
    <article className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <div className="todo-item-main">
        <label className="todo-check">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task)}
            disabled={busy}
          />
          <span className="checkmark" />
        </label>

        <div className="todo-content">
          <div className="todo-header">
            <h3>{task.title}</h3>
            <span className={`badge badge-${task.category}`}>{CATEGORY_MAP[task.category]}</span>
          </div>

          <div className="todo-meta">
            <span>{task.date}</span>
            {task.time && <span>{task.time}</span>}
            {task.repeat !== 'none' && <span>반복: {REPEAT_MAP[task.repeat]}</span>}
          </div>

          {task.note && <p className="todo-note">{task.note}</p>}
        </div>
      </div>

      <div className="todo-actions">
        <button type="button" className="btn btn-ghost" onClick={() => onEdit(task)} disabled={busy}>
          수정
        </button>
        <button type="button" className="btn btn-danger" onClick={() => onDelete(task)} disabled={busy}>
          삭제
        </button>
      </div>
    </article>
  )
}
