/** Extracts the number from texts such as "$29.99" or "Item total: $39.98". */
export function parsePrice(text: string): number {
  const match = text.match(/\$(\d+\.\d{2})/);
  if (!match) throw new Error(`No price found in "${text}"`);
  return Number(match[1]);
}
