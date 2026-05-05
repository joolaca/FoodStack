# 🍔 FoodStack
---

## 📌 Projekt cél

A cél egy tiszta architektúrájú, jól bővíthető rendszer létrehozása, amely:

- bemutatja a backend + frontend integrációt
- tartalmaz autentikációt (JWT)
- CRUD műveleteket valósít meg
- egyszerű, de működő UI-t biztosít

---

## 🧱 Tech Stack

### Backend
- NestJS (TypeScript)
- SQL + MongoDB
- JWT Authentication
- Swagger (OpenAPI dokumentáció)
- Jest (unit tesztek)
- Docker

### Frontend
- Next.js (App Router)
- React + TypeScript
- Fetch API


## 🐳 Running the Project (Docker)
### Clone the repository

```bash
git clone https://github.com/joolaca/food-stack.git
cd food-stack
```


### Start containers

```bash
docker-compose up --build
```

### 🗄️ Database Setup
```bash
docker exec -it food-stack-backend npm run seed
```
---

## 🚀 Funkciók

### 🔐 Auth
- Regisztráció
- Bejelentkezés (JWT)
- Aktuális felhasználó lekérése

### 🍽️ Éttermek
- Éttermek listázása
- Menü megjelenítése

### 🛒 Rendelés
- Kosár (frontend state)
- Rendelés létrehozása
- Rendelés részletek megjelenítése
- Előző rendelések listázása

---

## 📡 API végpontok

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/who-am-i`

### Restaurants
- `GET /restaurants`
- `GET /restaurants/:id`

### Orders
- `POST /orders`
- `GET /orders/:id`
- `GET /orders`

---

## 🖥️ Frontend oldalak

- `/login` – bejelentkezés
- `/register` – regisztráció
- `/restaurants` – éttermek listája
- `/restaurants/[id]` – étterem + menü + rendelés
- `/orders/[id]` – rendelés részletek
- `/orders` - előző rendeléseim listázása

---

## 🛡️ Jogosultságkezelés (Role + Permission)

A rendszer támogatja a szerepkör (role) és jogosultság (permission) alapú hozzáféréskezelést.

### 👤 Szerepkörök

- `USER`
- `ADMIN`

### 🔐 Jogosultságok

A rendszer permission alapú működésre van felkészítve.  
A frontend kizárólag a permission listát használja a jogosultságok eldöntésére.

Példa:

```json
{
  "id": "123",
  "email": "admin@foodstack.dev",
  "role": "ADMIN",
  "permissions": [
    "USER_MANAGEMENT"
  ]
}