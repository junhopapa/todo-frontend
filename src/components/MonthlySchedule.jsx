import {
  addMonths,
  formatDate,
  formatMonthLabel,
  getMonthMatrix,
  getTodayDate,
  parseDate,
  sortTasksByTime,
  WEEKDAY_LABELS,
} from '../utils/date'
import ScheduleTaskItem from './ScheduleTaskItem'

export default function MonthlySchedule({
  selectedDate,
  tasks,
  onDateChange,
  onSelectDate,
  onEdit,
  onDelete,
  onToggleComplete,
  busyId,
}) {
  const current = parseDate(selectedDate)
  const year = current.getFullYear()
  const month = current.getMonth()
  const monthCells = getMonthMatrix(year, month)
  const selectedTasks = sortTasksByTime(tasks.filter((task) => task.date === selectedDate))

  return (
    <section className="schedule-panel monthly-schedule">
      <div className="schedule-nav">
        <button type="button" className="btn btn-ghost" onClick={() => onDateChange(addMonths(selectedDate, -1))}>
          이전 달
        </button>
        <div className="schedule-title">
          <h2>{formatMonthLabel(year, month)}</h2>
          <p>날짜를 선택하면 하단에 일정이 표시됩니다</p>
        </div>
        <button type="button" className="btn btn-ghost" onClick={() => onDateChange(addMonths(selectedDate, 1))}>
          다음 달
        </button>
      </div>

      <div className="month-weekdays">
        {WEEKDAY_LABELS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>

      <div className="month-grid">
        {monthCells.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="month-cell empty" />
          }

          const dateStr = formatDate(date)
          const dayTasks = tasks.filter((task) => task.date === dateStr)
          const completedCount = dayTasks.filter((task) => task.completed).length
          const isToday = dateStr === getTodayDate()
          const isSelected = dateStr === selectedDate

          return (
            <button
              key={dateStr}
              type="button"
              className={`month-cell ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectDate(dateStr)}
            >
              <span className="month-day">{date.getDate()}</span>
              {dayTasks.length > 0 && (
                <span className="month-badge">
                  {completedCount}/{dayTasks.length}
                </span>
              )}
              <span className="month-dots">
                {dayTasks.slice(0, 3).map((task) => (
                  <span
                    key={task.id}
                    className={`month-dot ${task.completed ? 'done' : ''} cat-${task.category}`}
                  />
                ))}
              </span>
            </button>
          )
        })}
      </div>

      <div className="month-detail">
        <h3>{selectedDate} 일정</h3>
        {selectedTasks.length === 0 ? (
          <p className="empty-state">선택한 날짜에 일정이 없습니다.</p>
        ) : (
          <div className="schedule-task-list">
            {selectedTasks.map((task) => (
              <ScheduleTaskItem
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggleComplete={onToggleComplete}
                busy={busyId === task.id}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
