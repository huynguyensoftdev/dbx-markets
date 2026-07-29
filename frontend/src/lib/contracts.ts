import { identityRegistryAbi } from "@/lib/abi/IdentityRegistry";
import { reputationRegistryAbi } from "@/lib/abi/ReputationRegistry";
import { validationRegistryAbi } from "@/lib/abi/ValidationRegistry";
import { validatorStakingAbi } from "@/lib/abi/ValidatorStaking";

export const CONTRACTS = {
  identityRegistry: {
    address: process.env.NEXT_PUBLIC_IDENTITY_REGISTRY as `0x${string}`,
    abi: identityRegistryAbi,
  },
  reputationRegistry: {
    address: process.env.NEXT_PUBLIC_REPUTATION_REGISTRY as `0x${string}`,
    abi: reputationRegistryAbi,
  },
  validationRegistry: {
    address: process.env.NEXT_PUBLIC_VALIDATION_REGISTRY as `0x${string}`,
    abi: validationRegistryAbi,
  },
  validatorStaking: {
    address: process.env.NEXT_PUBLIC_VALIDATOR_STAKING as `0x${string}`,
    abi: validatorStakingAbi,
  },
  mockMode: {
    address: process.env.NEXT_PUBLIC_MOCK_MODE as `0x${string}`,
    abi: [] as const,
  },
} as const;
