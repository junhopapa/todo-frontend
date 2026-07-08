import { CATEGORIES, REPEATS } from '../constants'

export default function TodoForm({ form, onChange, onSubmit, onCancel, submitLabel, loading }) {
  function handleChange(event) {
    const { name, value } = event.target
    onChange({ ...form, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="title">제목</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="할 일을 입력하세요"
          required
        />
      </div>

      <div className="form-grid">
        <div className="form-row">
          <label htmlFor="category">분류</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="date">날짜</label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label htmlFor="time">시간</label>
          <input
            id="time"
            name="time"
            type="time"
            value={form.time}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label htmlFor="repeat">반복</label>
          <select id="repeat" name="repeat" value={form.repeat} onChange={handleChange}>
            {REPEATS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="note">메모</label>
        <textarea
          id="note"
          name="note"
          value={form.note}
          onChange={handleChange}
          placeholder="메모를 입력하세요 (선택)"
          rows={3}
        />
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
            취소
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? '저장 중...' : submitLabel}
        </button>
      </div>
    </form>
  )
}
