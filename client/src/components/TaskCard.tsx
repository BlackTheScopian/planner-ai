import { Task } from '@/lib/aiConfig';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Trash2, CheckCircle2, Circle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onComplete?: (taskId: string) => void;
  onDelete?: (taskId: string) => void;
}

export default function TaskCard({ task, onComplete, onDelete }: TaskCardProps) {
  const isOverdue =
    task.status !== 'done' && new Date(task.deadline) < new Date();

  const priorityColors = {
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  };

  const categoryColors = {
    work: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    personal: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    health: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
    admin: 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200',
    general: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
  };

  return (
    <Card className={`p-4 ${task.status === 'done' ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {task.status === 'done' ? (
              <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            )}
            <h3
              className={`font-semibold text-sm ${
                task.status === 'done' ? 'line-through text-muted-foreground' : ''
              }`}
            >
              {task.title}
            </h3>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            <Badge className={priorityColors[task.priority]}>
              {task.priority}
            </Badge>
            <Badge className={categoryColors[task.category as keyof typeof categoryColors] || categoryColors.general}>
              {task.category}
            </Badge>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{task.estimatedDuration}m</span>
            </div>
            <div>
              {new Date(task.deadline).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </div>
            {isOverdue && (
              <span className="text-red-600 font-semibold">Overdue</span>
            )}
          </div>
        </div>

        <div className="flex gap-1 flex-shrink-0">
          {task.status !== 'done' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => onComplete?.(task.id)}
              className="h-8 w-8 p-0"
              title="Mark complete"
            >
              <CheckCircle2 className="h-4 w-4" />
            </Button>
          )}
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDelete?.(task.id)}
            className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
            title="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
