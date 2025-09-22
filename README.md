# 🏆 Сервис турниров и матчей

Сервис для управления пользователями, проведения турниров по системе плей-офф и учёта рейтинга.  
Победители матчей определяются случайным образом.  
Реализовано на **Node.js + TypeScript + Express + Prisma + PostgreSQL + Docker**.

---

## 🚀 Быстрый старт

### 1. Клонирование и установка

```bash
git clone https://github.com/yourusername/tournaments.git
cd tournaments
npm install
```

### 2. Настройка базы данных
Создайте базу данных в PostgreSQL:

```bash
createdb tournaments
```

### 3. Применение миграций

```bash
npx prisma migrate dev
```

### 4. Заполнение тестовыми данными (опционально)

```bash
npm run seed
```

### 5. Запуск сервера

```bash
npm run dev
```

Сервер запущен на http://localhost:3000

## 📡 Основные эндпоинты

### Пользователи
- `POST /create-user` — создать пользователя  
  ```json
  { "name": "Alex" }
  ```
- `GET /get-users` — получить всех пользователей
- `PATCH /update-user/:id` — обновить пользователя по ID
- `DELETE /delete-user/:id` — удалить пользователя по ID
- `GET /users/top` — топ-10 пользователей по рейтингу

### Турниры

- `POST /start-tournament` — запустить новый турнир (нужно передать name)
  ```json
  { "name": "Test Tournament" }
  ```
- `GET /tournaments/:id/matches` — получить список матчей турнира по ID