import { describe, it, expect } from 'vitest';
import axios from 'axios';
const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';

describe('GET /health', () => {
  it('returns ok:true', async () => {
    const res = await axios.get(`${BASE_URL}/health`);
    expect(res.status).toBe(200);
    expect(res.data.ok).toBe(true);
  });
});
