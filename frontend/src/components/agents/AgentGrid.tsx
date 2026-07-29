'use client';

import { useTotalAgents } from '@/hooks/useAgent';
import { AgentCard } from './AgentCard';

export function AgentGrid() {
  const { data: total } = useTotalAgents();
  const count = total ? Number(total) : 0;

  if (count === 0) {
    return <p className="text-muted-foreground">No agents registered yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }, (_, i) => (
        <AgentCard key={i + 1} agentId={BigInt(i + 1)} />
      ))}
    </div>
  );
}
