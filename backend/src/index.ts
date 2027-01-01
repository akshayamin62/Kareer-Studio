import cors from "cors";
import express from "express";
import { z } from "zod";
import fs from "node:fs/promises";
import path from "node:path";

const enquirySchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  phone: z.string().max(40).optional(),
  service: z.string().min(1).max(80),
  message: z.string().min(1).max(5000),
});

const app = express();
const port = Number(process.env.PORT ?? 4000);
const dataDir = process.env.DATA_DIR ?? path.join(process.cwd(), "data");
const leadsFile = path.join(dataDir, "enquiries.jsonl");
const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";

app.use(
  cors({
    origin: webOrigin,
    methods: ["GET", "POST", "OPTIONS"],
  }),
);
app.use(express.json({ limit: "32kb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "kareer-studio-api" });
});

app.post("/api/enquiries", async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid enquiry payload" });
    return;
  }

  const record = {
    ...parsed.data,
    createdAt: new Date().toISOString(),
    id: crypto.randomUUID(),
  };

  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.appendFile(leadsFile, `${JSON.stringify(record)}\n`, "utf8");
    console.info("[enquiry]", record.service, record.email);
    res.status(201).json({ ok: true, id: record.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save enquiry" });
  }
});

app.listen(port, () => {
  console.info(`API listening on http://localhost:${port}`);
});