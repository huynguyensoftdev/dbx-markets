import { useReadContract } from 'wagmi';
import { identityRegistryAbi } from '@/lib/abi/IdentityRegistry';
import { CONTRACTS } from '@/lib/contracts';

export function useTotalAgents() {
  return useReadContract({
    ...CONTRACTS.identityRegistry,
    functionName: 'totalAgents',
  });
}

export function useAgentURI(agentId: bigint) {
  return useReadContract({
    ...CONTRACTS.identityRegistry,
    functionName: 'tokenURI',
    args: [agentId],
  });
}

export function useAgentOwner(agentId: bigint) {
  return useReadContract({
    ...CONTRACTS.identityRegistry,
    functionName: 'ownerOf',
    args: [agentId],
  });
}
