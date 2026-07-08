import {
  addDays,
  formatDate,
  formatDisplayDate,
  getTodayDate,
  getWeekDates,
  getWeekStart,
  parseDate,
  sortTasksByTime,
  WEEKDAY_LABELS,
} from '../utils/date'
import ScheduleTaskItem from './ScheduleTaskItem'

export default function DailySchedule({
  selectedDate,
  tasks,
  onDateChange,
  onEdit,
  onDelete,
  onToggleComplete,
  busyId,
}) {
  const dayTasks = sortTasksByTime(tasks.filter((task) => task.date === selectedDate))
  const completedCount = dayTasks.filter((task) => task.completed).length
  const weekDates = getWeekDates(getWeekStart(parseDate(selectedDate)))
  const today = getTodayDate()

  return (
    <section className="schedule-panel daily-schedule">
      <div className="schedule-nav schedule-nav-compact">
        <button
          type="button"
          className="btn btn-ghost nav-btn"
          onClick={() => onDateChange(addDays(selectedDate, -1))}
          aria-label="이전 날"
        >
          ‹
        </button>
        <div className="schedule-title">
          <h2>{formatDisplayDate(selectedDate)}</h2>
          <p>
            {completedCount}/{dayTasks.length} 완료
          </p>
        </div>
        <button
          type="button"
          className="btn btn-ghost nav-btn"
          onClick={() => onDateChange(addDays(selectedDate, 1))}
          aria-label="다음 날"
        >
          ›
        </button>
      </div>

      <div className="date-strip" role="group" aria-label="이번 주 날짜">
        {weekDates.map((date, index) => {
          const dateStr = formatDate(date)
          const count = tasks.filter((task) => task.date === dateStr).length

          return (
            <button
              key={dateStr}
              type="button"
              className={`date-strip-btn ${dateStr === selectedDate ? 'selected' : ''} ${dateStr === today ? 'today' : ''}`}
              onClick={() => onDateChange(dateStr)}
            >
              <span className="date-strip-weekday">{WEEKDAY_LABELS[index]}</span>
              <span className="date-strip-day">{date.getDate()}</span>
              {count > 0 && <span className="date-strip-count">{count}</span>}
            </button>
          )
        })}
      </div>

      <input
        className="date-picker"
        type="date"
        value={selectedDate}
        onChange={(event) => onDateChange(event.target.value)}
        aria-label="날짜 선택"
      />

      {dayTasks.length === 0 ? (
        <p className="empty-state">이 날짜에 등록된 할 일이 없습니다.</p>
      ) : (
        <div className="schedule-task-list">
          {dayTasks.map((task) => (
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
    </section>
  )
}
