import { useState, useEffect, useCallback } from 'react';
import { Task, BehavioralPattern } from '@/lib/aiConfig';
import { analyzeBehavioralPatterns } from '@/lib/patternAnalyzer';

const PATTERNS_STORAGE_KEY = 'planner_ai_patterns';

const DEFAULT_PATTERNS: BehavioralPattern = {
  peakHours: [],
  completionRate: 0,
  deferredCategories: [],
  sessionLength: 90,
  avgCompletionTime: {},
  productivityByHour: {},
};

export function usePatternEngine(tasks: Task[]) {
  const [patterns, setPatterns] = useState<BehavioralPattern>(DEFAULT_PATTERNS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load patterns from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(PATTERNS_STORAGE_KEY);
      if (stored) {
        setPatterns(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load patterns from localStorage:', e);
    }
    setIsLoaded(true);
  }, []);

  // Analyze patterns whenever tasks change
  useEffect(() => {
    if (isLoaded && tasks.length > 0) {
      const analyzed = analyzeBehavioralPatterns(tasks);
      setPatterns(analyzed);
      
      try {
        localStorage.setItem(PATTERNS_STORAGE_KEY, JSON.stringify(analyzed));
      } catch (e) {
        console.error('Failed to save patterns to localStorage:', e);
      }
    }
  }, [tasks, isLoaded]);

  const updateSessionLength = useCallback((length: number) => {
    setPatterns(prev => ({
      ...prev,
      sessionLength: length,
    }));
  }, []);

  const resetPatterns = useCallback(() => {
    setPatterns(DEFAULT_PATTERNS);
    try {
      localStorage.removeItem(PATTERNS_STORAGE_KEY);
    } catch (e) {
      console.error('Failed to reset patterns:', e);
    }
  }, []);

  return {
    patterns,
    isLoaded,
    updateSessionLength,
    resetPatterns,
  };
}
