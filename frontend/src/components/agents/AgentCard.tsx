'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { useAgentURI, useAgentOwner } from '@/hooks/useAgent';

interface AgentCardProps {
  agentId: bigint;
}

export function AgentCard({ agentId }: AgentCardProps) {
  const router = useRouter();
  const { data: uri } = useAgentURI(agentId);
  const { data: owner } = useAgentOwner(agentId);

  return (
    <Card
      className="hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer"
      onClick={() => router.push(`/agents/${agentId.toString()}`)}
    >
      <CardContent className="pt-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
            #{agentId.toString()}
          </span>
        </div>
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground truncate">
            <span className="font-medium text-foreground">URI:</span> {uri || '—'}
          </p>
          <p className="text-sm text-muted-foreground truncate">
            <span className="font-medium text-foreground">Owner:</span>{' '}
            {owner ? `${owner.slice(0, 6)}...${owner.slice(-4)}` : '—'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
