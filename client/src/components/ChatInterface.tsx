import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Loader2 } from 'lucide-react';
import { Task, BehavioralPattern } from '@/lib/aiConfig';
import { usePlannerAI } from '@/hooks/usePlannerAI';
import { parseTaskFromAIResponse } from '@/lib/taskParser';
import { toast } from 'sonner';

interface ChatInterfaceProps {
  tasks: Task[];
  patterns: BehavioralPattern;
  onTaskCreated?: (task: Task) => void;
}

export default function ChatInterface({
  tasks,
  patterns,
  onTaskCreated,
}: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const { messages, isLoading, error, sendMessage } = usePlannerAI(
    tasks,
    patterns
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');

    const response = await sendMessage(userMessage);

    if (response) {
      // Try to parse task from response
      const parsedTask = parseTaskFromAIResponse(response);
      if (parsedTask) {
        onTaskCreated?.(parsedTask);
        toast.success(`Task created: ${parsedTask.title}`);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-background rounded-lg border border-border">
      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="font-semibold text-foreground mb-2">
                Welcome to PlannerAI
              </h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Tell me about your tasks, and I'll help you organize and
                schedule them intelligently.
              </p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-muted text-foreground rounded-bl-none'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap break-words">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-muted text-foreground px-4 py-2 rounded-lg rounded-bl-none">
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-4 py-2 rounded-lg text-sm">
              Error: {error}
            </div>
          )}

          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-border p-4 space-y-3">
        <div className="flex gap-2">
          <Input
            placeholder="Tell me about your tasks..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            size="icon"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Examples: "I need to finish my report by Friday" • "Call the dentist
          tomorrow" • "I'm most productive in the morning"
        </p>
      </div>
    </div>
  );
}
