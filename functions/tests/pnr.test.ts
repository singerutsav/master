import { describe, it, expect } from 'vitest';
import { getJourneyByPNR } from '../src/pnr';

describe('getJourneyByPNR', () => {
  it('returns mock journey for known PNR', () => {
    const res = getJourneyByPNR('1234567890');
    expect(res.trainNumber).toBe('12345');
  });
});
