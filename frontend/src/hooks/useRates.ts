import { useState, useEffect } from 'react';
import { getRates } from '../api/ratesApi';
import { RatesResponse, AsyncState } from '../types';

export function useRates(base: string): AsyncState<RatesResponse> {
  const [state, setState] = useState<AsyncState<RatesResponse>>({
    status: 'idle',
  });

  useEffect(() => {
    if (!base) return;

    const controller = new AbortController();

    async function fetchRates() {
      setState({ status: 'loading' });

      try {
        const data = await getRates(base);
        setState({ status: 'success', data });
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Something went wrong';

        setState({ status: 'error', message });
      }
    }

    fetchRates();

    return () => {
      controller.abort();
    };
  }, [base]);

  return state;
}