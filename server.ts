import express from "express";
import http from "http";
import cors from "cors";

const app = express();
const server = http.createServer(app);
const PORT = 3000;

app.use(cors());
app.use(express.json());

let memoryAssignments: any[] = [];

app.get("/api/assignments", (req, res) => {
  res.json({ success: true, count: memoryAssignments.length, data: memoryAssignments });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Full-Stack Express VedaAI App skeleton running");
});
