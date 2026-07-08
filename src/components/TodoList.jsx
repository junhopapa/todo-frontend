import TodoItem from './TodoItem'

export default function TodoList({ tasks, onEdit, onDelete, onToggleComplete, busyId }) {
  if (tasks.length === 0) {
    return <p className="empty-state">등록된 할 일이 없습니다. 새 할 일을 추가해 보세요.</p>
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <TodoItem
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
            busy={busyId === task.id}
          />
        </li>
      ))}
    </ul>
  )
}
