import { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import Header from '@/components/Header';
import ChatInterface from '@/components/ChatInterface';
import TaskBoard from '@/components/TaskBoard';
import ScheduleView from '@/components/ScheduleView';
import PatternsDashboard from '@/components/PatternsDashboard';
import SuggestionPanel from '@/components/SuggestionPanel';
import { useTaskStore } from '@/hooks/useTaskStore';
import { usePatternEngine } from '@/hooks/usePatternEngine';
import { Task } from '@/lib/aiConfig';
import { toast } from 'sonner';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeContext';

type Section = 'chat' | 'schedule' | 'patterns' | 'tasks';

function AppContent() {
  const [activeSection, setActiveSection] = useState<Section>('chat');
  const { tasks, isLoaded, addTask, updateTask, deleteTask, completeTask } =
    useTaskStore();
  const { patterns, isLoaded: patternsLoaded } = usePatternEngine(tasks);

  const handleTaskCreated = (task: Task) => {
    addTask({
      title: task.title,
      estimatedDuration: task.estimatedDuration,
      deadline: task.deadline,
      priority: task.priority,
      category: task.category,
      preferredTime: task.preferredTime,
      recurrence: task.recurrence,
      status: 'todo',
    });
  };

  const handleTaskStatusChange = (taskId: string, status: Task['status']) => {
    if (status === 'done') {
      completeTask(taskId);
      toast.success('Task completed! 🎉');
    } else {
      updateTask(taskId, { status });
    }
  };

  const handleTaskDelete = (taskId: string) => {
    deleteTask(taskId);
    toast.success('Task deleted');
  };

  if (!isLoaded || !patternsLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading PlannerAI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header onNavigate={setActiveSection} />

      <main className="flex-1 container py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeSection === 'chat' && (
              <div className="h-[600px]">
                <ChatInterface
                  tasks={tasks}
                  patterns={patterns}
                  onTaskCreated={handleTaskCreated}
                />
              </div>
            )}

            {activeSection === 'schedule' && (
              <ScheduleView tasks={tasks} patterns={patterns} />
            )}

            {activeSection === 'patterns' && (
              <PatternsDashboard tasks={tasks} patterns={patterns} />
            )}

            {activeSection === 'tasks' && (
              <div className="h-[600px] overflow-auto">
                <TaskBoard
                  tasks={tasks}
                  onTaskStatusChange={handleTaskStatusChange}
                  onTaskDelete={handleTaskDelete}
                />
              </div>
            )}
          </div>

          {/* Sidebar - Suggestions */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <SuggestionPanel
                tasks={tasks}
                patterns={patterns}
                onApplySuggestion={(action: string) => {
                  if (action === 'view-schedule') setActiveSection('schedule' as Section);
                  if (action === 'view-patterns')
                    setActiveSection('patterns' as Section);
                  if (action === 'focus-overdue') setActiveSection('tasks' as Section);
                }}
              />
            </div>
          </div>
        </div>
      </main>

      <Toaster />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <AppContent />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
