import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';
import { createJSONStorage, persist } from 'zustand/middleware';
import { NBASelectedMode } from '@/app/_types';

const MAX_RECENT_TEAMS = 6;

type NBAEverythingState = {
  activeTeamId?: number;
  recentTeamIds: number[];
  selectedMode: NBASelectedMode;
  setActiveTeamId: (teamId: number) => void;
  setSelectedMode: (selectedMode: NBASelectedMode) => void;
};

const useNBAEverythingStore = create<NBAEverythingState>()(
  persist(
    set => ({
      recentTeamIds: [],
      selectedMode: 'light',
      setActiveTeamId: teamId =>
        set(state => ({
          activeTeamId: teamId,
          recentTeamIds: [teamId, ...state.recentTeamIds.filter(id => id !== teamId)].slice(
            0,
            MAX_RECENT_TEAMS,
          ),
        })),
      setSelectedMode: selectedMode => set({ selectedMode }),
    }),
    {
      name: 'nba-everything',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

const useShallowNBAEverythingStore = <T>(selector: (state: NBAEverythingState) => T) =>
  useNBAEverythingStore(useShallow(selector));

export default useShallowNBAEverythingStore;
export { useNBAEverythingStore };
