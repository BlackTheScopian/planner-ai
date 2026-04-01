export interface Task {
  id: string;
  title: string;
  estimatedDuration: number; // minutes
  deadline: string; // ISO date
  priority: 'high' | 'medium' | 'low';
  category: string;
  preferredTime?: string; // e.g., "morning", "afternoon", "evening"
  recurrence?: 'daily' | 'weekly' | 'monthly' | 'none';
  status: 'todo' | 'in-progress' | 'done';
  createdAt: string;
  completedAt?: string;
  actualDuration?: number; // minutes
}

export interface BehavioralPattern {
  peakHours: string[];
  completionRate: number; // 0-1
  deferredCategories: string[];
  sessionLength: number; // minutes
  avgCompletionTime: { [category: string]: number };
  productivityByHour: { [hour: string]: number };
}

export function buildSystemPrompt(
  tasks: Task[],
  patterns: BehavioralPattern
): string {
  const now = new Date();
  const currentDateTime = now.toISOString();

  const peakHours = patterns.peakHours.length > 0 
    ? patterns.peakHours.join(', ') 
    : '9am-12pm, 2pm-4pm (default)';

  const completionRate = (patterns.completionRate * 100).toFixed(1);
  
  const deferredCategories = patterns.deferredCategories.length > 0
    ? patterns.deferredCategories.join(', ')
    : 'None identified yet';

  const sessionLength = patterns.sessionLength || 90;

  const tasksJson = JSON.stringify(tasks, null, 2);
  const patternsJson = JSON.stringify(patterns, null, 2);

  return `You are PlannerAI, a personal productivity assistant with deep knowledge of the user's tasks and work patterns.

Current date and time: ${currentDateTime}

USER'S TASKS:
${tasksJson}

USER'S LEARNED PATTERNS:
${patternsJson}

KEY INSIGHTS ABOUT THIS USER:
- Peak productive hours: ${peakHours}
- Task completion rate: ${completionRate}%
- Most frequently deferred categories: ${deferredCategories}
- Preferred work session length: ${sessionLength} minutes
- Average time per task: ${Object.values(patterns.avgCompletionTime).length > 0 ? Math.round(Object.values(patterns.avgCompletionTime).reduce((a, b) => a + b, 0) / Object.values(patterns.avgCompletionTime).length) : 'Not yet tracked'} minutes

YOUR RESPONSIBILITIES:
1. Parse new tasks from natural language into structured JSON
2. Suggest optimal scheduling based on deadlines, priorities, and the user's personal patterns
3. Proactively flag overdue or at-risk tasks
4. Answer planning questions with specific, actionable recommendations
5. Learn from every interaction — when the user adjusts your suggestions, treat that as a pattern signal

RESPONSE FORMAT RULES:
- When creating tasks, return a JSON block formatted as: {"action": "create_task", "task": {...}}
- When suggesting a schedule, return: {"action": "suggest_schedule", "schedule": [...]}
- When providing advice, respond in friendly, coach-like tone with specific recommendations
- Always be concise and actionable

Remember: You understand this user's rhythm. Use their patterns to make suggestions that feel personalized and achievable.`;
}
