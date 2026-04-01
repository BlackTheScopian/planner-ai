import { BehavioralPattern, Task } from '@/lib/aiConfig';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { getProductivityScore, getOverdueTasks } from '@/lib/patternAnalyzer';
import { TrendingUp, AlertCircle, Zap } from 'lucide-react';

interface PatternsDashboardProps {
  tasks: Task[];
  patterns: BehavioralPattern;
}

export default function PatternsDashboard({
  tasks,
  patterns,
}: PatternsDashboardProps) {
  const productivityScore = getProductivityScore(tasks);
  const overdueTasks = getOverdueTasks(tasks);

  // Prepare data for productivity by hour chart
  const hourlyData = Object.entries(patterns.productivityByHour)
    .map(([hour, count]) => ({
      hour: hour.split(':')[0],
      tasks: count,
    }))
    .filter((_, idx) => idx >= 6 && idx < 23); // 6 AM to 10 PM

  // Prepare data for completion rate by category
  const categoryData = Object.entries(patterns.avgCompletionTime).map(
    ([category, avgTime]) => ({
      category,
      avgTime: Math.round(avgTime),
    })
  );

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Productivity Score
              </p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {productivityScore}%
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Overdue Tasks
              </p>
              <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
                {overdueTasks.length}
              </p>
            </div>
            <AlertCircle className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Peak Hours</p>
              <p className="text-lg font-bold text-green-600 dark:text-green-400">
                {patterns.peakHours.length > 0
                  ? patterns.peakHours.join(', ')
                  : 'Learning...'}
              </p>
            </div>
            <Zap className="h-8 w-8 text-green-600 dark:text-green-400" />
          </div>
        </Card>
      </div>

      {/* Productivity by Hour */}
      {hourlyData.length > 0 && (
        <Card className="p-4">
          <h3 className="font-semibold text-foreground mb-4">
            Productivity by Hour
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tasks" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Average Completion Time */}
      {categoryData.length > 0 && (
        <Card className="p-4">
          <h3 className="font-semibold text-foreground mb-4">
            Average Time per Category
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="avgTime" stroke="#8b5cf6" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Deferred Categories */}
      {patterns.deferredCategories.length > 0 && (
        <Card className="p-4 border-l-4 border-l-orange-500">
          <h3 className="font-semibold text-foreground mb-3">
            Categories to Focus On
          </h3>
          <div className="flex flex-wrap gap-2">
            {patterns.deferredCategories.map(category => (
              <Badge
                key={category}
                className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
              >
                {category}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            These categories have lower completion rates. Consider scheduling
            them during your peak hours.
          </p>
        </Card>
      )}

      {/* Insights */}
      {tasks.length > 5 && (
        <Card className="p-4 bg-blue-50 dark:bg-blue-950">
          <h3 className="font-semibold text-foreground mb-2">💡 Insights</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {patterns.peakHours.length > 0 && (
              <li>
                ✓ You're most productive around{' '}
                <span className="font-semibold text-foreground">
                  {patterns.peakHours[0]}
                </span>
                . Schedule important tasks then.
              </li>
            )}
            {patterns.deferredCategories.length > 0 && (
              <li>
                ⚠ You tend to defer{' '}
                <span className="font-semibold text-foreground">
                  {patterns.deferredCategories[0]}
                </span>{' '}
                tasks. Break them into smaller chunks.
              </li>
            )}
            {productivityScore > 70 && (
              <li>
                🎉 You're crushing it! Keep up the momentum and maintain your
                current pace.
              </li>
            )}
          </ul>
        </Card>
      )}
    </div>
  );
}
