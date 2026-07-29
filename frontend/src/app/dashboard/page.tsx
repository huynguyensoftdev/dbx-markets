'use client';

import { useAccount } from 'wagmi';
import { formatEther } from 'viem';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';

import { useTotalAgents } from '@/hooks/useAgent';
import { useStakedBalance, useMinStake } from '@/hooks/useStaking';
import { useOwnedAgentIds } from '@/hooks/useAgentsByOwner';
import { AgentCard } from '@/components/agents/AgentCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GlowCard } from '@/components/ui/glow-card';
import { HolographicText } from '@/components/ui/holographic-text';

export default function DashboardPage() {
  const { address, isConnected } = useAccount();

  const { data: totalAgentsData, isLoading: totalLoading } = useTotalAgents();
  const totalAgents = totalAgentsData ? Number(totalAgentsData) : 0;

  const { data: stakedData, isLoading: stakedLoading } = useStakedBalance(address);
  const { data: minStakeData, isLoading: minStakeLoading } = useMinStake();

  const { agentIds, isLoading: agentsLoading } = useOwnedAgentIds(address, totalAgents);

  const stakedBalance = stakedData ?? BigInt(0);
  const minStake = minStakeData ?? BigInt(0);

  if (!isConnected) {
    return (
      <div>
        <HolographicText as="h1" className="text-3xl font-bold mb-6">Dashboard</HolographicText>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-muted-foreground mb-6">Connect wallet to view your dashboard</p>
          <ConnectButton />
        </div>
      </div>
    );
  }

  return (
    <div>
      <HolographicText as="h1" className="text-3xl font-bold mb-6">Dashboard</HolographicText>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <GlowCard>
          <CardHeader>
            <CardTitle>My Agents</CardTitle>
            <CardDescription>Agents owned by you</CardDescription>
          </CardHeader>
          <CardContent>
            {agentsLoading ? (
              <div className="h-8 w-16 bg-muted animate-pulse rounded" />
            ) : (
              <p className="text-2xl font-bold">{agentIds.length}</p>
            )}
          </CardContent>
        </GlowCard>

        <GlowCard>
          <CardHeader>
            <CardTitle>Staked Balance</CardTitle>
            <CardDescription>MODE tokens staked</CardDescription>
          </CardHeader>
          <CardContent>
            {stakedLoading ? (
              <div className="h-8 w-24 bg-muted animate-pulse rounded" />
            ) : (
              <p className="text-2xl font-bold">{formatEther(stakedBalance)} MODE</p>
            )}
          </CardContent>
        </GlowCard>

        <GlowCard>
          <CardHeader>
            <CardTitle>Total Registry</CardTitle>
            <CardDescription>Agents on-chain</CardDescription>
          </CardHeader>
          <CardContent>
            {totalLoading ? (
              <div className="h-8 w-16 bg-muted animate-pulse rounded" />
            ) : (
              <p className="text-2xl font-bold">{totalAgents}</p>
            )}
          </CardContent>
        </GlowCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <HolographicText as="h2" className="text-xl font-semibold mb-4">My Agents</HolographicText>
          {agentsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Array.from({ length: 2 }, (_, i) => (
                <GlowCard key={i}>
                  <CardContent className="pt-6">
                    <div className="h-4 w-16 bg-muted animate-pulse rounded mb-3" />
                    <div className="h-4 w-32 bg-muted animate-pulse rounded mb-2" />
                    <div className="h-4 w-40 bg-muted animate-pulse rounded" />
                  </CardContent>
                </GlowCard>
              ))}
            </div>
          ) : agentIds.length === 0 ? (
            <GlowCard>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No agents registered yet.</p>
              </CardContent>
            </GlowCard>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {agentIds.map((id) => (
                <AgentCard key={id.toString()} agentId={id} />
              ))}
            </div>
          )}
        </div>

        <div>
          <HolographicText as="h2" className="text-xl font-semibold mb-4">Staking</HolographicText>
          <GlowCard>
            <CardHeader>
              <CardTitle>Validator Stake</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {stakedLoading || minStakeLoading ? (
                <div className="space-y-2">
                  <div className="h-4 w-28 bg-muted animate-pulse rounded" />
                  <div className="h-4 w-24 bg-muted animate-pulse rounded" />
                </div>
              ) : stakedBalance > BigInt(0) ? (
                <>
                  <p className="text-sm">
                    <span className="text-muted-foreground">Staked:</span>{' '}
                    <span className="font-medium">{formatEther(stakedBalance)} MODE</span>
                  </p>
                  <p className="text-sm">
                    <span className="text-muted-foreground">Min stake:</span>{' '}
                    <span className="font-medium">{formatEther(minStake)} MODE</span>
                  </p>
                  <Link
                    href="/validators/stake"
                    className="inline-block mt-2 text-sm font-medium text-primary hover:underline"
                  >
                    Manage Stake &rarr;
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">No MODE staked.</p>
                  <Link
                    href="/validators/stake"
                    className="inline-block mt-2 text-sm font-medium text-primary hover:underline"
                  >
                    Start staking &rarr;
                  </Link>
                </>
              )}
            </CardContent>
          </GlowCard>
        </div>
      </div>
    </div>
  );
}
