'use client';
import { useAgentURI, useAgentOwner } from '@/hooks/useAgent';
import { useReadContract } from 'wagmi';
import { CONTRACTS } from '@/lib/contracts';
import { ReputationBadge } from './ReputationBadge';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GlowCard } from '@/components/ui/glow-card';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface AgentProfileProps {
  agentId: bigint;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
    >
      {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
    </button>
  );
}

function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-muted rounded ${className ?? ''}`} />;
}

export function AgentProfile({ agentId }: AgentProfileProps) {
  const { data: uri, isLoading: uriLoading } = useAgentURI(agentId);
  const { data: owner, isLoading: ownerLoading } = useAgentOwner(agentId);
  const { data: summary, isLoading: summaryLoading } = useReadContract({
    ...CONTRACTS.reputationRegistry,
    functionName: 'getSummary',
    args: [agentId, [], '', ''],
  });

  const avgScore = summary ? Number(summary[1]) : 0;
  const validationCount = summary ? Number(summary[0]) : 0;

  return (
    <div className="space-y-6">
      <GlowCard>
        <CardHeader>
          <CardTitle>Agent #{agentId.toString()}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <span className="text-sm font-medium text-muted-foreground">Owner</span>
            <div className="flex items-center gap-2 mt-1">
              {ownerLoading ? (
                <Skeleton className="h-5 w-48" />
              ) : (
                <>
                  <span className="font-mono text-sm">{owner || '—'}</span>
                  {owner && <CopyButton text={owner} />}
                </>
              )}
            </div>
          </div>
          <div>
            <span className="text-sm font-medium text-muted-foreground">Metadata URI</span>
            <p className="text-sm mt-1 truncate">{uriLoading ? <Skeleton className="h-5 w-64" /> : (uri || '—')}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Reputation</span>
            {summaryLoading ? <Skeleton className="h-6 w-24" /> : <ReputationBadge score={avgScore} />}
          </div>
          {!summaryLoading && validationCount > 0 && (
            <div>
              <span className="text-sm font-medium text-muted-foreground">Validations</span>
              <p className="text-sm mt-1">{validationCount} total</p>
            </div>
          )}
        </CardContent>
      </GlowCard>
    </div>
  );
}
