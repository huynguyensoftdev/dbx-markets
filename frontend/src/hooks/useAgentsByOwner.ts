import { useReadContracts } from 'wagmi';
import { CONTRACTS } from '@/lib/contracts';

export function useOwnedAgentIds(owner: `0x${string}` | undefined, totalAgents: number) {
  const contracts = Array.from({ length: totalAgents }, (_, i) => ({
    ...CONTRACTS.identityRegistry,
    functionName: 'ownerOf' as const,
    args: [BigInt(i + 1)] as const,
  }));

  const { data, isLoading } = useReadContracts({ contracts });

  const agentIds: bigint[] = [];
  if (data && owner) {
    for (let i = 0; i < data.length; i++) {
      const result = data[i];
      if (result.result === owner) {
        agentIds.push(BigInt(i + 1));
      }
    }
  }

  return { agentIds, isLoading };
}
