
export function extractDuplicateFieldNames(meta: unknown): string[] {
  const m = meta as Record<string, unknown> | undefined;
  if (!m) return [];

  const standardTarget = m.target;
  if (Array.isArray(standardTarget)) return standardTarget.map(String);
  if (typeof standardTarget === "string") return [standardTarget];

  const driverError = m.driverAdapterError as Record<string, unknown> | undefined;
  const cause = driverError?.cause as Record<string, unknown> | undefined;
  const constraint = cause?.constraint as Record<string, unknown> | undefined;
  const fields = constraint?.fields;
  if (Array.isArray(fields)) return fields.map(String);

  return [];
}