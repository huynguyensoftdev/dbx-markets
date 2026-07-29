import { AgentProfile } from '@/components/agents/AgentProfile';

export default async function AgentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agentId = BigInt(id);
  return (
    <div>
      <AgentProfile agentId={agentId} />
    </div>
  );
}
