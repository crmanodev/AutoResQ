export function calculateProfileCompletion(values: Record<string, unknown>, requiredFields: string[]): number {
  if (requiredFields.length === 0) return 0;
  const completed = requiredFields.filter((field) => {
    const value = values[field];
    return typeof value === "string" ? value.trim().length > 0 : Boolean(value);
  }).length;
  return Math.round((completed / requiredFields.length) * 100);
}
