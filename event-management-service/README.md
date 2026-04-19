# Event Management Service

Manages hotel events and provides a route to list only upcoming (future) events.

## Server
- Port: `3004`
- Base URL: `http://localhost:3004`

## Health Check
- `GET /` -> `{ service, status, port }`

## API Routes
- `GET /events` - list all events
- `GET /events/upcoming` - list future events
- `GET /events/:id` - get event by id
- `POST /events` - create event
- `PUT /events/:id` - update event
- `DELETE /events/:id` - delete event

## Swagger
- Swagger UI: `http://localhost:3004/api-docs`

## MongoDB
- Database: `event-management-db`

