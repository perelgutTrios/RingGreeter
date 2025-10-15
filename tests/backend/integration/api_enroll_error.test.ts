import { describe, it, expect } from 'vitest';
import axios from 'axios';
const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';

describe('POST /enroll', () => {
  it('400 when name missing', async () => {
    try {
      await axios.post(`${BASE_URL}/enroll`, {});
      throw new Error('should have failed');
    } catch (err: any) {
      expect(err.response.status).toBe(400);
    }
  });
});
