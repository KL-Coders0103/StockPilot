interface Props {
  amount: number;
  currencyCode?: string;
  fxRate?: number;
}

export default function MoneyDisplay({
  amount,
  currencyCode = 'INR',
  fxRate,
}: Props) {
  const symbol =
    currencyCode === 'INR'
      ? '₹'
      : currencyCode === 'USD'
      ? '$'
      : currencyCode === 'EUR'
      ? '€'
      : `${currencyCode} `;

  return (
    <span>
      {symbol}
      {Number(amount ?? 0).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
      {currencyCode !== 'INR' && fxRate && (
        <span className="text-xs text-gray-500 ml-1">(FX {fxRate})</span>
      )}
    </span>
  );
}