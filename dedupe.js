export function dedupe(labels) {
  const unique = new Set(labels);
  for (const label of labels) unique.add(label);
  return [...unique];
}
