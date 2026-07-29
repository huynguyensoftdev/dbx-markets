import { RegistrationForm } from '@/components/register/RegistrationForm';
import { GlowCard } from '@/components/ui/glow-card';

export default function RegisterPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Register Agent</h1>
      <GlowCard className="p-6">
        <RegistrationForm />
      </GlowCard>
    </div>
  );
}
