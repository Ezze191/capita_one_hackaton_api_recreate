# Capital One API Clone

Una API REST completa que replica la funcionalidad de la API de Capital One, construida con Node.js, Express y MongoDB.

## 🚀 Características

- **Sin autenticación por tokens** - API completamente abierta para desarrollo y pruebas
- **Base de datos MongoDB** - Desplegada con Docker
- **API RESTful completa** - Todos los endpoints de Capital One implementados
- **Dockerizado** - Fácil despliegue con Docker Compose

## 📋 Recursos Disponibles

La API incluye los siguientes recursos:

- **Accounts** (Cuentas bancarias)
- **Customers** (Clientes)
- **Bills** (Facturas/Pagos)
- **ATMs** (Cajeros automáticos)
- **Branches** (Sucursales)
- **Deposits** (Depósitos)
- **Loans** (Préstamos)
- **Merchants** (Comerciantes)
- **Purchases** (Compras)
- **Transfers** (Transferencias)
- **Withdrawals** (Retiros)
- **Data** (Gestión de datos)

## 🛠️ Tecnologías

- Node.js
- Express.js
- MongoDB
- Mongoose
- Docker & Docker Compose

## 📦 Instalación

### Prerequisitos

- Node.js (v18 o superior)
- Docker y Docker Compose
- npm o yarn

### Opción 1: Con Docker (Recomendado)

1. Clona el repositorio:
```bash
git clone <repository-url>
cd api-capital-one
```

2. Inicia los contenedores:
```bash
docker-compose up -d
```

3. La API estará disponible en `http://localhost:3001`

### Opción 2: Instalación Local

1. Clona el repositorio:
```bash
git clone <repository-url>
cd api-capital-one
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia MongoDB con Docker:
```bash
docker-compose up -d mongodb
```

4. Configura las variables de entorno:
```bash
cp .env.example .env
```

5. Inicia el servidor:
```bash
# Desarrollo (con hot reload)
npm run dev

# Producción
npm start
```

## 🔧 Configuración

Las variables de entorno se configuran en el archivo `.env`:

```env
NODE_ENV=development
PORT=3001
MONGODB_URI=mongodb://admin:admin123@localhost:27017/capital_one_db?authSource=admin
```

## 📚 Documentación de la API

### Base URL
```
http://localhost:3001/api
```

### Health Check
```
GET /api/health
```

**Ejemplo:**
```bash
curl http://localhost:3001/api/health
```

### Accounts (Cuentas)

#### Get all accounts
```bash
curl http://localhost:3001/api/accounts
curl http://localhost:3001/api/accounts?type=Checking
```

#### Get account by ID
```bash
curl http://localhost:3001/api/accounts/:id
```

#### Get accounts by customer ID
```bash
curl http://localhost:3001/api/customers/:id/accounts
```

#### Create account
```bash
curl -X POST http://localhost:3001/api/customers/:id/accounts \
  -H "Content-Type: application/json" \
  -d '{
    "type": "Credit Card",
    "nickname": "My Card",
    "rewards": 0,
    "balance": 1000,
    "account_number": "1234567890"
  }'
```

#### Update account
```bash
curl -X PUT http://localhost:3001/api/accounts/:id \
  -H "Content-Type: application/json" \
  -d '{
    "nickname": "Updated Name",
    "account_number": "0987654321"
  }'
```

#### Delete account
```bash
curl -X DELETE http://localhost:3001/api/accounts/:id
```

### Customers (Clientes)

#### Get all customers
```bash
curl http://localhost:3001/api/customers
```

#### Get customer by ID
```bash
curl http://localhost:3001/api/customers/:id
```

#### Get customer by account ID
```bash
curl http://localhost:3001/api/accounts/:id/customer
```

#### Create customer
```bash
curl -X POST http://localhost:3001/api/customers \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "address": {
      "street_number": "123",
      "street_name": "Main St",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    }
  }'
```

#### Update customer
```bash
curl -X PUT http://localhost:3001/api/customers/:id \
  -H "Content-Type: application/json" \
  -d '{
    "address": {
      "street_number": "456",
      "street_name": "Second St",
      "city": "Boston",
      "state": "MA",
      "zip": "02101"
    }
  }'
```

### Bills (Facturas)

#### Get bills by account ID
```bash
curl http://localhost:3001/api/accounts/:id/bills
```

#### Get bills by customer ID
```bash
curl http://localhost:3001/api/customers/:id/bills
```

#### Get bill by ID
```bash
curl http://localhost:3001/api/bills/:billId
```

#### Create bill
```bash
curl -X POST http://localhost:3001/api/accounts/:id/bills \
  -H "Content-Type: application/json" \
  -d '{
    "status": "pending",
    "payee": "Electric Company",
    "nickname": "Electricity",
    "payment_date": "2025-11-01",
    "recurring_date": 30
  }'
```

#### Update bill
```bash
curl -X PUT http://localhost:3001/api/bills/:billId \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed",
    "payment_date": "2025-11-05"
  }'
