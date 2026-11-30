# Speed Pings Frontend

The app is a React single-page application. Speed tests run in the browser with Cloudflare's speed
test library. Approximate public IP, location, and ISP details are requested directly from the free
`ipwho.is` API and are not required for speed testing.

## Development

```powershell
npm install
npm start
```

## Test and build

```powershell
npm test -- --watchAll=false
npm run build
```

`ipwho.is` allows up to 1,000 browser-originated CORS requests per day per website domain on its
free endpoint. The app caches successful results in the current tab for 15 minutes; the connection
details may be unavailable if the service is unreachable or its daily limit is reached.
