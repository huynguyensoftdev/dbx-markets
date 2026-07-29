'use client';
import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useStakedBalance, useMinStake, useStake } from '@/hooks/useStaking';
import { parseEther } from 'viem';

export function StakeForm() {
  const { address } = useAccount();
  const [amount, setAmount] = useState('');
  const { data: staked } = useStakedBalance(address);
  const { data: min } = useMinStake();
  const { stake, isPending } = useStake();

  return (
    <Card className="max-w-md">
      <CardContent className="pt-6 space-y-4">
        <p>Staked: {staked ? (Number(staked) / 1e18).toFixed(2) : '0'} MODE</p>
        <p>Min stake: {min ? (Number(min) / 1e18).toFixed(2) : '—'} MODE</p>
        <Input
          type="number"
          placeholder="Amount in MODE"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />
        <Button
          onClick={() => stake(parseEther(amount))}
          disabled={isPending || !amount}
          className="w-full"
        >
          {isPending ? 'Confirm...' : 'Stake MODE'}
        </Button>
      </CardContent>
    </Card>
  );
}
