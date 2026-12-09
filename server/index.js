import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT) || 3001;
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(currentDirectory, "..");
const buildDirectory = path.join(projectDirectory, "dist");

app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", service: "goldmate" });
});

app.post("/api/auth/login", (_request, response) => {
  response.status(501).json({
    message: "Sign-in is not connected yet. Account authentication will be added next.",
  });
});

app.use(express.static(buildDirectory));
app.get(/.*/, (_request, response) => {
  response.sendFile(path.join(buildDirectory, "index.html"), (error) => {
    if (error) {
      response.status(404).send("Build the React app first with npm run build.");
    }
  });
});

app.listen(port, () => {
  console.log(`GoldMate server listening on http://localhost:${port}`);
});
