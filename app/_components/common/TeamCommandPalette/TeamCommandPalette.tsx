'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Dialog,
  DialogBackdrop,
  DialogPanel,
} from '@headlessui/react';
import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';

import { useTeams } from '@/hooks';
import { TeamLogo } from '@/components/ui';
import { NBATeam } from '@/types';

export default function TeamCommandPalette() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { data: teams } = useTeams();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsOpen(open => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredTeams = useMemo(() => {
    const sorted = [...(teams ?? [])].sort((a, b) => a.full_name.localeCompare(b.full_name));
    const needle = query.trim().toLowerCase();
    if (!needle) return sorted;
    return sorted.filter(team =>
      [team.full_name, team.abbreviation, team.city].some(field =>
        field?.toLowerCase().includes(needle),
      ),
    );
  }, [query, teams]);

  const close = () => {
    setIsOpen(false);
    setQuery('');
  };

  const onSelect = (team: NBATeam | null) => {
    if (!team) return;
    close();
    router.push(`/team/${team.id}`);
  };

  return (
    <>
      <button
        aria-label='Search teams'
        className='flex h-9 w-9 items-center justify-center gap-2 rounded-lg border border-line bg-surface-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-fg sm:w-64 sm:justify-start sm:px-3'
        onClick={() => setIsOpen(true)}
        type='button'
      >
        <MagnifyingGlassIcon className='h-4 w-4' />
        <span className='hidden flex-1 text-left sm:inline'>Search teams</span>
        <kbd className='hidden rounded border border-line bg-surface px-1.5 font-sans text-[11px] sm:inline'>
          ⌘K
        </kbd>
      </button>

      <Dialog className='relative z-50' onClose={close} open={isOpen}>
        <DialogBackdrop
          className='fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity data-[closed]:opacity-0'
          transition
        />
        <div className='fixed inset-0 flex items-start justify-center p-4 pt-[12vh]'>
          <DialogPanel
            className='w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl transition data-[closed]:scale-95 data-[closed]:opacity-0'
            transition
          >
            <Combobox<NBATeam | null> onChange={onSelect} value={null}>
              <div className='flex items-center gap-3 border-b border-line px-4'>
                <MagnifyingGlassIcon className='h-5 w-5 text-muted' />
                <ComboboxInput
                  autoFocus
                  className='h-14 w-full bg-transparent text-base text-fg outline-none placeholder:text-muted'
                  onChange={event => setQuery(event.target.value)}
                  placeholder='Jump to a team…'
                />
              </div>
              <ComboboxOptions className='max-h-80 overflow-y-auto p-2' static>
                {filteredTeams.map(team => (
                  <ComboboxOption
                    key={team.id}
                    className='flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 data-[focus]:bg-surface-2'
                    value={team}
                  >
                    <TeamLogo size={28} team={team} />
                    <span className='flex-1 font-medium'>{team.full_name}</span>
                    <span className='text-xs text-muted'>
                      {team.conference} · {team.division}
                    </span>
                  </ComboboxOption>
                ))}
                {!filteredTeams.length && (
                  <p className='px-3 py-6 text-center text-sm text-muted'>
                    No teams match “{query}”
                  </p>
                )}
              </ComboboxOptions>
            </Combobox>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
