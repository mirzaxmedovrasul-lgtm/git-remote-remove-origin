import express from "express";
import path from "path";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 5000;

const FILES_DIR = path.join(process.cwd(), "files");

app.get("/", (req, res) => {
  res.send("Clinic repo backend is running.");
});

app.get("/download/:code", (req, res) => {
  const code = req.params.code;
  const target = path.join(FILES_DIR, "file.pdf");
  if (!fs.existsSync(target)) {
    return res.status(404).send("Файл топилмади");
  }
  res.download(target, "file.pdf", (err) => {
    if (err) {
      console.error("Download error:", err);
      if (!res.headersSent) res.status(500).send("Server error");
    }
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
