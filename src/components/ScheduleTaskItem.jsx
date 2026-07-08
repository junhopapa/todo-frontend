import { CATEGORY_MAP } from '../constants'

export default function ScheduleTaskItem({
  task,
  onEdit,
  onDelete,
  onToggleComplete,
  busy,
  compact = false,
}) {
  return (
    <article className={`schedule-task ${task.completed ? 'completed' : ''} ${compact ? 'compact' : ''}`}>
      <label className="todo-check" title="완료 여부">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task)}
          disabled={busy}
        />
        <span className="checkmark" />
      </label>

      <div className="schedule-task-body">
        <div className="schedule-task-top">
          <strong>{task.title}</strong>
          <span className={`badge badge-${task.category}`}>{CATEGORY_MAP[task.category]}</span>
        </div>
        {!compact && task.note && <p className="schedule-task-note">{task.note}</p>}
        <div className="schedule-task-meta">
          {task.time && <span>{task.time}</span>}
          {task.completed && <span className="done-label">완료</span>}
        </div>
      </div>

      <div className="schedule-task-actions">
        <button type="button" className="btn-icon" onClick={() => onEdit(task)} disabled={busy} aria-label="수정">
          ✎
        </button>
        <button type="button" className="btn-icon danger" onClick={() => onDelete(task)} disabled={busy} aria-label="삭제">
          ✕
        </button>
      </div>
    </article>
  )
}
