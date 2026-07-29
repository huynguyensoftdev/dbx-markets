'use client';

import { useTotalAgents } from '@/hooks/useAgent';
import { useTotalStaked } from '@/hooks/useStaking';
import { formatEther } from 'viem';
import { GlowCard } from '@/components/ui/glow-card';

export function StatsBar() {
  const { data: totalAgents } = useTotalAgents();
  const { data: totalStaked } = useTotalStaked();

  const stats = [
    {
      label: 'Agents Registered',
      value: totalAgents ? Number(totalAgents).toLocaleString() : '—',
    },
    {
      label: 'Total Value Staked',
      value: totalStaked ? `${Number(formatEther(totalStaked)).toFixed(2)} MODE` : '—',
    },
    {
      label: 'Chain',
      value: 'Mode Network',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
      {stats.map((stat) => (
        <GlowCard key={stat.label} className="text-center p-6">
          <p className="text-2xl font-bold text-cyan-400">{stat.value}</p>
          <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
        </GlowCard>
      ))}
    </div>
  );
}
