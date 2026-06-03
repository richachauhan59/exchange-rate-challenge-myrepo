import { RatesResponse, ConversionResult } from '../types';

const BASE = '/api/rates';

/**
 * TODO (candidate): Implement these API functions.
 *
 * They should call your backend routes and return typed responses.
 * Handle non-OK HTTP responses by throwing a descriptive Error.
 *
 * All three functions are called from hooks — you don't need to manage
 * loading or error state here, just fetch and return/throw.
 */

export async function getRates(base: string): Promise<RatesResponse> {
  // TODO: GET /api/rates?base={base}
  const res = await fetch(`/api/rates?base=${base}`);

  if (!res.ok) {
    throw new Error('Failed to fetch rates');
  }

  return res.json();
  // throw new Error('Not implemented');
}

export async function convertCurrency(
  from: string,
  to: string,
  amount: number
): Promise<ConversionResult> {
  // TODO: GET /api/rates/convert?from={from}&to={to}&amount={amount}
  throw new Error('Not implemented');
}

export async function getWatchlistRates(
  currencies: string[]
): Promise<RatesResponse> {
  // TODO: POST /api/rates/watchlist with body { currencies }
  throw new Error('Not implemented');
}
