'use client';
import { useState } from 'react';
import { useAccount } from 'wagmi';
import { formatEther, parseEther } from 'viem';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GlowCard } from '@/components/ui/glow-card';
import { CONTRACTS } from '@/lib/contracts';
import { useStakedBalance, useMinStake, useTotalStaked, useStake, useUnstake, useApprove, useAllowance } from '@/hooks/useStaking';
import { Wallet, ArrowUpCircle, ArrowDownCircle, Loader2, AlertCircle } from 'lucide-react';

export function StakeForm() {
  const { address, isConnected } = useAccount();
  const [stakeAmount, setStakeAmount] = useState('');
  const [unstakeAmount, setUnstakeAmount] = useState('');
  const [error, setError] = useState<string | null>(null);

  const { data: staked } = useStakedBalance(address);
  const { data: min } = useMinStake();
  const { data: total } = useTotalStaked();
  const { data: allowance } = useAllowance(address, CONTRACTS.validatorStaking.address);
  const { stake, isPending: isStakePending } = useStake();
  const { unstake, isPending: isUnstakePending } = useUnstake();
  const { approve, isPending: isApprovePending } = useApprove();

  if (!isConnected) {
    return (
      <GlowCard className="max-w-md mx-auto">
        <CardContent className="pt-6 text-center space-y-4">
          <Wallet className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="text-muted-foreground">Connect wallet to stake</p>
        </CardContent>
      </GlowCard>
    );
  }

  const parsedStake = stakeAmount ? parseEther(stakeAmount) : BigInt(0);
  const parsedUnstake = unstakeAmount ? parseEther(unstakeAmount) : BigInt(0);
  const stakedBN = staked ?? BigInt(0);

  const allowanceValue = typeof allowance === 'bigint' ? allowance : BigInt(0);
  const needsApproval = !!stakeAmount && allowanceValue < parsedStake;

  const unstakeExceedsBalance = unstakeAmount && parsedUnstake > stakedBN;

  const handleApprove = async () => {
    setError(null);
    try {
      await approve(CONTRACTS.validatorStaking.address, parsedStake);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Approval failed');
    }
  };

  const handleStake = async () => {
    setError(null);
    try {
      await stake(parsedStake);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Stake failed');
    }
  };

  const handleUnstake = async () => {
    setError(null);
    try {
      await unstake(parsedUnstake);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unstake failed');
    }
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <GlowCard>
        <CardHeader>
          <CardTitle>Staking Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Staked Balance</span>
            <span className="font-medium">{formatEther(stakedBN)} MODE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Minimum Stake</span>
            <span className="font-medium">{min ? formatEther(min) : '—'} MODE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Staked</span>
            <span className="font-medium">{total ? formatEther(total) : '—'} MODE</span>
          </div>
        </CardContent>
      </GlowCard>

      <GlowCard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowUpCircle className="h-5 w-5" />
            Stake
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            type="number"
            placeholder="Amount in MODE"
            value={stakeAmount}
            onChange={e => setStakeAmount(e.target.value)}
            disabled={isStakePending || isApprovePending}
          />
          {needsApproval ? (
            <Button
              onClick={handleApprove}
              disabled={isApprovePending || !stakeAmount}
              className="w-full"
              variant="cyber"
            >
              {isApprovePending ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Approving...</>
              ) : (
                'Approve MODE'
              )}
            </Button>
          ) : (
            <Button
              onClick={handleStake}
              disabled={isStakePending || !stakeAmount}
              className="w-full"
              variant="cyber"
            >
              {isStakePending ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Staking...</>
              ) : (
                'Stake MODE'
              )}
            </Button>
          )}
        </CardContent>
      </GlowCard>

      <GlowCard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowDownCircle className="h-5 w-5" />
            Unstake
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            type="number"
            placeholder="Amount in MODE"
            value={unstakeAmount}
            onChange={e => setUnstakeAmount(e.target.value)}
            disabled={isUnstakePending}
          />
          <Button
            onClick={handleUnstake}
            disabled={isUnstakePending || !unstakeAmount || !!unstakeExceedsBalance}
            className="w-full"
            variant="cyber"
          >
            {isUnstakePending ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Unstaking...</>
            ) : (
              'Unstake MODE'
            )}
          </Button>
          {unstakeExceedsBalance && (
            <p className="text-xs text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              Amount exceeds staked balance
            </p>
          )}
        </CardContent>
      </GlowCard>

      {error && (
        <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-lg p-3">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
