import { AgentGrid } from '@/components/agents/AgentGrid';

export default function Home() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Mode AI Agent Hub</h1>
        <p className="text-muted-foreground">
          Discover, register, and verify AI agents on Mode Network
        </p>
      </div>
      <AgentGrid />
    </div>
  );
}
