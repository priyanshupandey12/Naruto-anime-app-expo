import { API_BASE_URL } from '../../config/constant';

import { useState, useEffect } from 'react';
import { Clan, ClanApiResponse } from '../../types/Clan';

export function useClans() {
  const [data, setData] = useState<Clan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetch(`${API_BASE_URL}/clans?page=1&limit=100`)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<ClanApiResponse>;
      })
      .then(json => {
        if (!isMounted) return;

        const sorted = [...json.clans].sort(
          (a, b) => b.characters.length - a.characters.length
        );

        setData(sorted);
      })
      .catch(e => {
        if (!isMounted) return;
        setError(e.message ?? 'Failed to load clans');
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { clans: data, loading, error };
}