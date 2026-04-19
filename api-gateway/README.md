# API Gateway

This service acts as a single entry point for the Hotel Management System microservices.

## Base URL
- `http://localhost:8080`

## Route Mappings
- `GET/POST/PUT/DELETE /rooms` -> `http://localhost:3001`
- `GET/POST/PUT/DELETE /employees` -> `http://localhost:3002`
- `GET/POST/PUT/DELETE /restaurant` -> `http://localhost:3003`
- `GET/POST/PUT/DELETE /events` -> `http://localhost:3004`
- `GET/POST/PUT/DELETE /inventory` -> `http://localhost:3005`
- `GET/POST/PUT/DELETE /transportation` -> `http://localhost:3006`

## Swagger
The gateway itself does not expose Swagger. Swagger UI is available per microservice at `/api-docs`.

## Health / Discovery
- `GET /` returns JSON describing all gateway services and their URLs.

