import { useSyncExternalStore } from 'react'

// ───────────────────────────────────────────────────────────────────────────
// 학습 진도 저장소 — 완료한 단원(lesson) ID를 localStorage에 보관한다.
// 여러 컴포넌트가 동시에 구독하도록 useSyncExternalStore 기반의 경량 스토어로 구현.
// ───────────────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'dentedu:progress:v1'

let completed: Set<string> = load()
const listeners = new Set<() => void>()

function load(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const arr = JSON.parse(raw) as unknown
    return Array.isArray(arr) ? new Set(arr.filter((x): x is string => typeof x === 'string')) : new Set()
  } catch {
    return new Set()
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]))
  } catch {
    /* 저장 실패는 무시(프라이빗 모드 등) */
  }
}

function emit() {
  // 스냅샷 불변성을 위해 새 Set 참조로 교체
  completed = new Set(completed)
  persist()
  listeners.forEach((l) => l())
}

export function isLessonDone(id: string): boolean {
  return completed.has(id)
}

export function setLessonDone(id: string, done: boolean) {
  if (done) {
    if (completed.has(id)) return
    completed.add(id)
  } else {
    if (!completed.has(id)) return
    completed.delete(id)
  }
  emit()
}

export function toggleLesson(id: string) {
  setLessonDone(id, !completed.has(id))
}

export function resetProgress() {
  if (completed.size === 0) return
  completed.clear()
  emit()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return completed
}

const EMPTY: Set<string> = new Set()
function getServerSnapshot() {
  return EMPTY
}

/** 완료된 단원 ID Set을 반환하는 훅(반응형). */
export function useCompletedSet(): Set<string> {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/** 주어진 단원 ID 목록 중 완료한 개수를 반환하는 훅. */
export function useCompletedCount(ids: string[]): number {
  const set = useCompletedSet()
  let n = 0
  for (const id of ids) if (set.has(id)) n++
  return n
}