```

#### Delete bill
```bash
curl -X DELETE http://localhost:3001/api/bills/:billId
```

### ATMs (Cajeros)

#### Get all ATMs
```bash
curl http://localhost:3001/api/atms
curl "http://localhost:3001/api/atms?lat=38.9283&lng=-77.1753&rad=5"
```

#### Get ATM by ID
```bash
curl http://localhost:3001/api/atms/:id
```

### Branches (Sucursales)

#### Get all branches
```bash
curl http://localhost:3001/api/branches
```

#### Get branch by ID
```bash
curl http://localhost:3001/api/branches/:id
```

### Deposits (Depósitos)

#### Get deposits by account ID
```bash
curl http://localhost:3001/api/accounts/:id/deposits
```

#### Get deposit by ID
```bash
curl http://localhost:3001/api/deposits/:id
```

#### Create deposit
```bash
curl -X POST http://localhost:3001/api/accounts/:id/deposits \
  -H "Content-Type: application/json" \
  -d '{
    "medium": "balance",
    "transaction_date": "2025-10-26",
    "status": "pending",
    "amount": 500,
    "description": "Paycheck deposit"
  }'
```

#### Update deposit
```bash
curl -X PUT http://localhost:3001/api/deposits/:id \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed",
    "description": "Updated description"
  }'
```

#### Delete deposit
```bash
curl -X DELETE http://localhost:3001/api/deposits/:id
```

### Loans (Préstamos)

#### Get loans by account ID
```bash
curl http://localhost:3001/api/accounts/:id/loans
```

#### Get loan by ID
```bash
curl http://localhost:3001/api/loans/:id
```

#### Create loan
```bash
curl -X POST http://localhost:3001/api/accounts/:id/loans \
  -H "Content-Type: application/json" \
  -d '{
    "type": "home",
    "status": "pending",
    "credit_score": 720,
    "monthly_payment": 1200,
    "amount": 250000,
    "description": "Home mortgage"
  }'
```

#### Update loan
```bash
curl -X PUT http://localhost:3001/api/loans/:id \
  -H "Content-Type: application/json" \
  -d '{
    "status": "approved",
    "monthly_payment": 1150
  }'
```

#### Delete loan
```bash
curl -X DELETE http://localhost:3001/api/loans/:id
```

### Merchants (Comerciantes)

#### Get all merchants
```bash
curl http://localhost:3001/api/merchants
curl "http://localhost:3001/api/merchants?lat=38.9283&lng=-77.1753&rad=5"
```

#### Get merchant by ID
```bash
curl http://localhost:3001/api/merchants/:id
```

#### Create merchant
```bash
curl -X POST http://localhost:3001/api/merchants \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Coffee Shop",
    "category": "Food & Drink",
    "address": {
      "street_number": "789",
      "street_name": "Park Ave",
      "city": "Seattle",
      "state": "WA",
      "zip": "98101"
    },
    "geocode": {
      "lat": 47.6062,
      "lng": -122.3321
    }
  }'
```

#### Update merchant
```bash
curl -X PUT http://localhost:3001/api/merchants/:id \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Coffee Shop",
    "category": "Cafe"
  }'
```

### Purchases (Compras)

#### Get purchases by account ID
```bash
curl http://localhost:3001/api/accounts/:id/purchases
```

#### Get purchases by merchant ID
```bash
curl http://localhost:3001/api/merchants/:id/purchases
```

#### Get purchases by merchant and account
```bash
curl http://localhost:3001/api/merchants/:id/accounts/:accountId/purchases
```

#### Get purchase by ID
```bash
curl http://localhost:3001/api/purchases/:id
```

#### Create purchase
```bash
curl -X POST http://localhost:3001/api/accounts/:id/purchases \
  -H "Content-Type: application/json" \
  -d '{
    "merchant_id": "merchant_id_here",
    "medium": "balance",
    "purchase_date": "2025-10-26",
    "amount": 45.50,
    "status": "completed",
    "description": "Coffee and pastry"
  }'
```

#### Update purchase
```bash
curl -X PUT http://localhost:3001/api/purchases/:id \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed",
    "amount": 50.00
  }'
```

#### Delete purchase
```bash
curl -X DELETE http://localhost:3001/api/purchases/:id
```

### Transfers (Transferencias)

#### Get transfers by account ID
```bash
curl http://localhost:3001/api/accounts/:id/transfers
curl "http://localhost:3001/api/accounts/:id/transfers?type=payer"
curl "http://localhost:3001/api/accounts/:id/transfers?type=payee"
```

#### Get transfer by ID
```bash
curl http://localhost:3001/api/transfers/:transferId
```

#### Create transfer
```bash
curl -X POST http://localhost:3001/api/accounts/:id/transfers \
  -H "Content-Type: application/json" \
  -d '{
    "medium": "balance",
    "payee_id": "account_id_here",
    "transaction_date": "2025-10-26",
    "amount": 100,
    "status": "pending",
    "description": "Payment to friend"
  }'
```

#### Update transfer
```bash
curl -X PUT http://localhost:3001/api/transfers/:transferId \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed",
    "description": "Updated description"
  }'
