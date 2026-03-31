import express from 'express';
import cors from 'cors';
import authRoutes from './presentation/routes/authRoutes';
import protectedRoutes from './presentation/routes/protectedRoutes';
import authUserRoutes from './presentation/routes/authUserRoutes';
import cookieParser from 'cookie-parser';
import errorHandler from './presentation/middlewares/errorHandler';

const app = express();


// Config
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: 'http://localhost:8082', // Apenas seu frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.get("/", (_req, res) => {
  res.json({ mensagem: "API JWT funcionando!!" });
});

// Rotas da API
app.use(authRoutes);
app.use(protectedRoutes);
app.use(authUserRoutes);

// Erros
app.use(errorHandler);

export default app;