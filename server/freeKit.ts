import { existsSync } from "node:fs";
import path from "node:path";
import express, { type Express } from "express";

const downloadUrl = "/downloads/Elliott-Wonder-Curiosity-Kit.pdf";
const previews = ["cover", "archerfish", "pizza", "raisins"];

export function registerFreeKit(app: Express, staticPath: string) {
  const pdfPath = path.join(staticPath, downloadUrl);
  const { MAILERLITE_API_KEY: apiKey, MAILERLITE_FREE_KIT_GROUP_ID: groupId } = process.env;
  const ready = () => Boolean(apiKey && groupId && existsSync(pdfPath));

  app.get("/api/free-kit", (_req, res) => {
    res.set("Cache-Control", "no-store").json({
      ready: ready(),
      previews: previews.every(preview => existsSync(path.join(staticPath, "assets", "curiosity-kit", `${preview}.webp`))),
    });
  });

  app.get(downloadUrl, (_req, res) => {
    res.set("X-Robots-Tag", "noindex, nofollow");
    if (!existsSync(pdfPath)) {
      res.sendStatus(404);
      return;
    }
    res.download(pdfPath, "Elliott-Wonder-Curiosity-Kit.pdf");
  });

  app.post("/api/free-kit", express.json({ limit: "4kb" }), async (req, res) => {
    const { name, email, adultConsent } = req.body ?? {};
    if (adultConsent !== true || typeof email !== "string" ||
        email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        (name != null && (typeof name !== "string" || name.length > 100))) {
      res.sendStatus(400);
      return;
    }
    if (!ready()) {
      res.sendStatus(503);
      return;
    }

    try {
      const response = await fetch("https://connect.mailerlite.com/api/subscribers", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          groups: [groupId],
          ...(name?.trim() && { fields: { name: name.trim() } }),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) {
        console.error("MailerLite Free Kit signup returned", response.status);
        res.sendStatus(502);
        return;
      }
      res.sendStatus(204);
    } catch {
      res.sendStatus(502);
    }
  });
}
