import { Outlet } from '../data/naskenData';

export type StateFilter = 'All' | 'Kelantan' | 'Terengganu' | 'Pahang';

export function filterOutlets(
  outlets: Outlet[],
  stateFilter: StateFilter,
  searchQuery: string,
  rushOnly = false
): Outlet[] {
  const q = searchQuery.trim().toLowerCase();
  return outlets.filter((outlet) => {
    if (stateFilter !== 'All' && outlet.state !== stateFilter) {
      return false;
    }
    if (rushOnly && !outlet.hasNaskenRush) {
      return false;
    }
    if (q.length > 0) {
      const hay = `${outlet.name} ${outlet.district} ${outlet.state} ${outlet.address} ${outlet.highlight ?? ''}`.toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }
    return true;
  });
}
