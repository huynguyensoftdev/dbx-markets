import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { identityRegistryAbi } from '@/lib/abi/IdentityRegistry';
import { CONTRACTS } from '@/lib/contracts';

export function useRegisterAgent() {
  const { data: hash, writeContract, isPending } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } =
    useWaitForTransactionReceipt({ hash });

  return {
    register: (uri: string) =>
      writeContract({
        ...CONTRACTS.identityRegistry,
        functionName: 'register',
        args: [uri],
      }),
    isPending,
    isConfirming,
    isSuccess,
    hash,
  };
}
