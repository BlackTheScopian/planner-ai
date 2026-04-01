import { Task, BehavioralPattern } from './aiConfig';

export interface ScheduleSlot {
  taskId: string;
  taskTitle: string;
  startTime: string;
  endTime: string;
  priority: string;
  category: string;
}

export function generateOptimalSchedule(
  tasks: Task[],
  patterns: BehavioralPattern,
  targetDate: string = new Date().toISOString().split('T')[0]
): ScheduleSlot[] {
  const schedule: ScheduleSlot[] = [];
  
  // Filter tasks for the target date
  const todaysTasks = tasks.filter(task => {
    if (task.status === 'done') return false;
    const taskDate = task.deadline.split('T')[0];
    return taskDate === targetDate || new Date(task.deadline) >= new Date(targetDate);
  });

  // Sort by priority and deadline
  const sortedTasks = todaysTasks.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
    if (priorityDiff !== 0) return priorityDiff;
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
  });

  // Assign tasks to time slots based on peak hours and preferences
  let currentHour = 9; // Start at 9 AM
  const workEndHour = 18; // End at 6 PM

  sortedTasks.forEach(task => {
    if (currentHour >= workEndHour) {
      currentHour = 9; // Wrap to next day
    }

    // Prefer peak hours for high-priority cognitive tasks
    if (task.priority === 'high' && task.category !== 'admin') {
      const peakHour = patterns.peakHours.length > 0
        ? parseInt(patterns.peakHours[0].split(':')[0])
        : 10;
      if (currentHour < peakHour) {
        currentHour = peakHour;
      }
    }

    const durationHours = Math.ceil(task.estimatedDuration / 60);
    const startTime = `${String(currentHour).padStart(2, '0')}:00`;
    const endHour = Math.min(currentHour + durationHours, workEndHour);
    const endTime = `${String(endHour).padStart(2, '0')}:00`;

    schedule.push({
      taskId: task.id,
      taskTitle: task.title,
      startTime,
      endTime,
      priority: task.priority,
      category: task.category,
    });

    currentHour = endHour;
  });

  return schedule;
}

export function getTimeSlots(date: string): string[] {
  const slots: string[] = [];
  for (let hour = 6; hour < 23; hour++) {
    slots.push(`${String(hour).padStart(2, '0')}:00`);
  }
  return slots;
}

export function isTimeSlotAvailable(
  schedule: ScheduleSlot[],
  startTime: string,
  endTime: string
): boolean {
  return !schedule.some(slot => {
    const slotStart = parseInt(slot.startTime.split(':')[0]);
    const slotEnd = parseInt(slot.endTime.split(':')[0]);
    const newStart = parseInt(startTime.split(':')[0]);
    const newEnd = parseInt(endTime.split(':')[0]);
    
    return (newStart < slotEnd && newEnd > slotStart);
  });
}

export function rescheduleTask(
  schedule: ScheduleSlot[],
  taskId: string,
  newStartTime: string,
  newEndTime: string
): ScheduleSlot[] {
  return schedule.map(slot => {
    if (slot.taskId === taskId) {
      return {
        ...slot,
        startTime: newStartTime,
        endTime: newEndTime,
      };
    }
    return slot;
  });
}
