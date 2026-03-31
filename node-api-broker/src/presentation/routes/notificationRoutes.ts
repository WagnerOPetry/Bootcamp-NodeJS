import { Router, Request, Response } from "express";
import crypto from "crypto";
import { sseHub } from "../../realTime/sseHub";
 
const router = Router();
 
router.get("/events/avisos", (req: Request, res: Response) => {
  // CORS para a página cliente
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:8082");
  res.setHeader("Vary", "Origin");
 
  // Headers do SSE
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
 
  res.flushHeaders?.();
 
  const clientId = crypto.randomUUID();
 
  res.write(`event: connected\n`);
  res.write(
    `data: ${JSON.stringify({
      message: "Conectado ao canal de avisos",
      clientId,
    })}\n\n`
  );
 
  sseHub.addClient(clientId, res);
 
  req.on("close", () => {
    sseHub.removeClient(clientId);
    res.end();
  });
});
 
export default router;
 