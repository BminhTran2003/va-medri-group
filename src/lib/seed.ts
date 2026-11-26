/** Băm chuỗi (FNV-1a 32-bit) — cùng chuỗi luôn ra cùng số. */
export function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/**
 * Bộ sinh số ngẫu nhiên có hạt giống (mulberry32), trả về số trong [0, 1).
 * Dùng cho hình minh hoạ: cùng một dự án luôn ra cùng một hình ở mọi lần build.
 */
export function rng(seed: string): () => number {
  let state = hashString(seed) || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
