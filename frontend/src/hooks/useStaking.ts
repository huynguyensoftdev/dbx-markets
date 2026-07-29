import { useReadContract, useWriteContract, useAccount } from 'wagmi';
import { CONTRACTS } from '@/lib/contracts';

export function useStakedBalance(address: `0x${string}` | undefined) {
  return useReadContract({
    ...CONTRACTS.validatorStaking,
    functionName: 'stakedBalance',
    args: address ? [address] : undefined,
  });
}

export function useMinStake() {
  return useReadContract({
    ...CONTRACTS.validatorStaking,
    functionName: 'minStake',
  });
}

export function useStake() {
  const { writeContract, data, isPending } = useWriteContract();
  return {
    stake: (amount: bigint) => writeContract({
      ...CONTRACTS.validatorStaking,
      functionName: 'stake',
      args: [amount],
    }),
    isPending,
    data,
  };
}
