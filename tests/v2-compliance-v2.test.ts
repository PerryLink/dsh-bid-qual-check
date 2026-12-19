import { describe, it, expect } from 'vitest';
import { runBidQualCheckV2 } from '../src/v2-compliance-v2.js';

describe('dsh-bid-qual-check v2 compliance', () => {
  it('blocks sanctioned bidder deterministically', () => {
    const res = runBidQualCheckV2(
      { docId: 'Q-1', text: 'Bidder profile', fields: { onDishonestList: true } },
      undefined,
      { asOfDate: '2026-06-01' },
    );
    expect(res.passedDeterministicGate).toBe(false);
    expect(res.deterministicFindings[0]?.source).toBe('deterministic_rule');
  });
});
