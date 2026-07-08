import { API_BASE_URL } from '../config/api'

const API_BASE = API_BASE_URL.replace(/\/$/, '')

async function request(url, options = {}) {
  const response = await fetch(url, {
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (response.status === 304) {
    return []
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(data?.message || '요청에 실패했습니다.')
  }

  return data
}

export function fetchTasks() {
  return request(API_BASE)
}

export function createTask(task) {
  return request(API_BASE, {
    method: 'POST',
    body: JSON.stringify(task),
  })
}

export function updateTask(id, task) {
  return request(`${API_BASE}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(task),
  })
}

export function deleteTask(id) {
  return request(`${API_BASE}/${id}`, {
    method: 'DELETE',
  })
}
