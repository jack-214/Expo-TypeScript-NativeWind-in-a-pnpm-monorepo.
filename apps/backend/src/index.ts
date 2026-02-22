import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/api", (_req, res) => {
  res.status(200).json({ message: "Music backend is running" });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
