import Link from 'next/link';

const footerLinks = [
  { href: '/guide', label: 'Guide' },
  { href: 'https://github.com/anomalyco/mode', label: 'GitHub' },
  { href: 'https://docs.erc8004.dev', label: 'Docs' },
  { href: 'https://mode.network', label: 'Mode Network' },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container mx-auto flex flex-col sm:flex-row h-auto sm:h-16 items-center justify-between gap-4 px-4 py-4 sm:py-0 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <p className="text-muted-foreground/60">&copy; {new Date().getFullYear()} DBX Markets</p>
          <span className="hidden sm:inline">&middot;</span>
          <span className="text-xs bg-muted px-2 py-0.5 rounded-full">Built with ERC-8004</span>
        </div>
        <div className="flex items-center gap-4">
          {footerLinks.map((link) => {
            const isExternal = link.href.startsWith('http');
            return (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-foreground transition-colors"
                {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
