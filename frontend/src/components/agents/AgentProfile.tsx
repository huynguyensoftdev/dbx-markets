'use client';
import { useAgentURI, useAgentOwner } from '@/hooks/useAgent';
import { useReadContract } from 'wagmi';
import { CONTRACTS } from '@/lib/contracts';
import { ReputationBadge } from './ReputationBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AgentProfileProps {
  agentId: bigint;
}

export function AgentProfile({ agentId }: AgentProfileProps) {
  const { data: uri } = useAgentURI(agentId);
  const { data: owner } = useAgentOwner(agentId);
  const { data: summary } = useReadContract({
    ...CONTRACTS.reputationRegistry,
    functionName: 'getSummary',
    args: [agentId, [], '', ''],
  });

  const avgScore = summary ? Number(summary[1]) : 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Agent #{agentId.toString()}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p><span className="font-medium">Owner:</span> {owner || '—'}</p>
          <p><span className="font-medium">URI:</span> {uri || '—'}</p>
          <div className="flex items-center gap-2">
            <span className="font-medium">Reputation:</span>
            <ReputationBadge score={avgScore} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
