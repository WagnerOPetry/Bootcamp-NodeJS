import dotenv from 'dotenv';
import { EnvProperties } from '../common/enums/EnvProperties';

dotenv.config();

function required(name: string) {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Variável de ambiente não encontrada: ${name}`);
    }

    return value;
}

export const env = {
    port: process.env.PORT || "3001",
    appName: process.env.APP_NAME || "node-app",
    jwtAccessSecret: required(EnvProperties.JWT_ACCESS_SECRET),
    jwtRefreshSecret: required(EnvProperties.JWT_REFRESH_SECRET),
    jwtIssuer: required(EnvProperties.JWT_ISSUER),
    jwtAudience: required(EnvProperties.JWT_AUDIENCE),
    mongoUri: required(EnvProperties.MONGO_URI)
}