```

#### Delete transfer
```bash
curl -X DELETE http://localhost:3001/api/transfers/:transferId
```

### Withdrawals (Retiros)

#### Get withdrawals by account ID
```bash
curl http://localhost:3001/api/accounts/:id/withdrawals
```

#### Get withdrawal by ID
```bash
curl http://localhost:3001/api/withdrawals/:id
```

#### Create withdrawal
```bash
curl -X POST http://localhost:3001/api/accounts/:id/withdrawals \
  -H "Content-Type: application/json" \
  -d '{
    "medium": "balance",
    "transaction_date": "2025-10-26",
    "status": "pending",
    "amount": 200,
    "description": "ATM withdrawal"
  }'
```

#### Update withdrawal
```bash
curl -X PUT http://localhost:3001/api/withdrawals/:id \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed"
  }'
```

#### Delete withdrawal
```bash
curl -X DELETE http://localhost:3001/api/withdrawals/:id
```

### Data Management

#### Delete data by type
```bash
curl -X DELETE "http://localhost:3001/api/data?type=accounts"
curl -X DELETE "http://localhost:3001/api/data?type=customers"
curl -X DELETE "http://localhost:3001/api/data?type=bills"
```

Tipos disponibles: `accounts`, `customers`, `bills`, `atms`, `branches`, `deposits`, `loans`, `merchants`, `purchases`, `transfers`, `withdrawals`

## 🐳 Comandos Docker

```bash
# Iniciar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f api
docker-compose logs -f mongodb

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (CUIDADO: Elimina todos los datos)
docker-compose down -v

# Reconstruir imágenes
docker-compose build

# Reiniciar un servicio
docker-compose restart api
```

## 📊 Estructura del Proyecto

```
api-capital-one/
├── src/
│   ├── config/
│   │   └── database.js          # Configuración de MongoDB
│   ├── controllers/             # Controladores de la API
│   │   ├── accountController.js
│   │   ├── customerController.js
│   │   ├── billController.js
│   │   ├── atmController.js
│   │   ├── branchController.js
│   │   ├── depositController.js
│   │   ├── loanController.js
│   │   ├── merchantController.js
│   │   ├── purchaseController.js
│   │   ├── transferController.js
│   │   ├── withdrawalController.js
│   │   └── dataController.js
│   ├── models/                  # Modelos de Mongoose
│   │   ├── Account.js
│   │   ├── Customer.js
│   │   ├── Bill.js
│   │   ├── ATM.js
│   │   ├── Branch.js
│   │   ├── Deposit.js
│   │   ├── Loan.js
│   │   ├── Merchant.js
│   │   ├── Purchase.js
│   │   ├── Transfer.js
│   │   └── Withdrawal.js
│   ├── routes/                  # Rutas de la API
│   │   ├── accountRoutes.js
│   │   ├── customerRoutes.js
│   │   ├── billRoutes.js
│   │   ├── atmRoutes.js
│   │   ├── branchRoutes.js
│   │   ├── depositRoutes.js
│   │   ├── loanRoutes.js
│   │   ├── merchantRoutes.js
│   │   ├── purchaseRoutes.js
│   │   ├── transferRoutes.js
│   │   ├── withdrawalRoutes.js
│   │   └── dataRoutes.js
│   ├── middleware/
│   │   └── errorHandler.js      # Manejador de errores
│   └── server.js                # Punto de entrada
├── docker-compose.yml           # Configuración de Docker
├── Dockerfile                   # Imagen Docker de la API
├── package.json
├── .env                         # Variables de entorno
├── .gitignore
└── README.md
```

## 🧪 Pruebas con cURL

### Crear un cliente
```bash
curl -X POST http://localhost:3000/api/customers \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "address": {
      "street_number": "123",
      "street_name": "Main St",
      "city": "New York",
      "state": "NY",
      "zip": "10001"
    }
  }'
```

### Crear una cuenta
```bash
curl -X POST http://localhost:3000/api/customers/{customer_id}/accounts \
  -H "Content-Type: application/json" \
  -d '{
    "type": "Checking",
    "nickname": "My Checking",
    "rewards": 0,
    "balance": 5000,
    "account_number": "1234567890"
  }'
```

### Obtener todas las cuentas
```bash
curl http://localhost:3000/api/accounts
```

## 🔍 Respuestas de Error

La API devuelve errores en el siguiente formato:

```json
{
  "code": 404,
  "message": "Resource not found",
  "fields": "Additional error details"
}
```

### Códigos de estado HTTP:
- `200` - OK
- `201` - Created
- `202` - Accepted
- `204` - No Content
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## 📝 Notas

- Esta API **NO** requiere tokens de autenticación
- Los datos se almacenan en MongoDB
- Todos los IDs son ObjectIds de MongoDB
- Las fechas deben estar en formato ISO 8601 (YYYY-MM-DD)
- Los campos numéricos para coordenadas (lat/lng) son flotantes
- Los montos son números (pueden incluir decimales)

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia ISC.

## 📧 Contacto

Para preguntas o sugerencias, por favor abre un issue en el repositorio.

---

**Nota**: Esta es una implementación de demostración y no debe usarse en producción sin implementar medidas de seguridad apropiadas como autenticación, autorización, validación de datos, rate limiting, etc.

