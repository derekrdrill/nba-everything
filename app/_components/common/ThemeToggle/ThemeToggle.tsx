'use client';
import classNames from 'classnames';
import { useSyncExternalStore } from 'react';
import { MoonIcon, SunIcon } from '@heroicons/react/20/solid';

import { useNBAEverythingStore } from '@/store';
import { SegmentedControl } from '@/components/ui';
import TeamIcon from '@/components/common/TeamIcon/TeamIcon';
import { startThemeTransition } from '@/components/common/ThemeController/ThemeController';
import { NBASelectedMode } from '@/types';

const subscribe = () => () => {};

export default function ThemeToggle() {
  const { selectedMode, setSelectedMode } = useNBAEverythingStore();
  // The persisted mode only exists on the client, so hold off showing a selection until hydrated.
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <div className={classNames('transition-opacity duration-300', { 'opacity-0': !isHydrated })}>
      <SegmentedControl<NBASelectedMode>
        ariaLabel='Theme'
        onChange={mode => startThemeTransition(() => setSelectedMode(mode))}
        options={[
          { value: 'light', label: <SunIcon className='h-4 w-4' />, title: 'Light' },
          { value: 'dark', label: <MoonIcon className='h-4 w-4' />, title: 'Dark' },
          { value: 'team', label: <TeamIcon fill='currentColor' />, title: 'Team colors' },
        ]}
        size='sm'
        value={isHydrated ? selectedMode : 'light'}
      />
    </div>
  );
}
