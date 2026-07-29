import { useReadContract, useWriteContract } from 'wagmi';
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

export function useTotalStaked() {
  return useReadContract({
    ...CONTRACTS.validatorStaking,
    functionName: 'totalStaked',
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

export function useUnstake() {
  const { writeContract, data, isPending } = useWriteContract();
  return {
    unstake: (amount: bigint) => writeContract({
      ...CONTRACTS.validatorStaking,
      functionName: 'unstake',
      args: [amount],
    }),
    isPending,
    data,
  };
}

export function useApprove() {
  const { writeContract, data, isPending } = useWriteContract();
  return {
    approve: (spender: `0x${string}`, amount: bigint) => writeContract({
      ...CONTRACTS.modeToken,



      functionName: 'approve',
      args: [spender, amount],
    }),
    isPending,
    data,
  };
}

export function useAllowance(owner: `0x${string}` | undefined, spender: `0x${string}` | undefined) {
  return useReadContract({
    ...CONTRACTS.modeToken,
    functionName: 'allowance',
    args: owner && spender ? [owner, spender] : undefined,
  });
}
