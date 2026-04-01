import { useEffect, useState } from 'react';
import { getCharacters } from '../../api/naruto';
import { Character } from '../../types/Character';

export function useCharacters(page = 1) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getCharacters(page, 20, controller.signal)
      .then((data) => setCharacters(data.characters))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError('Failed to load characters');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [page]);

  return { characters, loading, error };
}