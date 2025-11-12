import { useEffect, useState } from "react";
import { fetchPeople, fetchSpecies } from "../api/swapi";

export function usePeople(initialUrl = "https://swapi.dev/api/people/") {
  const [url, setUrl] = useState(initialUrl);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    fetchPeople(url)
      .then(async (res) => {
        if (ignore) return;
        const enriched = await Promise.all(
          res.results.map(async (p) => {
            const speciesNames = p.species.length
              ? (await fetchSpecies(p.species)).map((s: any) => s.name)
              : ["Human"];
            return { ...p, speciesNames };
          })
        );
        setData({ ...res, results: enriched });
      })
      .catch((e) => setError(e.message || "Error fetching people"))
      .finally(() => setLoading(false));

    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error, setUrl };
}
