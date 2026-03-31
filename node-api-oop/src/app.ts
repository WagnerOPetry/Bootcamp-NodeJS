// Importa o Express
import express from "express";

// Importa Helmet para headers de segurança
import helmet from "helmet";

// Importa CORS
import cors from "cors";

// Importa limitador de requisições
import rateLimit from "express-rate-limit";

// Importa as rotas de usuário
import usuarioRoutes from "./presentation/routes/UsuarioRoutes";

// Importa rotas de cliente
import clienteRoutes from "./presentation/routes/ClienteRoutes";

// Importa rotas de shows e ingressos
import showRoutes from "./presentation/routes/ShowRoutes";

//Importa Rotas de Produto
import produtoRoutes from "./presentation/routes/ProdutoRoutes";

//Importa Rotas de User
import userRoutes from "./presentation/routes/UserRoutes";

import dashboardProdutoRoutes from "./presentation/routes/DashboardProdutoRoutes";

//Importar Kafka Producer
import avisoMessageRoutes  from "./presentation/routes/avisoMessageRoutes";

// Importa o middleware global de erro
import { errorHandler } from "./presentation/middlewares/errorHandler";

// Cria a aplicação Express
const app = express();

// Ativa headers de segurança
app.use(helmet());

// Configura CORS
app.use(cors());

// Faz o Express entender JSON
app.use(express.json({ limit: "10kb" }));

// Limita a quantidade de requisições por janela de tempo
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
  })
);

// Rota simples de health check
app.get("/", (req, res) => {
  res.json({ mensagem: "API funcionando com Node.js, TypeScript, OO e AppSec" });
});

// Registra as rotas da aplicação
app.use(usuarioRoutes);
app.use(clienteRoutes);
app.use(produtoRoutes);
app.use(showRoutes);
app.use(userRoutes);
app.use(dashboardProdutoRoutes);
app.use(avisoMessageRoutes); 


// Middleware de erro deve ficar no final
app.use(errorHandler);

// Exporta a aplicação
export default app;