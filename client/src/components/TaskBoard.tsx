import { Task } from '@/lib/aiConfig';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import TaskCard from './TaskCard';

interface TaskBoardProps {
  tasks: Task[];
  onTaskStatusChange?: (taskId: string, status: Task['status']) => void;
  onTaskDelete?: (taskId: string) => void;
}

export default function TaskBoard({
  tasks,
  onTaskStatusChange,
  onTaskDelete,
}: TaskBoardProps) {
  const columns = [
    { id: 'todo', label: 'To Do', color: 'bg-blue-50 dark:bg-blue-950' },
    {
      id: 'in-progress',
      label: 'In Progress',
      color: 'bg-yellow-50 dark:bg-yellow-950',
    },
    { id: 'done', label: 'Done', color: 'bg-green-50 dark:bg-green-950' },
  ] as const;

  const getTasksByStatus = (status: Task['status']) => {
    return tasks.filter(t => t.status === status);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
      {columns.map(column => (
        <div key={column.id} className={`rounded-lg p-4 ${column.color}`}>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-foreground">{column.label}</h3>
            <Badge variant="secondary">
              {getTasksByStatus(column.id as Task['status']).length}
            </Badge>
          </div>

          <div className="space-y-3 min-h-[200px]">
            {getTasksByStatus(column.id as Task['status']).length === 0 ? (
              <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
                No tasks
              </div>
            ) : (
              getTasksByStatus(column.id as Task['status']).map(task => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={e => {
                    e.dataTransfer?.setData('taskId', task.id);
                    e.dataTransfer!.effectAllowed = 'move';
                  }}
                  onDragOver={e => {
                    e.preventDefault();
                    e.dataTransfer!.dropEffect = 'move';
                  }}
                  onDrop={e => {
                    e.preventDefault();
                    const taskId = e.dataTransfer?.getData('taskId');
                    if (taskId) {
                      onTaskStatusChange?.(taskId, column.id as Task['status']);
                    }
                  }}
                  className="cursor-move"
                >
                  <TaskCard
                    task={task}
                    onComplete={() =>
                      onTaskStatusChange?.(task.id, 'done')
                    }
                    onDelete={() => onTaskDelete?.(task.id)}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
