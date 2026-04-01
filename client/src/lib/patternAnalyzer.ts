import { Task, BehavioralPattern } from './aiConfig';

export function analyzeBehavioralPatterns(tasks: Task[]): BehavioralPattern {
  const completedTasks = tasks.filter(t => t.status === 'done' && t.completedAt);
  
  // Calculate completion rate
  const completionRate = tasks.length > 0 ? completedTasks.length / tasks.length : 0;

  // Analyze peak hours from completion times
  const hourCounts: { [hour: string]: number } = {};
  const peakHours: string[] = [];
  
  completedTasks.forEach(task => {
    if (task.completedAt) {
      const hour = new Date(task.completedAt).getHours();
      const hourStr = `${hour}:00`;
      hourCounts[hourStr] = (hourCounts[hourStr] || 0) + 1;
    }
  });

  // Get top 3 peak hours
  const sortedHours = Object.entries(hourCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([hour]) => hour);
  
  peakHours.push(...sortedHours);

  // Analyze deferred categories (tasks that are overdue or repeatedly postponed)
  const categoryStats: { [category: string]: { total: number; completed: number } } = {};
  
  tasks.forEach(task => {
    if (!categoryStats[task.category]) {
      categoryStats[task.category] = { total: 0, completed: 0 };
    }
    categoryStats[task.category].total++;
    if (task.status === 'done') {
      categoryStats[task.category].completed++;
    }
  });

  const deferredCategories = Object.entries(categoryStats)
    .filter(([, stats]) => stats.total > 0 && stats.completed / stats.total < 0.5)
    .map(([category]) => category);

  // Calculate average completion time per category
  const avgCompletionTime: { [category: string]: number } = {};
  
  completedTasks.forEach(task => {
    if (task.actualDuration) {
      if (!avgCompletionTime[task.category]) {
        avgCompletionTime[task.category] = 0;
      }
      avgCompletionTime[task.category] += task.actualDuration;
    }
  });

  Object.keys(avgCompletionTime).forEach(category => {
    const categoryTasks = completedTasks.filter(t => t.category === category && t.actualDuration);
    if (categoryTasks.length > 0) {
      avgCompletionTime[category] = avgCompletionTime[category] / categoryTasks.length;
    }
  });

  // Productivity by hour
  const productivityByHour: { [hour: string]: number } = {};
  for (let i = 0; i < 24; i++) {
    const hourStr = `${i}:00`;
    productivityByHour[hourStr] = hourCounts[hourStr] || 0;
  }

  return {
    peakHours,
    completionRate,
    deferredCategories,
    sessionLength: 90, // Default session length
    avgCompletionTime,
    productivityByHour,
  };
}

export function getProductivityScore(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter(t => t.status === 'done').length;
  return Math.round((completed / tasks.length) * 100);
}

export function getOverdueTasks(tasks: Task[]): Task[] {
  const now = new Date();
  return tasks.filter(task => {
    if (task.status === 'done') return false;
    const deadline = new Date(task.deadline);
    return deadline < now;
  });
}

export function getTasksByCategory(tasks: Task[], category: string): Task[] {
  return tasks.filter(t => t.category === category);
}
