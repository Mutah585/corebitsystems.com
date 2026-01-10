// src/lib/resolvers/resolveServiceItem.ts
type Override<T> = {
  [K in keyof T]?: T[K];
};

function isNonEmptyArray(value: unknown): value is unknown[] {
  return Array.isArray(value) && value.length > 0;
}

export function resolveServiceItem<T extends object>(
  cms: Override<T> | null,
  fallback: T
): T {
  if (!cms) return fallback;

  const result: T = { ...fallback };

  (Object.keys(cms) as (keyof T)[]).forEach((key) => {
    const value = cms[key];

    if (value === undefined) return;
    if (Array.isArray(value) && value.length === 0) return;

    result[key] = value as T[typeof key];
  });

  return result;
}