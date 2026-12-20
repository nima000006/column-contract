export type Column = { id: string; label: string; field: string };
export function validate(rows: Column[]) {
  return rows.length > 0 && rows.every(r => r.id.trim() === r.id && r.id && r.label.trim() && r.field.trim()) && new Set(rows.map(r => r.id)).size === rows.length;
}
export function compare(a: Column[], b: Column[]) {
  const match = new Map(b.map(c => [c.id, c]));
  const known = new Set(a.map(c => c.id));
  const differences = a.flatMap(c => {
    const d = match.get(c.id);
    return !d ? [c.id + ': missing in B'] : d.field !== c.field ? [c.id + ': ' + c.field + ' → ' + d.field] : [];
  }).concat(b.filter(c => !known.has(c.id)).map(c => c.id + ': only in B'));
  return { differences, sameOrder: a.map(c=>c.id).join('\u0000') === b.map(c=>c.id).join('\u0000') };
}
export function exportTS(a: Column[], b: Column[]) {
  return 'export const tableA = ' + JSON.stringify(a, null, 2) + ' as const;\n\nexport const tableB = ' + JSON.stringify(b, null, 2) + ' as const;\n';
}
