# Transportation Service

Provides CRUD operations for vehicles and supports a route for retrieving only available vehicles.

## Server
- Port: `3006`
- Base URL: `http://localhost:3006`

## Health Check
- `GET /` -> `{ service, status, port }`

## API Routes
- `GET /transportation` - list all vehicles
- `GET /transportation/available` - list available vehicles
- `GET /transportation/:id` - get vehicle by id
- `POST /transportation` - create vehicle
- `PUT /transportation/:id` - update vehicle
- `DELETE /transportation/:id` - delete vehicle

## Swagger
- Swagger UI: `http://localhost:3006/api-docs`

## MongoDB
- Database: `transportation-db`

