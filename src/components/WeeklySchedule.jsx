import {
  addWeeks,
  formatDate,
  getTodayDate,
  getWeekDates,
  getWeekStart,
  parseDate,
  sortTasksByTime,
  WEEKDAY_LABELS,
} from '../utils/date'
import ScheduleTaskItem from './ScheduleTaskItem'

export default function WeeklySchedule({
  selectedDate,
  tasks,
  onDateChange,
  onSelectDate,
  onEdit,
  onDelete,
  onToggleComplete,
  busyId,
}) {
  const weekStart = getWeekStart(parseDate(selectedDate))
  const weekDates = getWeekDates(weekStart)
  const weekLabel = `${weekDates[0].getMonth() + 1}/${weekDates[0].getDate()} - ${weekDates[6].getMonth() + 1}/${weekDates[6].getDate()}`

  return (
    <section className="schedule-panel weekly-schedule">
      <div className="schedule-nav">
        <button type="button" className="btn btn-ghost" onClick={() => onDateChange(addWeeks(selectedDate, -1))}>
          이전 주
        </button>
        <div className="schedule-title">
          <h2>주간 일정</h2>
          <p>{weekLabel}</p>
        </div>
        <button type="button" className="btn btn-ghost" onClick={() => onDateChange(addWeeks(selectedDate, 1))}>
          다음 주
        </button>
      </div>

      <div className="week-grid">
        {weekDates.map((date, index) => {
          const dateStr = formatDate(date)
          const dayTasks = sortTasksByTime(tasks.filter((task) => task.date === dateStr))
          const completedCount = dayTasks.filter((task) => task.completed).length
          const isToday = dateStr === getTodayDate()
          const isSelected = dateStr === selectedDate

          return (
            <div
              key={dateStr}
              className={`week-column ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
            >
              <button type="button" className="week-column-header" onClick={() => onSelectDate(dateStr)}>
                <span className="weekday">{WEEKDAY_LABELS[index]}</span>
                <span className="day-number">{date.getDate()}</span>
                <span className="week-count">
                  {completedCount}/{dayTasks.length}
                </span>
              </button>

              <div className="week-column-body">
                {dayTasks.length === 0 ? (
                  <p className="week-empty">일정 없음</p>
                ) : (
                  dayTasks.map((task) => (
                    <ScheduleTaskItem
                      key={task.id}
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onToggleComplete={onToggleComplete}
                      busy={busyId === task.id}
                      compact
                    />
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
