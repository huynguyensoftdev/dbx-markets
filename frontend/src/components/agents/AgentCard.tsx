'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useAgentURI, useAgentOwner } from '@/hooks/useAgent';

interface AgentCardProps {
  agentId: bigint;
}

export function AgentCard({ agentId }: AgentCardProps) {
  const { data: uri } = useAgentURI(agentId);
  const { data: owner } = useAgentOwner(agentId);

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Agent #{agentId.toString()}</h3>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground truncate">URI: {uri || '—'}</p>
        <p className="text-sm text-muted-foreground truncate">
          Owner: {owner ? `${owner.slice(0, 6)}...${owner.slice(-4)}` : '—'}
        </p>
      </CardContent>
    </Card>
  );
}
