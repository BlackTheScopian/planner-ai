import { Task, BehavioralPattern } from '@/lib/aiConfig';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { generateOptimalSchedule, ScheduleSlot } from '@/lib/scheduleEngine';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface ScheduleViewProps {
  tasks: Task[];
  patterns: BehavioralPattern;
}

export default function ScheduleView({ tasks, patterns }: ScheduleViewProps) {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const schedule = generateOptimalSchedule(tasks, patterns, selectedDate);

  const handlePrevDay = () => {
    const prev = new Date(selectedDate);
    prev.setDate(prev.getDate() - 1);
    setSelectedDate(prev.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + 1);
    setSelectedDate(next.toISOString().split('T')[0]);
  };

  const handleToday = () => {
    setSelectedDate(new Date().toISOString().split('T')[0]);
  };

  const priorityColors = {
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  };

  const displayDate = new Date(selectedDate);
  const isToday =
    displayDate.toDateString() === new Date().toDateString();

  return (
    <div className="space-y-4">
      {/* Date Navigation */}
      <Card className="p-4">
        <div className="flex items-center justify-between gap-4">
          <Button variant="outline" size="icon" onClick={handlePrevDay}>
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="text-center">
            <h3 className="font-semibold text-foreground">
              {displayDate.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </h3>
            {!isToday && (
              <Button
                variant="link"
                size="sm"
                onClick={handleToday}
                className="text-xs"
              >
                Go to Today
              </Button>
            )}
          </div>

          <Button variant="outline" size="icon" onClick={handleNextDay}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      {/* Schedule Timeline */}
      <div className="space-y-2">
        {schedule.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">
              No tasks scheduled for this day. Great job! 🎉
            </p>
          </Card>
        ) : (
          schedule.map((slot, idx) => (
            <Card
              key={idx}
              className="p-4 border-l-4 border-l-blue-500 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-sm font-semibold text-foreground">
                      {slot.startTime} - {slot.endTime}
                    </span>
                    <Badge className={priorityColors[slot.priority as keyof typeof priorityColors]}>
                      {slot.priority}
                    </Badge>
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {slot.taskTitle}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {slot.category}
                  </p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Schedule Summary */}
      {schedule.length > 0 && (
        <Card className="p-4 bg-muted">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Total Tasks</p>
              <p className="text-lg font-semibold text-foreground">
                {schedule.length}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Estimated Duration</p>
              <p className="text-lg font-semibold text-foreground">
                {schedule.reduce((acc, slot) => {
                  const start = parseInt(slot.startTime.split(':')[0]);
                  const end = parseInt(slot.endTime.split(':')[0]);
                  return acc + (end - start);
                }, 0)}h
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
