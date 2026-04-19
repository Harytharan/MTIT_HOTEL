const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3005;
const MONGODB_URI = process.env.MONGODB_URI;
const SERVICE_NAME = 'Inventory Service';

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ service: SERVICE_NAME, status: 'running', port: PORT });
});

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: { title: `${SERVICE_NAME} API`, version: '1.0.0' },
    servers: [{ url: `http://localhost:${PORT}` }],
    components: {
      schemas: {
        InventoryItem: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            itemName: { type: 'string' },
            category: {
              type: 'string',
              enum: ['Food', 'Beverage', 'Cleaning', 'Linen', 'Maintenance', 'Electronics']
            },
            quantity: { type: 'number' },
            unit: { type: 'string' },
            minimumStock: { type: 'number' },
            supplier: { type: 'string' },
            pricePerUnit: { type: 'number' },
            lastRestocked: { type: 'string', format: 'date-time' }
          },
          required: ['itemName', 'category', 'quantity', 'unit', 'minimumStock']
        }
      }
    }
  },
  apis: [path.join(__dirname, 'routes/*.js')]
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const inventoryRoutes = require('./routes/inventoryRoutes');
app.use('/inventory', inventoryRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message || 'Internal Server Error' });
});

async function start() {
  try {
    if (!MONGODB_URI) throw new Error('MONGODB_URI is not set');
    await mongoose.connect(MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`${SERVICE_NAME} started on port ${PORT}`);
    });
  } catch (err) {
    console.error(`Failed to start ${SERVICE_NAME}:`, err.message || err);
    process.exit(1);
  }
}

start();

