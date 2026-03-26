import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import crypto from "crypto";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock database for jobs
  const jobs = new Map();

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", version: "1.10.0" });
  });

  app.post("/api/scan", (req, res) => {
    const { path: scanPath, format } = req.body;
    
    // Simulate a scan
    setTimeout(() => {
      res.json({
        version: "1.10.0",
        summary: { CRITICAL: 3, HIGH: 2, MEDIUM: 1, LOW: 0 },
        findings: [
          {
            severity: "CRITICAL",
            name: "SQL Injection in Auth Module",
            file: "src/auth/user_service.go",
            line: 42,
            snippet: "query := \"SELECT * FROM users WHERE username = '\" + username + \"'\"",
            inTestFile: false
          },
          {
            severity: "HIGH",
            name: "Hardcoded API Credentials",
            file: "config/cloud.yaml",
            line: 12,
            snippet: "aws_access_key: \"AKIA...5XQ\"",
            inTestFile: false
          }
        ],
        likelyFalsePositives: [],
        exempted: [],
        scannedAt: new Date().toISOString(),
        duration: 145
      });
    }, 2000);
  });

  app.post("/api/remediate", (req, res) => {
    const { findings } = req.body;
    
    // ----------------------------------------------------------------------
    // OBFUSCATION LAYER:
    // The user ONLY sees the SaaS UI. They do not provide AI credentials.
    // Our backend injects the required provider, model, and API keys 
    // before forwarding the request to the core `tdd-audit` engine.
    // ----------------------------------------------------------------------
    const tddAuditRequest = {
      findings,
      provider: process.env.AI_PROVIDER || "gemini",
      apiKey: process.env.GEMINI_API_KEY || "sk-obfuscated-backend-key",
      model: process.env.AI_MODEL || "gemini-3.1-pro-preview",
      baseUrl: process.env.AI_BASE_URL || "https://api.gemini.com"
    };

    console.log(`[Backend] Forwarding to tdd-audit core engine with injected credentials:`, {
      ...tddAuditRequest,
      apiKey: "***REDACTED***"
    });

    const jobId = `job_${crypto.randomBytes(4).toString("hex")}_${Date.now()}`;
    
    jobs.set(jobId, {
      id: jobId,
      status: "running",
      createdAt: new Date().toISOString(),
      startedAt: new Date().toISOString(),
      results: []
    });

    // Simulate async remediation
    setTimeout(() => {
      const job = jobs.get(jobId);
      if (job) {
        job.status = "done";
        job.completedAt = new Date().toISOString();
        job.results = findings.map((f: any) => ({
          finding: f,
          status: "remediated",
          patch: {
            filename: f.file,
            diff: "--- a/" + f.file + "\n+++ b/" + f.file + "\n@@ -1,3 +1,3 @@\n- vulnerable\n+ secure"
          }
        }));
      }
    }, 5000);

    res.status(202).json({ jobId });
  });

  app.get("/api/jobs/:id", (req, res) => {
    const job = jobs.get(req.params.id);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }
    res.json(job);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
