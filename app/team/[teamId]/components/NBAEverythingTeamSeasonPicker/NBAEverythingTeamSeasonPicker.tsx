'use client';
import classNames from 'classnames';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';

import { useSeasons } from '@/hooks';

type NBAEverythingTeamSeasonPickerProps = {
  className?: string;
  onChange: (season: number) => void;
  season?: number;
};

export default function NBAEverythingTeamSeasonPicker({
  className,
  onChange,
  season,
}: NBAEverythingTeamSeasonPickerProps) {
  const { data: seasons, isPending } = useSeasons();
  const selected = seasons?.find(option => Number(option.value) === season);

  return (
    <Listbox
      disabled={isPending}
      onChange={value => onChange(Number(value))}
      value={String(season)}
    >
      <ListboxButton
        className={classNames(
          'flex h-9 w-fit min-w-36 shrink-0 self-start items-center md:self-end justify-between gap-2 rounded-lg px-3 text-sm font-semibold backdrop-blur transition',
          'bg-white/15 text-current ring-1 ring-inset ring-white/25 hover:bg-white/25 disabled:opacity-60',
          className,
        )}
      >
        <span className='tabular'>{selected?.label ?? (isPending ? 'Loading…' : 'Season')}</span>
        <ChevronUpDownIcon className='h-4 w-4 opacity-70' />
      </ListboxButton>
      <ListboxOptions
        anchor='bottom end'
        className='z-50 mt-1 max-h-72 w-40 overflow-auto rounded-xl border border-line bg-surface p-1 text-fg shadow-xl outline-none [--anchor-gap:4px]'
      >
        {seasons?.map(option => (
          <ListboxOption
            key={option.value}
            className='tabular flex cursor-pointer items-center justify-between rounded-lg px-3 py-1.5 text-sm data-[focus]:bg-surface-2 data-[selected]:font-semibold'
            value={option.value}
          >
            {option.label}
            {option.value === String(season) && <CheckIcon className='h-4 w-4 text-accent' />}
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  );
}
