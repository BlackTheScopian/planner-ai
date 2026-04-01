import { useState, useCallback } from 'react';
import { Task, BehavioralPattern, buildSystemPrompt } from '@/lib/aiConfig';
import { parseTaskFromAIResponse, parseScheduleFromAIResponse } from '@/lib/taskParser';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function usePlannerAI(tasks: Task[], patterns: BehavioralPattern) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  const sendMessage = useCallback(
    async (userMessage: string) => {
      if (!apiKey) {
        setError('API key not configured. Please set VITE_ANTHROPIC_API_KEY.');
        return null;
      }

      setIsLoading(true);
      setError(null);

      try {
        const systemPrompt = buildSystemPrompt(tasks, patterns);

        const conversationMessages: Message[] = [
          ...messages,
          { role: 'user', content: userMessage },
        ];

        const response = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 2048,
            system: systemPrompt,
            messages: conversationMessages.map(msg => ({
              role: msg.role,
              content: msg.content,
            })),
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(
            errorData.error?.message || `API error: ${response.statusText}`
          );
        }

        const data = await response.json();
        const assistantMessage =
          data.content[0]?.type === 'text' ? data.content[0].text : '';

        setMessages(prev => [
          ...prev,
          { role: 'user', content: userMessage },
          { role: 'assistant', content: assistantMessage },
        ]);

        return assistantMessage;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Unknown error occurred';
        setError(errorMessage);
        console.error('AI API error:', err);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [messages, tasks, patterns, apiKey]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
  };
}
