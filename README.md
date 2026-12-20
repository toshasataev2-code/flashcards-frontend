# Flashcards Frontend

Frontend-приложение для создания, просмотра и проверки учебных карточек. Приложение взаимодействует с REST API на FastAPI.

## Опубликованное приложение

https://toshasataev2-code.github.io/flashcards-frontend/

## Backend API

- Swagger UI: https://toshasataev2-code.github.io/flashcards/
- Локальный адрес API: http://localhost:8000
- Docker image: `flashcards-api:latest`

## Запуск Backend через Docker

Сборка Docker-образа из корня backend-проекта:

```bash
docker build -t flashcards-api:latest .
```

Запуск контейнера:

```bash
docker run -d -p 8000:8000 --name flashcards-api-container flashcards-api:latest
```

После запуска API доступен по адресу:

http://localhost:8000/docs

## Запуск Frontend локально

Установить зависимости:

```bash
npm install
```

Запустить приложение:

```bash
npm run dev
```

## Проверки качества кода

Запуск unit-тестов:

```bash
npm test
```

Запуск ESLint:

```bash
npm run lint
```

Сборка проекта:

```bash
npm run build
```

## Технологии

- HTML
- CSS
- JavaScript
- Vite
- Vitest
- ESLint
- GitHub Actions
- Docker
Проверка автоматических тестов и ESLint через GitHub Actions.