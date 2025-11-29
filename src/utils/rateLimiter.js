export const increment = (store, key, windowMs) => {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now - entry.timestamp > windowMs) {
    store.set(key, { count: 1, timestamp: now });
    return 1;
  }

  entry.count++;
  return entry.count;
}