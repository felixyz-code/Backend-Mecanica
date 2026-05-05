# 🚗 SaaS Mecánica - Backend API

API backend para un sistema de cotización automotriz enfocado en talleres mecánicos en México.

Permite crear cotizaciones rápidas, gestionarlas y compartirlas fácilmente con clientes (ej. vía WhatsApp).

---

## ✨ Features (MVP)

* 🔐 Autenticación con JWT (mock inicial)
* 🧾 Creación de cotizaciones
* 📄 Listado de cotizaciones por usuario
* 🔄 Actualización de estado (pending, approved, rejected)
* 💬 Generación de texto listo para WhatsApp
* 🧠 Cálculo automático del total en backend
* 🔒 Multi-tenant (datos separados por usuario)

---

## 🧱 Tech Stack

* **Node.js**
* **Express**
* **MongoDB (Atlas)**
* **Mongoose**
* **JWT**

---

## 📁 Estructura del proyecto

```
/src
  /models        → Esquemas de MongoDB
  /services      → Lógica de negocio
  /controllers   → Manejo de requests/responses
  /routes        → Definición de endpoints
  /middleware    → Auth y utilidades
app.js
```

---

## ⚙️ Instalación

```bash
git clone <repo-url>
cd backend-mecanica
npm install
```

---

## 🔐 Variables de entorno

Crear archivo `.env` en la raíz:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## ▶️ Ejecutar en desarrollo

```bash
npm run dev
```

Servidor:

```
http://localhost:3000
```

---

## 🔑 Autenticación (Mock)

### Login

```http
POST /api/auth/login
```

Body:

```json
{
  "email": "test@taller.com",
  "password": "123"
}
```

Respuesta:

```json
{
  "success": true,
  "token": "JWT_TOKEN"
}
```

---

## 🧾 Endpoints de Cotizaciones

### Crear cotización

```http
POST /api/quotes
```

Headers:

```
Authorization: <token>
```

Body:

```json
{
  "client": {
    "name": "Juan Pérez",
    "phone": "6221234567"
  },
  "vehicle": {
    "marca": "Nissan",
    "modelo": "Versa",
    "year": 2018
  },
  "items": [
    { "name": "Afinación", "price": 800, "quantity": 1 },
    { "name": "Frenos", "price": 1200, "quantity": 1 }
  ]
}
```

---

### Obtener cotizaciones

```http
GET /api/quotes
```

---

### Actualizar estado

```http
PATCH /api/quotes/:id/status
```

Body:

```json
{
  "status": "approved"
}
```

---

## 💬 Ejemplo de salida (WhatsApp)

```
Cotización:

Afinación x1 - $800
Frenos x1 - $1200

Total: $2000

¿Autoriza el trabajo?
```

---

## 🛡️ Reglas importantes

* El **total SIEMPRE se calcula en backend**
* No se permite modificar campos críticos desde el cliente
* Cada usuario solo puede ver sus propias cotizaciones

---

## 🚧 Roadmap

* [ ] Módulo de clientes
* [ ] Catálogo de servicios
* [ ] UI en Angular
* [ ] Autenticación real (bcrypt + users en DB)
* [ ] Suscripciones (Stripe / MercadoPago)

---

## 🧠 Enfoque del proyecto

Este proyecto prioriza:

* Simplicidad
* Velocidad de desarrollo
* Validación de negocio real

Evita sobreingeniería en etapas tempranas.

---

## 👨‍💻 Autor

Desarrollado como proyecto SaaS enfocado en talleres mecánicos.

---

## 📄 Licencia

MIT
