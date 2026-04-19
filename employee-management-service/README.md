# Employee Management Service

Provides CRUD operations for employees and supports filtering by department.

## Server
- Port: `3002`
- Base URL: `http://localhost:3002`

## Health Check
- `GET /` -> `{ service, status, port }`

## API Routes
- `GET /employees` - list all employees
- `GET /employees/department/:dept` - list employees by department
- `GET /employees/:id` - get employee by id
- `POST /employees` - create employee
- `PUT /employees/:id` - update employee
- `DELETE /employees/:id` - delete employee

## Swagger
- Swagger UI: `http://localhost:3002/api-docs`

## MongoDB
- Database: `employee-management-db`

