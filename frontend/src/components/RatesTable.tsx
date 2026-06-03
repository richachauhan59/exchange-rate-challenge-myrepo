import { RatesResponse } from '../types';

interface RatesTableProps {
  data: RatesResponse;
}

/**
 * TODO (candidate): Implement this component.
 *
 * It receives rates data and should render a table showing
 * each currency code and its exchange rate.
 *
 * Think about:
 *  - How to format numbers (too many decimal places looks noisy)
 *  - Sorting (alphabetical? by rate?)
 *  - What to highlight or call out in the UI
 */
export function RatesTable({ data }: RatesTableProps) {
  // TODO
  const rows = Object.entries(data.rates)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([currency, rate]) => ({
    currency,
    rate,
  }));
  return (
    <div>
    <div style={{ marginBottom: '12px' }}>
      <div><strong>Base:</strong> {data.base}</div>
      <div>
        <strong>Updated:</strong>{' '}
        {new Date(data.updatedAt).toLocaleString()}
      </div>
    </div>

    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ textAlign: 'left', borderBottom: '1px solid #ccc' }}>
          <th style={{ padding: '8px' }}>Currency</th>
          <th style={{ padding: '8px' }}>Rate</th>
        </tr>
      </thead>

      <tbody>
        {rows.map(({ currency, rate }) => (
          <tr key={currency} style={{ borderBottom: '1px solid #eee' }}>
            <td style={{ padding: '8px' }}>{currency}</td>
            <td style={{ padding: '8px' }}>
              {rate.toFixed(2)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
    // <div>
    //   <p style={{ color: '#888' }}>[RatesTable] Not implemented yet</p>
    //   <pre style={{ fontSize: 12 }}>{JSON.stringify(data, null, 2)}</pre>
    // </div>
  );
}
