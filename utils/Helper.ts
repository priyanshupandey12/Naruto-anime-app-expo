export function toStringVal(val: unknown): string | null {
  if (!val) return null;
  if (typeof val === 'string') return val;
  if (Array.isArray(val)) return val.join(', ');
  if (typeof val === 'object')
    return Object.entries(val as Record<string, unknown>)
      .map(([k, v]) => `${k}: ${v}`)
      .join('  ·  ');
  return String(val);
}

export function getNatureColor(nature: string): string {
  if (nature.includes('Fire'))      return '#CC2200';
  if (nature.includes('Wind'))      return '#33AA55';
  if (nature.includes('Lightning')) return '#CCAA00';
  if (nature.includes('Earth'))     return '#885522';
  if (nature.includes('Water'))     return '#1155AA';
  if (nature.includes('Wood'))      return '#226622';
  if (nature.includes('Lava'))      return '#CC4400';
  if (nature.includes('Magnet'))    return '#887744';
  if (nature.includes('Yin'))       return '#553377';
  if (nature.includes('Yang'))      return '#AA8800';
  return '#555';
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}