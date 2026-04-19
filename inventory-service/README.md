# Inventory Service

Provides CRUD operations for inventory items and supports a `low-stock` query based on `quantity` vs `minimumStock`.

## Server
- Port: `3005`
- Base URL: `http://localhost:3005`

## Health Check
- `GET /` -> `{ service, status, port }`

## API Routes
- `GET /inventory` - list all inventory items
- `GET /inventory/low-stock` - list items where `quantity <= minimumStock`
- `GET /inventory/:id` - get inventory item by id
- `POST /inventory` - create inventory item
- `PUT /inventory/:id` - update inventory item
- `DELETE /inventory/:id` - delete inventory item

## Swagger
- Swagger UI: `http://localhost:3005/api-docs`

## MongoDB
- Database: `inventory-db`

