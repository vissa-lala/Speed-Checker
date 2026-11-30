export function getResultInsights({ download, upload, ping, jitter }) {
  const insights = [];

  if (download < 25) {
    insights.push({
      title: 'Download capacity',
      observation: `This test measured ${download} Mbps download. Large downloads or several simultaneous video streams may take longer or need to reduce quality.`,
      nextStep:
        'Test again near the router with other downloads paused. If possible, compare with Ethernet and check whether other devices are using the connection.',
    });
  } else {
    insights.push({
      title: 'Download capacity',
      observation: `This test measured ${download} Mbps download. Whether that is enough depends on the number of people and devices sharing the connection.`,
      nextStep:
        'If a particular app still buffers, test on the device and in the room where you use it; WiFi coverage and the app’s own server can affect the experience.',
    });
  }

  if (upload < 5) {
    insights.push({
      title: 'Upload capacity',
      observation: `This test measured ${upload} Mbps upload. Large file transfers and simultaneous video calls may be affected, especially while other devices are uploading.`,
      nextStep:
        'Pause cloud backups and file uploads, then test again. If calls remain unstable, compare over Ethernet and ask your provider what upload rate your plan supports.',
    });
  } else {
    insights.push({
      title: 'Upload capacity',
      observation: `This test measured ${upload} Mbps upload. The result is a snapshot and can change when other devices send data.`,
      nextStep:
        'For a call or upload problem, repeat the test while that activity is affected and check whether another device is backing up or sending files.',
    });
  }

  if (ping > 100 || jitter > 30) {
    insights.push({
      title: 'Response consistency',
      observation: `Ping was ${ping} ms and jitter was ${jitter} ms. Higher delay or variation can make live calls and online games feel less responsive.`,
      nextStep:
        'Try Ethernet or move closer to the router, pause other network activity, and compare another test time. A browser test cannot identify which network segment caused the delay.',
    });
  } else {
    insights.push({
      title: 'Response consistency',
      observation: `Ping was ${ping} ms and jitter was ${jitter} ms in this test. These readings describe responsiveness during this test, not every route or app.`,
      nextStep:
        'If a game or call still feels delayed, check its in-app connection indicator and server region; the route to that service may differ from this test.',
    });
  }

  return insights;
}
