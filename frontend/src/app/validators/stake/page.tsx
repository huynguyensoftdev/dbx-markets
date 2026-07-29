import { StakeForm } from '@/components/staking/StakeForm';
import { GlowCard } from '@/components/ui/glow-card';

export default function StakePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Stake MODE</h1>
      <GlowCard className="p-6">
        <StakeForm />
      </GlowCard>
    </div>
  );
}
