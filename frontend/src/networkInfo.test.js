import { toNetworkInfo } from './networkInfo';

test('maps ipwho.is network and location details for the dashboard', () => {
  expect(
    toNetworkInfo({
      success: true,
      ip: '203.0.113.10',
      city: 'Example City',
      country: 'Example Country',
      connection: {
        isp: 'Example ISP',
        org: 'Example Organization',
        asn: 64500,
      },
    })
  ).toEqual({
    isp: 'Example ISP',
    location: 'Example City, Example Country',
    ip: '203.0.113.10',
  });
});

test('uses available connection fields and handles missing location data', () => {
  expect(
    toNetworkInfo({
      success: true,
      connection: { asn: 64500 },
    })
  ).toEqual({
    isp: 'AS64500',
    location: 'Unable to detect',
    ip: 'Unable to detect',
  });
});

test('surfaces provider lookup errors', () => {
  expect(() => toNetworkInfo({ success: false, message: 'Rate limited' })).toThrow(
    'Rate limited'
  );
});
