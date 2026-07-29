import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { FileSearch } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-center">
        <FileSearch className="h-12 w-12 text-muted-foreground" />
        <h2 className="text-2xl font-semibold text-foreground">Page not found</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className={buttonVariants({ variant: 'cyber' })}>Go home</Link>
      </div>
    </div>
  );
}
