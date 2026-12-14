const stores = new Map<string, Map<string, number[]>>();

// Basit bellek içi hız sınırı — aynı instance içinde geçerli, warm serverless
// çağrıları arasında "iyi niyetli" bir koruma katmanı olarak yeterli.
export function createRateLimiter(name: string, windowMs: number, max: number) {
  if (!stores.has(name)) stores.set(name, new Map());
  const hits = stores.get(name)!;
  return function check(key: string): boolean {
    const now = Date.now();
    const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
    list.push(now);
    hits.set(key, list);
    return list.length > max;
  };
}
