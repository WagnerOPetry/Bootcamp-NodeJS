## Criação da rede
podman network create my-net

## Build das imagens
### node-api-oop (api)
podman build -t node-api-oop .

## node-api-jwt (auth)
podman build -t node-api-jwt .

## Rodando os containers
## MongoDB
`podman run -d --name mongodb --net my-net -v mongodb_data:/data/db -e MONGO_INITDB_ROOT_USERNAME=admin -e MONGO_INITDB_ROOT_PASSWORD=admin123 docker.io/mongo:latest`

### node-app
`podman run -d --name node-app --net my-net -p 3000:3000 -e PORT=3000 -e MONGO_DB_USER=admin -e MONGO_DB_PASSWORD=admin123 -e MONGO_DB_HOST=mongodb -e MONGO_DB_PORT=27017 -e MONGO_DB_NAME=node_api_oop localhost/node-api-oop:latest`

### node-jwt
`podman run -d --name node-jwt --net my-net -p 3001:3001 -e PORT=3001 -e JWT_ACCESS_SECRET=secreta -e JWT_REFRESH_SECRET=refresh -e JWT_ISSUER=node-api-oop -e JWT_AUDIENCE=node-api-oop-client -e MONGO_URI="mongodb://admin:admin123@mongodb:27017/node_api_oop?authSource=admin" localhost/node-api-jwt:latest`

## Limpeza
podman stop node-app mongodb node-jwt
podman rm -f node-app mongodb node-jwt
podman pod rm -f my-api-pod node-jwt