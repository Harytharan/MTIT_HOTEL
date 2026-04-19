# Restaurant Service

Provides CRUD operations for restaurant menu items and supports filtering by category.

## Server
- Port: `3003`
- Base URL: `http://localhost:3003`

## Health Check
- `GET /` -> `{ service, status, port }`

## API Routes
- `GET /restaurant` - list all menu items
- `GET /restaurant/category/:cat` - list menu items by category
- `GET /restaurant/:id` - get menu item by id
- `POST /restaurant` - create menu item
- `PUT /restaurant/:id` - update menu item
- `DELETE /restaurant/:id` - delete menu item

## Swagger
- Swagger UI: `http://localhost:3003/api-docs`

## MongoDB
- Database: `restaurant-db`

