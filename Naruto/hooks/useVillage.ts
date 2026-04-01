import { useEffect, useState } from "react";
import { Village, VillageApiResponse } from "../../types/Village";
import { API_BASE_URL } from "../../config/constant";


export function useVillages() {
  const [data, setData] = useState<Village[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_BASE_URL}/villages?page=1&limit=100`, {
      signal: controller.signal,
    })
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<VillageApiResponse>;
      })
      .then(json => setData(json.villages))
      .catch(e => {
        if (e.name !== 'AbortError') {
          setError(e.message ?? 'Failed to load villages');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return { villages: data, loading, error };
}