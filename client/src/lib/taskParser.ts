import { Task } from './aiConfig';
import { nanoid } from 'nanoid';

export function parseTaskFromAIResponse(response: string): Task | null {
  try {
    // Try to extract JSON from response
    const jsonMatch = response.match(/\{[\s\S]*"action"\s*:\s*"create_task"[\s\S]*\}/);
    if (!jsonMatch) return null;

    const parsed = JSON.parse(jsonMatch[0]);
    if (parsed.action === 'create_task' && parsed.task) {
      const task = parsed.task;
      return {
        id: task.id || nanoid(),
        title: task.title || 'Untitled Task',
        estimatedDuration: task.estimatedDuration || 60,
        deadline: task.deadline || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        priority: task.priority || 'medium',
        category: task.category || 'general',
        preferredTime: task.preferredTime,
        recurrence: task.recurrence || 'none',
        status: 'todo',
        createdAt: new Date().toISOString(),
      };
    }
  } catch (e) {
    console.error('Failed to parse task from AI response:', e);
  }
  return null;
}

export function parseScheduleFromAIResponse(response: string): any[] | null {
  try {
    const jsonMatch = response.match(/\{[\s\S]*"action"\s*:\s*"suggest_schedule"[\s\S]*\}/);
    if (!jsonMatch) return null;

    const parsed = JSON.parse(jsonMatch[0]);
    if (parsed.action === 'suggest_schedule' && Array.isArray(parsed.schedule)) {
      return parsed.schedule;
    }
  } catch (e) {
    console.error('Failed to parse schedule from AI response:', e);
  }
  return null;
}

export function extractJsonFromResponse(response: string): any {
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (e) {
    console.error('Failed to extract JSON:', e);
  }
  return null;
}
