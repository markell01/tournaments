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

