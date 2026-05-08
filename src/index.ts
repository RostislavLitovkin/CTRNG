import "dotenv/config";
import express from "express";
import { OrbitportSDK } from "@spacecomputer-io/orbitport-sdk-ts";

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const sdk = new OrbitportSDK({
  config: {
    clientId: process.env.ORBITPORT_CLIENT_ID,
    clientSecret: process.env.ORBITPORT_CLIENT_SECRET,
  },
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/ctrng", async (_req, res) => {
  try {
    const result = await sdk.ctrng.random();
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({ error: message });
  }
});

app.get("/ctrng/ipfs", async (_req, res) => {
  try {
    const result = await sdk.ctrng.random({ src: "ipfs" });
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({ error: message });
  }
});

app.get("/ctrng/satellite", async (_req, res) => {
  if (!process.env.ORBITPORT_CLIENT_ID || !process.env.ORBITPORT_CLIENT_SECRET) {
    res.status(400).json({
      error: "ORBITPORT_CLIENT_ID and ORBITPORT_CLIENT_SECRET are required",
    });
    return;
  }

  try {
    const result = await sdk.ctrng.random();
    if (result.data.src === "ipfs") {
      res.status(503).json({
        error: "Orbitport API unavailable; IPFS fallback was returned",
      });
      return;
    }

    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(500).json({ error: message });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
