import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Mode AI Agent Hub</p>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <Link href="/agents" className="hover:text-foreground">Explore</Link>
          <Link href="/register" className="hover:text-foreground">Register</Link>
        </div>
      </div>
    </footer>
  );
}
