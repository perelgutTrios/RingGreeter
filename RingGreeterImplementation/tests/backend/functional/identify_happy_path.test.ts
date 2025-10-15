import { describe, it, expect } from 'vitest';
import axios from 'axios';

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';

describe('Happy path: simulate event and receive match/no-match', () => {
  it('responds with JSON and expected fields', async () => {
    const res = await axios.post(`${BASE_URL}/simulate-event`);
    expect(res.status).toBe(200);
    expect(typeof res.data.matched).toBe('boolean');
    // name can be null if unknown
    expect('name' in res.data).toBe(true);
    expect('score' in res.data).toBe(true);
  });
});
