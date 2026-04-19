# Room Reservation Service

Manages hotel rooms (CRUD) and provides a route to list only available rooms.

## Server
- Port: `3001`
- Base URL: `http://localhost:3001`

## Health Check
- `GET /` -> `{ service, status, port }`

## API Routes
- `GET /rooms` - list all rooms
- `GET /rooms/available` - list available rooms
- `GET /rooms/:id` - get room by id
- `POST /rooms` - create room
- `PUT /rooms/:id` - update room
- `DELETE /rooms/:id` - delete room

## Swagger
- Swagger UI: `http://localhost:3001/api-docs`

## MongoDB
- Database: `room-reservation-db`

