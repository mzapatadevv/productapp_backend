# 📦 ProductApp Backend

API REST para gestionar un inventario de productos, construida con **Node.js**, **Express 5** y **MySQL**.

![Node.js](https://img.shields.io/badge/Node.js-18-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-mysql2-4479A1?logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)

## ✨ Características

- CRUD completo de productos
- Consultas parametrizadas (protección contra SQL injection)
- CORS habilitado para consumir desde cualquier frontend
- Imagen Docker lista para desplegar (`node:18-alpine`)

## 🔌 Endpoints

| Método | Ruta             | Descripción                  |
| ------ | ---------------- | ---------------------------- |
| GET    | `/productos`     | Lista todos los productos    |
| GET    | `/productos/:id` | Obtiene un producto por id   |
| POST   | `/productos`     | Crea un producto             |
| PUT    | `/productos/:id` | Actualiza un producto        |
| DELETE | `/productos/:id` | Elimina un producto          |

Cuerpo esperado en `POST` y `PUT`:

```json
{
  "nombre_producto": "Teclado",
  "descripcion_producto": "Teclado mecánico",
  "cantidad_producto": 10,
  "precio_producto": 150000
}
```

## 🚀 Cómo ejecutarlo

```bash
npm install
npm start
```

El servidor queda escuchando en el puerto `3000`. Configura la conexión a MySQL en `db.js`.

### Con Docker

```bash
docker build -t productapp-backend .
docker run -p 3000:3000 productapp-backend
```

## 🛠️ Stack

`Node.js` · `Express` · `mysql2` · `body-parser` · `cors` · `Docker`

---

Hecho por **Miguel Zapata Jiménez** · [@mzapatadevv](https://github.com/mzapatadevv)
