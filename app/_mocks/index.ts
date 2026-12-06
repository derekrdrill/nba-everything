import { QueryKey } from '@tanstack/react-query';

import { NBATeam } from '@/types';

const mockLakers: NBATeam = {
  id: 14,
  conference: 'West',
  division: 'Pacific',
  city: 'Los Angeles',
  name: 'Lakers',
  full_name: 'Los Angeles Lakers',
  abbreviation: 'LAL',
  coach: 'JJ Redick',
  colors: { primary: '31006F', secondary: 'FDB927', tertiary: '000000', quaternary: '' },
  logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Los_Angeles_Lakers_logo.svg',
  stadium: {
    name: 'Crypto.com Arena',
    address: '1111 S. Figueroa St.',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90015',
    country: 'USA',
    capacity: '18997',
    geoLat: '34.043056',
    geoLong: '-118.267222',
  },
};

const mockTrailBlazers: NBATeam = {
  id: 25,
  conference: 'West',
  division: 'Northwest',
  city: 'Portland',
  name: 'Trail Blazers',
  full_name: 'Portland Trail Blazers',
  abbreviation: 'POR',
  coach: 'Micah Nori',
  colors: { primary: '000000', secondary: 'E03A3E', tertiary: 'FFFFFF', quaternary: '' },
  logo: 'https://upload.wikimedia.org/wikipedia/en/2/21/Portland_Trail_Blazers_logo.svg',
  stadium: {
    name: 'Moda Center',
    address: '1 N Center Court St',
    city: 'Portland',
    state: 'OR',
    zip: '97227',
    country: 'USA',
    capacity: '19393',
    geoLat: '45.531667',
    geoLong: '-122.666667',
  },
};

const mockCeltics: NBATeam = {
  id: 2,
  conference: 'East',
  division: 'Atlantic',
  city: 'Boston',
  name: 'Celtics',
  full_name: 'Boston Celtics',
  abbreviation: 'BOS',
  coach: 'Joe Mazzulla',
  colors: { primary: '007A33', secondary: 'BA9653', tertiary: '963821', quaternary: '' },
  logo: 'https://upload.wikimedia.org/wikipedia/en/8/8f/Boston_Celtics.svg',
  stadium: {
    name: 'TD Garden',
    address: '100 Legends Way',
    city: 'Boston',
    state: 'MA',
    zip: '02114',
    country: 'USA',
    capacity: '19156',
    geoLat: '42.366303',
    geoLong: '-71.062228',
  },
};

const mockTeams: NBATeam[] = [mockLakers, mockTrailBlazers, mockCeltics];

/** `useTeams` cache entry for the Storybook `queryClient.data` parameter. */
const mockTeamsQueryData: [QueryKey, NBATeam[]] = [['teams'], mockTeams];

export { mockCeltics, mockLakers, mockTeams, mockTeamsQueryData, mockTrailBlazers };
