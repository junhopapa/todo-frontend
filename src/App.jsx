import { useCallback, useEffect, useRef, useState } from 'react'
import { createTask, deleteTask, fetchTasks, updateTask } from './api/tasks'
import DailySchedule from './components/DailySchedule'
import MonthlySchedule from './components/MonthlySchedule'
import TodoForm from './components/TodoForm'
import ViewTabs from './components/ViewTabs'
import WeeklySchedule from './components/WeeklySchedule'
import { createEmptyForm, getTodayDate } from './constants'
import useIsMobile from './hooks/useIsMobile'
import './App.css'

function taskToForm(task) {
  return {
    title: task.title,
    category: task.category,
    date: task.date,
    time: task.time,
    repeat: task.repeat,
    note: task.note,
  }
}

function getInitialView() {
  return window.matchMedia('(max-width: 767px)').matches ? 'daily' : 'weekly'
}

function App() {
  const isMobile = useIsMobile()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [busyId, setBusyId] = useState(null)
  const [error, setError] = useState('')
  const [viewMode, setViewMode] = useState(getInitialView)
  const [selectedDate, setSelectedDate] = useState(getTodayDate)
  const [addForm, setAddForm] = useState(createEmptyForm)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [editForm, setEditForm] = useState(createEmptyForm)

  const loadTasks = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await fetchTasks()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const prevIsMobileRef = useRef(null)

  useEffect(() => {
    if (prevIsMobileRef.current === null) {
      prevIsMobileRef.current = isMobile
      if (isMobile) {
        setViewMode('daily')
      }
      return
    }

    if (prevIsMobileRef.current !== isMobile) {
      setViewMode(isMobile ? 'daily' : 'weekly')
      prevIsMobileRef.current = isMobile
    }
  }, [isMobile])

  useEffect(() => {
    setAddForm((prev) => ({ ...prev, date: selectedDate }))
  }, [selectedDate])

  function openAddForm() {
    setAddForm({ ...createEmptyForm(), date: selectedDate })
    setShowAddForm(true)
    setError('')
  }

  async function handleAdd() {
    setSubmitting(true)
    setError('')

    try {
      const created = await createTask(addForm)
      setTasks((prev) => [created, ...prev])
      setAddForm({ ...createEmptyForm(), date: selectedDate })
      setShowAddForm(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  function handleStartEdit(task) {
    setEditingTask(task)
    setEditForm(taskToForm(task))
    setError('')
  }

  function handleCancelEdit() {
    setEditingTask(null)
    setEditForm(createEmptyForm())
  }

  async function handleUpdate() {
    if (!editingTask) return

    setSubmitting(true)
    setError('')

    try {
      const updated = await updateTask(editingTask.id, editForm)
      setTasks((prev) => prev.map((task) => (task.id === updated.id ? updated : task)))
      handleCancelEdit()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`"${task.title}" 할 일을 삭제할까요?`)) return

    setBusyId(task.id)
    setError('')

    try {
      await deleteTask(task.id)
      setTasks((prev) => prev.filter((item) => item.id !== task.id))

      if (editingTask?.id === task.id) {
        handleCancelEdit()
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setBusyId(null)
    }
  }

  async function handleToggleComplete(task) {
    setBusyId(task.id)
    setError('')

    try {
      const updated = await updateTask(task.id, {
        ...taskToForm(task),
        completed: !task.completed,
      })
      setTasks((prev) => prev.map((item) => (item.id === updated.id ? updated : item)))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusyId(null)
    }
  }

  const completedCount = tasks.filter((task) => task.completed).length
  const scheduleProps = {
    selectedDate,
    tasks,
    onDateChange: setSelectedDate,
    onSelectDate: setSelectedDate,
    onEdit: handleStartEdit,
    onDelete: handleDelete,
    onToggleComplete: handleToggleComplete,
    busyId,
  }

  return (
    <div className={`app ${isMobile ? 'mobile' : 'desktop'}`}>
      <header className="app-header">
        <div>
          <h1>일정 관리</h1>
          <p className="subtitle">
            {isMobile ? '일일 일정 중심으로 모바일에 최적화되어 있습니다' : '주간 일정 중심으로 일정을 관리하세요'}
          </p>
        </div>
        <div className="stats">
          <span>전체 {tasks.length}</span>
          <span>완료 {completedCount}</span>
          <span>남음 {tasks.length - completedCount}</span>
        </div>
      </header>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <ViewTabs activeView={viewMode} onChange={setViewMode} isMobile={isMobile} />

      <main className="app-main">
        {loading ? (
          <section className="panel schedule-panel">
            <p className="loading-state">일정을 불러오는 중...</p>
          </section>
        ) : (
          <>
            {viewMode === 'daily' && <DailySchedule {...scheduleProps} />}
            {viewMode === 'weekly' && <WeeklySchedule {...scheduleProps} />}
            {viewMode === 'monthly' && <MonthlySchedule {...scheduleProps} />}
          </>
        )}

        {!isMobile && (
          <aside className="panel add-panel">
            <h2>새 할 일 추가</h2>
            <TodoForm
              form={addForm}
              onChange={setAddForm}
              onSubmit={handleAdd}
              submitLabel="추가"
              loading={submitting}
            />
          </aside>
        )}
      </main>

      <div className="app-toolbar">
        <button type="button" className="btn btn-ghost" onClick={loadTasks} disabled={loading}>
          새로고침
        </button>
        {isMobile && (
          <button type="button" className="btn btn-primary" onClick={openAddForm}>
            + 할 일 추가
          </button>
        )}
      </div>

      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2>새 할 일 추가</h2>
              <button type="button" className="btn btn-ghost" onClick={() => setShowAddForm(false)}>
                닫기
              </button>
            </div>
            <TodoForm
              form={addForm}
              onChange={setAddForm}
              onSubmit={handleAdd}
              onCancel={() => setShowAddForm(false)}
              submitLabel="추가"
              loading={submitting}
            />
          </div>
        </div>
      )}

      {editingTask && (
        <div className="modal-overlay" onClick={handleCancelEdit}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <h2>할 일 수정</h2>
              <button type="button" className="btn btn-ghost" onClick={handleCancelEdit}>
                닫기
              </button>
            </div>
            <TodoForm
              form={editForm}
              onChange={setEditForm}
              onSubmit={handleUpdate}
              onCancel={handleCancelEdit}
              submitLabel="저장"
              loading={submitting}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
