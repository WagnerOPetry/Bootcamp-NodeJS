import app from "./app";
import connectDatabase from "./config/database";
import { env } from './config/env';
import { seedUsers } from "./data/users";

const port = Number(env.port);

async function bootstrap() {
    await connectDatabase();
    // await seedUsers();

    app.listen(port, "0.0.0.0", () => {
        console.log(`${env.appName} rodando na porta ${port}`);
    });
}

bootstrap().catch(error => {
    console.log("Erro ao iniciar: " + error);
    process.exit(1);
});