# Airhead — сервис бронирования авиабилетов

Веб-приложение для поиска рейсов и бронирования билетов с выбором места на схеме салона. У пользователя есть личный кабинет с бронированиями, у администратора — панель управления рейсами и самолётами.

## Возможности

- Регистрация и вход по JWT, пароли хешируются через bcrypt.
- Поиск рейсов по кодам аэропортов отправления и назначения и дате.
- Бронирование с выбором места на схеме салона; занятые места недоступны.
- Личный кабинет: список бронирований и их отмена.
- Админ-панель: добавление рейсов и самолётов.
- Разграничение доступа: middleware проверяет токен и роль пользователя.

## Стек

| Слой | Технологии |
|---|---|
| Frontend | Vue 3, Vue Router, Pinia, Axios, Vite |
| Backend | Node.js, Express 5, JWT, bcrypt |
| База данных | PostgreSQL, Sequelize ORM |

## Структура

```
airhead/
├── backend/          REST API (Express + Sequelize)
│   └── src/
│       ├── controllers/
│       ├── middleware/   auth (JWT) и admin (роль)
│       ├── models/       11 моделей: рейсы, расписания, аэропорты, бронирования, пассажиры…
│       └── routes/
├── frontend/         SPA на Vue 3
│   └── src/
│       ├── views/        поиск, бронирование, мои бронирования, админ-панель
│       ├── components/   SeatMap, FlightCard…
│       └── stores/       Pinia: auth, flights, bookings
└── database/
    └── schema.sql    схема БД (11 таблиц, первичные и внешние ключи)
```

## API

| Метод | Путь | Доступ | Описание |
|---|---|---|---|
| POST | `/api/auth/register` | все | Регистрация |
| POST | `/api/auth/login` | все | Вход, возвращает JWT |
| GET | `/api/auth/profile` | JWT | Профиль пользователя |
| GET | `/api/flights/search?from=&to=&date=` | все | Поиск рейсов (`from`, `to` — коды аэропортов) |
| GET | `/api/schedules/:id` | JWT | Рейс по расписанию |
| GET | `/api/schedules/:id/seats` | JWT | Занятые места |
| POST | `/api/schedules` | JWT | Добавить рейс в расписание |
| POST | `/api/bookings` | JWT | Забронировать место |
| GET | `/api/bookings/my` | JWT | Мои бронирования |
| DELETE | `/api/bookings/:id` | JWT | Отменить бронирование |
| GET / POST | `/api/aircrafts` | все / admin | Самолёты |
| GET | `/api/airports/search`, `/all`, `/countries`, `/cities` | все | Справочники |
| GET | `/health` | все | Проверка работы сервера |

## Запуск

**Требования:** Node.js 18+, PostgreSQL 14+.

### 1. База данных

```bash
createdb -U postgres airhead
psql -U postgres -d airhead -f database/schema.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env   # указать пароль от PostgreSQL и JWT_SECRET
npm install
npm run dev            # http://localhost:3000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev            # http://localhost:5173
```

### Администратор

Новые пользователи получают роль `USER`. Чтобы открыть админ-панель, выдайте роль `admin` вручную:

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```
