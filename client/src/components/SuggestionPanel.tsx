import { Task, BehavioralPattern } from '@/lib/aiConfig';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertCircle, Lightbulb, Clock, TrendingUp } from 'lucide-react';
import { getOverdueTasks, getProductivityScore } from '@/lib/patternAnalyzer';
import { generateOptimalSchedule } from '@/lib/scheduleEngine';

interface SuggestionPanelProps {
  tasks: Task[];
  patterns: BehavioralPattern;
  onApplySuggestion?: (action: string) => void;
}

export default function SuggestionPanel({
  tasks,
  patterns,
  onApplySuggestion,
}: SuggestionPanelProps) {
  const overdueTasks = getOverdueTasks(tasks);
  const todaysTasks = tasks.filter(
    t =>
      t.status !== 'done' &&
      new Date(t.deadline).toDateString() === new Date().toDateString()
  );
  const productivityScore = getProductivityScore(tasks);
  const schedule = generateOptimalSchedule(tasks, patterns);

  const suggestions = [];

  // Overdue alert
  if (overdueTasks.length > 0) {
    suggestions.push({
      type: 'alert',
      icon: AlertCircle,
      title: `${overdueTasks.length} Overdue Task${overdueTasks.length > 1 ? 's' : ''}`,
      description: `${overdueTasks[0].title} is overdue. Consider rescheduling or completing it today.`,
      action: 'focus-overdue',
      color: 'text-red-600',
    });
  }

  // Today's focus
  if (todaysTasks.length > 0) {
    const topThree = todaysTasks.slice(0, 3);
    suggestions.push({
      type: 'focus',
      icon: Lightbulb,
      title: "Today's Focus",
      description: `Focus on ${topThree.map(t => t.title).join(', ')}`,
      action: 'view-schedule',
      color: 'text-blue-600',
    });
  }

  // Peak hours recommendation
  if (patterns.peakHours.length > 0) {
    suggestions.push({
      type: 'timing',
      icon: Clock,
      title: 'Peak Productivity Window',
      description: `You're most productive around ${patterns.peakHours[0]}. Schedule important tasks then.`,
      action: 'optimize-schedule',
      color: 'text-green-600',
    });
  }

  // Productivity trend
  if (productivityScore > 0) {
    const trend =
      productivityScore > 70
        ? 'excellent'
        : productivityScore > 50
          ? 'good'
          : 'needs-improvement';
    const message =
      trend === 'excellent'
        ? "You're crushing your goals! Keep it up."
        : trend === 'good'
          ? 'Good progress. Keep pushing forward.'
          : 'Let\'s boost your productivity. Start with your most important task.';

    suggestions.push({
      type: 'trend',
      icon: TrendingUp,
      title: 'Productivity Trend',
      description: message,
      action: 'view-patterns',
      color: trend === 'excellent' ? 'text-green-600' : 'text-yellow-600',
    });
  }

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-foreground text-lg">
        AI Suggestions
      </h3>

      {suggestions.length === 0 ? (
        <Card className="p-6 text-center">
          <Lightbulb className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-muted-foreground text-sm">
            Add some tasks to get personalized suggestions.
          </p>
        </Card>
      ) : (
        suggestions.map((suggestion, idx) => {
          const Icon = suggestion.icon;
          return (
            <Card
              key={idx}
              className="p-4 hover:shadow-md transition-shadow border-l-4 border-l-blue-500"
            >
              <div className="flex items-start gap-3">
                <Icon className={`h-5 w-5 flex-shrink-0 mt-0.5 ${suggestion.color}`} />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-foreground text-sm">
                    {suggestion.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {suggestion.description}
                  </p>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => onApplySuggestion?.(suggestion.action)}
                    className="text-xs mt-2 p-0 h-auto"
                  >
                    Learn more →
                  </Button>
                </div>
              </div>
            </Card>
          );
        })
      )}
    </div>
  );
}
