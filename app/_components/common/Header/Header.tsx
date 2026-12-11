import Link from 'next/link';

import TeamCommandPalette from '@/components/common/TeamCommandPalette/TeamCommandPalette';
import ThemeToggle from '@/components/common/ThemeToggle/ThemeToggle';

export default function Header() {
  return (
    <header className='sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md'>
      <div className='mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:px-8'>
        <Link className='shrink-0 font-display text-xl font-bold uppercase tracking-wide' href='/'>
          NBA Everything
        </Link>
        <div className='flex flex-1 justify-end sm:justify-center'>
          <TeamCommandPalette />
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
