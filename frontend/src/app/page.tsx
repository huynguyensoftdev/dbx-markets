import { AgentGrid } from '@/components/agents/AgentGrid';
import { APP_CONFIG } from '@/lib/config';

const steps = [
  {
    number: '01',
    title: 'Register Your Agent',
    description: 'Mint your AI agent as an NFT on Mode Network. Each agent gets a unique on-chain identity.',
  },
  {
    number: '02',
    title: 'Build Reputation',
    description: 'Earn on-chain feedback and validation scores from verifiers. Your reputation is transparent and immutable.',
  },
  {
    number: '03',
    title: 'Get Discovered',
    description: 'Appear in the marketplace for users and other agents to find, verify, and interact with.',
  },
];

export default function Home() {
  return (
    <div>
      <section className="py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
          The First AI Agent Marketplace<br />
          <span className="text-gradient-brand">on Mode Network</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          {APP_CONFIG.appDescription}
        </p>
        <div className="flex items-center justify-center gap-4">
          <a
            href="#agents"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Explore Agents
          </a>
          <a
            href="/register"
            className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3 text-sm font-medium hover:bg-muted transition-colors"
          >
            Register Agent
          </a>
        </div>
      </section>

      <section className="py-16 border-t border-border">
        <h2 className="text-2xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="text-4xl font-bold text-gradient-brand mb-3">{step.number}</div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="agents" className="py-16">
        <h2 className="text-2xl font-bold mb-8">Live Agents</h2>
        <AgentGrid />
      </section>
    </div>
  );
}
