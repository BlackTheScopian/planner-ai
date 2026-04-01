import { Brain, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onNavigate?: (section: Section) => void;
}

type Section = 'chat' | 'schedule' | 'patterns' | 'tasks';

export default function Header({ onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const sections: Array<{ id: Section; label: string }> = [
    { id: 'chat', label: 'Chat' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'patterns', label: 'Patterns' },
    { id: 'tasks', label: 'Tasks' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-foreground">PlannerAI</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {sections.map(section => (
            <Button
              key={section.id}
              variant="ghost"
              size="sm"
              onClick={() => onNavigate?.(section.id as Section)}
              className="text-sm"
            >
              {section.label}
            </Button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 hover:bg-accent rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden border-t border-border bg-background px-4 py-3 space-y-2">
          {sections.map(section => (
            <Button
              key={section.id}
              variant="ghost"
              size="sm"
              onClick={() => {
                onNavigate?.(section.id as Section);
                setIsOpen(false);
              }}
              className="w-full justify-start text-sm"
            >
              {section.label}
            </Button>
          ))}
        </nav>
      )}
    </header>
  );
}
