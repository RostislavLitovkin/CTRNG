# cTRNG Express Server

Base Express + TypeScript server that uses the Orbitport SDK to fetch cTRNG values.

## Setup

1) Install dependencies:

```bash
yarn install
```

2) Create a .env file (keep it out of source control) and add your credentials:

```bash
ORBITPORT_CLIENT_ID=your-client-id
ORBITPORT_CLIENT_SECRET=your-client-secret
PORT=3000
```

3) Start the dev server:

```bash
yarn dev
```

## Endpoints

- `GET /health` - basic health check
- `GET /ctrng` - SDK cTRNG with API + IPFS fallback
- `GET /ctrng/ipfs` - force IPFS beacon
- `GET /ctrng/satellite` - API only; fails if IPFS fallback is returned

## Notes

- If `ORBITPORT_CLIENT_ID` and `ORBITPORT_CLIENT_SECRET` are not set, the SDK reads cTRNG values from the public IPFS beacon.
- KMS operations always require credentials.
