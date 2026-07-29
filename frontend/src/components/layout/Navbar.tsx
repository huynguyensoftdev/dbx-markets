'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-xl font-bold">Mode AI Agents</Link>
          <Link href="/agents" className="text-sm text-muted-foreground hover:text-foreground">Explore</Link>
          <Link href="/register" className="text-sm text-muted-foreground hover:text-foreground">Register</Link>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? '🌞' : '🌙'}
          </Button>
          <ConnectButton />
        </div>
      </div>
    </nav>
  );
}
