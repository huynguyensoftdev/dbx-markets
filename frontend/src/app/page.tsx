export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-24">
      <div className="max-w-2xl text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight">Mode AI Agent Hub</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          Browse, register, and manage ERC-8004 AI agents on Mode.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="/agents"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/80"
          >
            Explore Agents
          </a>
          <a
            href="/register"
            className="inline-flex h-10 items-center justify-center rounded-lg border bg-background px-6 text-sm font-medium hover:bg-muted"
          >
            Register Agent
          </a>
        </div>
      </div>
    </div>
  );
}
