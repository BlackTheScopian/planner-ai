# PlannerAI - Self-Learning Personal Planner

An AI-powered personal planning assistant that learns your work patterns and provides intelligent scheduling suggestions. PlannerAI understands your tasks, learns when you're most productive, and helps you organize your day for maximum efficiency.

## Features

- **Natural Language Task Input**: Tell PlannerAI about your tasks in plain English, and it intelligently parses them into structured tasks
- **Smart Scheduling**: AI-generated daily schedules based on your deadlines, priorities, and personal productivity patterns
- **Self-Learning System**: Tracks task completion times, productivity windows, and deferred categories to continuously improve recommendations
- **Behavioral Analytics**: Visual dashboards showing your productivity patterns, peak hours, and task completion trends
- **Proactive Suggestions**: Receives real-time recommendations for overdue tasks, today's focus, and optimal scheduling windows
- **Kanban Task Board**: Drag-and-drop task management with To Do → In Progress → Done workflow
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Support**: Full dark mode support with theme switching

## Tech Stack

- **Frontend**: React 19 + Vite + TailwindCSS 4
- **AI**: Anthropic Claude API (claude-sonnet-4-20250514)
- **State Management**: React Hooks + localStorage
- **Charts**: Recharts for productivity visualization
- **UI Components**: shadcn/ui + Lucide React icons
- **Deployment**: Vercel-ready configuration included

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com/account/keys))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/planner-ai.git
cd planner-ai
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env.local` file in the project root:
```bash
VITE_ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
```

4. Start the development server:
```bash
pnpm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Adding Tasks

1. Go to the **Chat** tab
2. Tell PlannerAI about your tasks in natural language:
   - "I need to finish my project report by Thursday"
   - "Call the bank tomorrow morning"
   - "I have a gym session every Monday and Wednesday at 7am"
   - "I usually get tired after 3pm"

3. PlannerAI will parse your input and create structured tasks

### Viewing Your Schedule

1. Click the **Schedule** tab to see your AI-generated daily schedule
2. Tasks are automatically assigned to optimal time slots based on:
   - Your deadlines
   - Task priorities
   - Your learned productivity patterns
3. Use the date navigation to view schedules for other days

### Understanding Your Patterns

1. Go to the **Patterns** tab to see:
   - Your productivity score
   - Overdue task count
   - Peak productivity hours
   - Productivity by hour chart
   - Average time per task category
   - Categories you tend to defer

2. These insights improve as you complete more tasks

### Managing Tasks

1. Click the **Tasks** tab for a Kanban-style board
2. Drag tasks between columns: To Do → In Progress → Done
3. Click the checkmark to mark tasks complete
4. Click the trash icon to delete tasks

### Getting AI Suggestions

The sidebar shows proactive suggestions:
- Overdue task alerts
- Today's focus recommendations
- Peak productivity window reminders
- Productivity trend insights

## How Self-Learning Works

PlannerAI learns from your behavior:

1. **Task Completion Tracking**: Records when you complete tasks and how long they actually take
2. **Productivity Pattern Analysis**: Identifies your peak productive hours from completion timestamps
3. **Category Insights**: Learns which task categories you tend to defer
4. **Personalized Scheduling**: Uses learned patterns to suggest optimal task assignments
5. **Continuous Improvement**: Each completed task refines future recommendations

After 5+ completed tasks, PlannerAI has enough data to provide personalized suggestions.

## Project Structure

```
planner-ai/
├── client/
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatInterface.tsx      # Conversational task input
│   │   │   ├── TaskBoard.tsx          # Kanban board
│   │   │   ├── ScheduleView.tsx       # Daily/weekly schedule
│   │   │   ├── PatternsDashboard.tsx  # Analytics & insights
│   │   │   ├── SuggestionPanel.tsx    # Proactive recommendations
│   │   │   ├── TaskCard.tsx           # Task display component
│   │   │   └── Header.tsx             # Navigation header
│   │   ├── hooks/
│   │   │   ├── useTaskStore.ts        # Task management
│   │   │   ├── usePatternEngine.ts    # Behavioral learning
│   │   │   └── usePlannerAI.ts        # Claude API integration
│   │   ├── lib/
│   │   │   ├── aiConfig.ts            # System prompt builder
│   │   │   ├── taskParser.ts          # NLP task parsing
│   │   │   ├── patternAnalyzer.ts     # Pattern detection
│   │   │   └── scheduleEngine.ts      # Scheduling algorithm
│   │   ├── App.tsx                    # Main app component
│   │   ├── main.tsx                   # React entry point
│   │   └── index.css                  # Global styles
│   └── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── vercel.json
└── README.md
```

## API Configuration

### Anthropic Claude API

PlannerAI uses the Anthropic Claude API for intelligent task parsing and scheduling. The system prompt dynamically includes:

- Current date and time
- All user tasks with metadata
- Learned behavioral patterns
- Peak productivity hours
- Task completion statistics

The AI responds with structured JSON for task creation and scheduling, or natural language for advice.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variable: `VITE_ANTHROPIC_API_KEY`
4. Deploy!

### Deploy to Other Platforms

The `vercel.json` configuration works with most static hosting providers. Ensure:
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_ANTHROPIC_API_KEY`

## Data Storage

- **Tasks**: Stored in browser localStorage (persists across sessions)
- **Patterns**: Automatically analyzed and cached in localStorage
- **API Keys**: Never stored; passed directly to Anthropic API
- **No Backend**: All data stays on your device

## Limitations & Future Enhancements

### Current Limitations
- Tasks stored locally (no cloud sync)
- Single-device usage
- No task sharing or collaboration

### Planned Features
- Cloud sync with authentication
- Multi-device support
- Task sharing and collaboration
- Calendar integration (Google Calendar, Outlook)
- Email reminders
- Mobile app
- Advanced analytics and reporting

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

## Acknowledgments

- Built with [React](https://react.dev)
- Styled with [TailwindCSS](https://tailwindcss.com)
- AI powered by [Anthropic Claude](https://www.anthropic.com)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide React](https://lucide.dev)
- Charts by [Recharts](https://recharts.org)

---

**PlannerAI** - Your personal AI productivity coach. Start planning smarter today! 🚀
