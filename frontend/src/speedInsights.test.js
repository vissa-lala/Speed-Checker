import { getResultInsights } from './speedInsights';

describe('getResultInsights', () => {
  test('gives targeted next steps when results show low throughput or unstable response', () => {
    const insights = getResultInsights({
      download: 12,
      upload: 2,
      ping: 140,
      jitter: 45,
    });

    expect(insights).toHaveLength(3);
    expect(insights[0].nextStep).toContain('Ethernet');
    expect(insights[1].nextStep).toContain('cloud backups');
    expect(insights[2].observation).toContain('140 ms');
  });

  test('keeps recommendations contextual for stronger readings', () => {
    const insights = getResultInsights({
      download: 120,
      upload: 20,
      ping: 25,
      jitter: 4,
    });

    expect(insights[0].observation).toContain('120 Mbps');
    expect(insights[1].nextStep).toContain('another device');
    expect(insights[2].nextStep).toContain('in-app connection indicator');
  });
});
