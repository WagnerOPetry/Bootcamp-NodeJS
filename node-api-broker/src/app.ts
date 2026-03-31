import express from "express";
import cors from "cors";
import notificationRoutes from "./presentation/routes/notificationRoutes";

const app = express();

app.use(cors()); // Permite requisições de qualquer origem em desenvolvimento

app.get("/", (_req, res) => {
  res.json({
    messagem: "node-api-broker funcionando",
  });  
});

app.get("/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
    });
});

app.use(notificationRoutes);

export default app;