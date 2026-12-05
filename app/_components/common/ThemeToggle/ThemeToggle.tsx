'use client';
import { MoonIcon, SunIcon } from '@heroicons/react/20/solid';

import { useNBAEverythingStore } from '@/store';
import { SegmentedControl } from '@/components/ui';
import TeamIcon from '@/components/common/TeamIcon/TeamIcon';
import { NBASelectedMode } from '@/types';

export default function ThemeToggle() {
  const { selectedMode, setSelectedMode } = useNBAEverythingStore();

  return (
    <SegmentedControl<NBASelectedMode>
      ariaLabel='Theme'
      onChange={setSelectedMode}
      options={[
        { value: 'light', label: <SunIcon className='h-4 w-4' />, title: 'Light' },
        { value: 'dark', label: <MoonIcon className='h-4 w-4' />, title: 'Dark' },
        { value: 'team', label: <TeamIcon fill='currentColor' />, title: 'Team colors' },
      ]}
      size='sm'
      value={selectedMode}
    />
  );
}
