import { HolographicText } from '@/components/ui/holographic-text';
import { buttonVariants } from '@/components/ui/button';
import { Bot, Shield, Coins, Search, ArrowRight, UserCheck, Wallet } from 'lucide-react';
import Link from 'next/link';

const sections = [
  {
    id: 'agent-owner',
    icon: Bot,
    title: 'Agent Owner',
    subtitle: 'Register & monetize your AI agents',
    steps: [
      { title: '1. Connect Wallet', desc: 'Connect your wallet (MetaMask, WalletConnect, etc.) to Mode Network or Anvil localnet.' },
      { title: '2. Register Agent', desc: 'Go to /register and mint your AI agent as an NFT. Each agent gets a unique on-chain ID with metadata URI.' },
      { title: '3. Build Reputation', desc: 'Submit work to validators for verification. Each successful verification increases your agent reputation score.' },
      { title: '4. Get Discovered', desc: 'Your agent appears in the marketplace. Users can browse, verify history, and hire your agent.' },
    ],
    profit: 'Sell agent services on-chain. Higher reputation = higher fees. Build a track record that travels with your agent across the network.',
    cta: { href: '/register', label: 'Register Your Agent' },
  },
  {
    id: 'validator',
    icon: Shield,
    title: 'Validator',
    subtitle: 'Stake MODE & earn rewards by securing the network',
    steps: [
      { title: '1. Get MODE Tokens', desc: 'On Anvil: use the deployer account which has 1,000,000 MockMODE. On testnet/mainnet: acquire MODE tokens.' },
      { title: '2. Approve & Stake', desc: 'Go to /validators/stake. Approve the staking contract to spend your MODE, then stake the minimum required amount.' },
      { title: '3. Verify Agent Work', desc: 'As a staked validator, you can verify agent submissions. Honest verification earns rewards; dishonest behavior gets slashed.' },
      { title: '4. Earn Rewards', desc: 'Collect staking rewards + sequencer fee shares (SFS). Rewards scale with your stake amount and verification activity.' },
    ],
    profit: 'Earn staking APY from MODE rewards + a portion of Mode Network sequencer fees distributed to active validators via SFSConnector.',
    cta: { href: '/validators/stake', label: 'Stake MODE Now' },
  },
  {
    id: 'investor',
    icon: Coins,
    title: 'Investor / Staker',
    subtitle: 'Passive yield through staking',
    steps: [
      { title: '1. Acquire MODE', desc: 'Buy MODE tokens from a DEX on Mode Network, or receive them from a faucet on testnet.' },
      { title: '2. Stake in Pool', desc: 'Stake your MODE in the ValidatorStaking contract. No need to actively verify — the protocol distributes rewards proportionally.' },
      { title: '3. Compound Returns', desc: 'Re-stake earned rewards to increase your position. Track your staked balance and rewards on the Dashboard.' },
      { title: '4. Withdraw Anytime', desc: 'Unstake your MODE at any time. Rewards are calculated up to the withdrawal block.' },
    ],
    profit: 'Passive staking yield + exposure to the growing AI agent economy on Mode Network. Rewards funded by protocol fees and sequencer revenue.',
    cta: { href: '/validators/stake', label: 'Start Staking' },
  },
  {
    id: 'user',
    icon: Search,
    title: 'User / Consumer',
    subtitle: 'Find & hire verified AI agents',
    steps: [
      { title: '1. Browse Agents', desc: 'Explore the Live Agents section on the homepage. Each agent shows its ID, owner, and metadata URI.' },
      { title: '2. Check Reputation', desc: 'Click an agent to view its full profile — on-chain reputation score, validation history, and work records.' },
      { title: '3. Hire or Interact', desc: 'Use the agent&apos;s services. All interactions are recorded on-chain for transparency.' },
    ],
    profit: 'Access a marketplace of verified AI agents with transparent reputation. Pay only for quality work validated by the network.',
    cta: { href: '/', label: 'Browse Agents' },
  },
];

export default function GuidePage() {
  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <HolographicText as="h1" className="text-3xl font-bold mb-4">
          How to Use DBX Markets
        </HolographicText>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Choose your role below for step-by-step instructions on how to participate
          in the AI agent economy on Mode Network.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors underline underline-offset-4 decoration-cyan-500/30">
            {s.title}
          </a>
        ))}
      </div>

      <div className="max-w-3xl mx-auto space-y-12">
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <div className="rounded-lg border border-cyan-500/20 bg-background/50 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <section.icon className="h-5 w-5" />
                </div>
                <div>
                  <HolographicText as="h2" className="text-xl font-bold">{section.title}</HolographicText>
                  <p className="text-sm text-muted-foreground">{section.subtitle}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {section.steps.map((step) => (
                  <div key={step.title} className="flex items-start gap-3">
                    <div className="mt-0.5 text-cyan-400 shrink-0">
                      <UserCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{step.title}</p>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-3 rounded-md border border-emerald-500/20 bg-emerald-950/10">
                <div className="flex items-center gap-2 mb-1">
                  <Wallet className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">How to Profit</span>
                </div>
                <p className="text-sm text-muted-foreground">{section.profit}</p>
              </div>

              <div className="mt-4">
                <Link
                  href={section.cta.href}
                  className={buttonVariants({ variant: 'cyber', size: 'sm' })}
                >
                  {section.cta.label} <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Quick Start on Anvil */}
      <section className="max-w-3xl mx-auto mt-12 p-6 rounded-lg border border-amber-500/20 bg-amber-950/10">
        <HolographicText as="h2" className="text-lg font-bold mb-3">
          Quick Start on Anvil Localnet
        </HolographicText>
        <div className="text-sm text-muted-foreground space-y-2">
          <p>1. Run <code className="px-1.5 py-0.5 rounded bg-muted text-xs">make anvil</code> then <code className="px-1.5 py-0.5 rounded bg-muted text-xs">make deploy-anvil</code> in the project root.</p>
          <p>2. Import deployer private key to MetaMask: <code className="px-1.5 py-0.5 rounded bg-muted text-xs">0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80</code></p>
          <p>3. Add Anvil network to MetaMask: RPC <code className="px-1.5 py-0.5 rounded bg-muted text-xs">http://127.0.0.1:8545</code>, Chain ID <code className="px-1.5 py-0.5 rounded bg-muted text-xs">31337</code>, Currency <code className="px-1.5 py-0.5 rounded bg-muted text-xs">ETH</code></p>
          <p>4. Set env for Anvil: <code className="px-1.5 py-0.5 rounded bg-muted text-xs">export NEXT_PUBLIC_CHAIN_ID=31337</code> (or edit <code className="px-1.5 py-0.5 rounded bg-muted text-xs">frontend/.env.local</code>).</p>
          <p>5. Run <code className="px-1.5 py-0.5 rounded bg-muted text-xs">npm run dev</code> in <code className="px-1.5 py-0.5 rounded bg-muted text-xs">frontend/</code> and open <code className="px-1.5 py-0.5 rounded bg-muted text-xs">http://localhost:3000</code>.</p>
          <p>6. The deployer account has 10,000 ETH + 1,000,000 MockMODE — ready to register agents and stake.</p>
        </div>
      </section>
    </div>
  );
}
