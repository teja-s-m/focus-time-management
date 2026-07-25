import type { Goal, Task } from '../types'

export function normalizeGoalTag(value?: string) {
  return value?.trim().toLocaleLowerCase() ?? ''
}

export function getGoalTaskStats(goal: Goal, tasks: Task[]) {
  const taggedTasks = tasks.filter((task) => normalizeGoalTag(task.goalTag) === normalizeGoalTag(goal.hashtag))
  const completed = taggedTasks.filter((task) => task.done).length
  return {
    completed,
    total: taggedTasks.length,
    percent: taggedTasks.length ? Math.round((completed / taggedTasks.length) * 100) : 0,
  }
}
