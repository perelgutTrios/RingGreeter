import { describe, it, expect } from 'vitest';

// Minimal cosine similarity function (duplicate of backend implementation for unit isolation)
function cosineSim(a: Float32Array, b: Float32Array): number {
  let dot=0, na=0, nb=0;
  for (let i=0;i<a.length;i++) { dot += a[i]*b[i]; na += a[i]*a[i]; nb += b[i]*b[i]; }
  return dot / (Math.sqrt(na)*Math.sqrt(nb) + 1e-9);
}

describe('embeddings cosineSim', () => {
  it('returns 1.0 for identical vectors', () => {
    const v = new Float32Array([1,2,3]);
    expect(cosineSim(v, v)).toBeCloseTo(1.0, 6);
  });
  it('is symmetric and bounded', () => {
    const a = new Float32Array([0.1, 0.2, 0.3]);
    const b = new Float32Array([0.2, 0.1, 0.0]);
    const ab = cosineSim(a,b);
    const ba = cosineSim(b,a);
    expect(ab).toBeCloseTo(ba, 6);
    expect(ab).toBeLessThanOrEqual(1.0);
    expect(ab).toBeGreaterThanOrEqual(-1.0);
  });
});
