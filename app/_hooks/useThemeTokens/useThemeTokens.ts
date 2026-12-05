import { useMemo } from 'react';

import { useNBAEverythingStore } from '@/store';
import { getThemeTokens } from '@/helpers';
import { useTeam } from '@/hooks';

function useThemeTokens() {
  const { activeTeamId, selectedMode } = useNBAEverythingStore();
  const { team, isPending } = useTeam(activeTeamId);
  const isTeamPending = selectedMode === 'team' && !!activeTeamId && isPending;

  return useMemo(
    () => ({
      isTeamPending,
      mode: selectedMode,
      team,
      tokens: getThemeTokens({ mode: selectedMode, team }),
    }),
    [isTeamPending, selectedMode, team],
  );
}

export default useThemeTokens;
