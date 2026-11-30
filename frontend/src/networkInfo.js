export function toNetworkInfo(data) {
  if (!data || data.success !== true) {
    throw new Error(data?.message || 'Network information service returned an error.');
  }

  const connection = data.connection || {};
  const location = [data.city, data.country].filter(Boolean).join(', ');
  const asn = connection.asn ? `AS${connection.asn}` : '';

  return {
    isp: connection.isp || connection.org || asn || 'Unable to detect',
    location: location || 'Unable to detect',
    ip: data.ip || 'Unable to detect',
  };
}
