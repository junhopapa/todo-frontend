const VIEWS = [
  { id: 'daily', label: '일일 일정', mobileLabel: '일일' },
  { id: 'weekly', label: '주간 일정', mobileLabel: '주간' },
  { id: 'monthly', label: '월별 일정', mobileLabel: '월별' },
]

export default function ViewTabs({ activeView, onChange, isMobile }) {
  return (
    <div className={`view-tabs ${isMobile ? 'view-tabs-mobile' : ''}`} role="tablist" aria-label="일정 보기">
      {VIEWS.map(({ id, label, mobileLabel }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={activeView === id}
          className={`view-tab ${activeView === id ? 'active' : ''} ${id === 'daily' && isMobile ? 'daily-primary' : ''}`}
          onClick={() => onChange(id)}
        >
          {isMobile ? mobileLabel : label}
        </button>
      ))}
    </div>
  )
}
