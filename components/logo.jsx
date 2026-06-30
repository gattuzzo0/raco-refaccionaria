import Link from 'next/link';
import { cn } from '@/lib/utils';

const LOGO_SRC = '/assets/logo.svg';

export default function Logo({ className = '', asLink = true }) {
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={LOGO_SRC} alt="RACO" className="h-9 w-auto" />
  );

  if (!asLink) {
    return <div className={cn('inline-flex items-center', className)}>{image}</div>;
  }

  return (
    <Link href="/" className={cn('inline-flex items-center', className)} aria-label="RACO inicio">
      {image}
    </Link>
  );
}
