# Speed Pings

Speed Pings is a React internet speed test that measures download speed, upload speed, ping, and
jitter in the visitor's browser using Cloudflare's speed test library.

## Run locally

```powershell
cd frontend
npm install
npm start
```

The development server runs at `http://localhost:3000`.

## Build and test

```powershell
cd frontend
npm test -- --watchAll=false
npm run build
```

## Connection details

The dashboard uses the free `ipwho.is` API to look up the visitor's public IP address, approximate
location, and ISP/network. The request runs in the browser; no backend or API key is required.
Successful results are cached in the current browser tab for 15 minutes. The free CORS endpoint
allows up to 1,000 requests per day per website domain and does not include an uptime guarantee, so
network details may be unavailable if the service blocks the request or reaches its limit. The
speed test itself works independently.

See the [Privacy Policy](./frontend/src/pages/PrivacyPolicy.js) for details about this lookup.
