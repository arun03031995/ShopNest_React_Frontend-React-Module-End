import { useCallback, useEffect, useState } from 'react';
import { friendlyError } from '../api/client';

/**
 * Runs an async fetcher inside useEffect and tracks loading / error / data.
 * `retry()` re-runs the request (used by the error message's "Try again" button).
 */
export default function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(fetcher, deps);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    run()
      .then((result) => {
        if (ignore) return;
        if (result === '' || result == null) {
          // fakestoreapi returns an empty body for unknown ids
          setError("We couldn't find what you were looking for.");
          setData(null);
        } else {
          setData(result);
        }
      })
      .catch((err) => {
        if (!ignore) setError(friendlyError(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [run, attempt]);

  const retry = () => setAttempt((n) => n + 1);
  return { data, loading, error, retry };
}
