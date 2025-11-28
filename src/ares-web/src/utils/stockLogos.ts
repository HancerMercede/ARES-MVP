// Map stock symbols to company domains
const symbolToDomain: Record<string, string> = {
  AAPL: 'apple.com',
  GOOGL: 'google.com',
  MSFT: 'microsoft.com',
  TSLA: 'tesla.com',
  AMZN: 'amazon.com',
  NVDA: 'nvidia.com',
  META: 'meta.com',
  NFLX: 'netflix.com',
};

export function getStockLogo(symbol: string): string {
  const domain = symbolToDomain[symbol];
  if (domain) {
    // Use Logo.dev API with your key
    const apiKey = import.meta.env.VITE_LOGO_DEV_PUBLIC_KEY;
    return `https://img.logo.dev/${domain}?token=${apiKey}`;
  }
  // Fallback with company initials
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'%3E%3Crect width='128' height='128' fill='%2322c55e'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='48' fill='white' font-weight='bold'%3E${symbol.slice(0, 2)}%3C/text%3E%3C/svg%3E`;
}
