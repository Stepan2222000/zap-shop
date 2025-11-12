# SmartRecipeBook Backend (FastAPI)

FastAPI backend для e-commerce платформы SmartRecipeBook.

## Технологии

- **FastAPI** - современный async web framework
- **asyncpg** - высокопроизводительный PostgreSQL драйвер
- **Pydantic v2** - валидация данных и настройки
- **Uvicorn** - ASGI сервер

## Установка

### 1. Установите зависимости с Poetry

```bash
cd backend
poetry install
```

### 2. Создайте .env файл

```bash
cp .env.example .env
```

Отредактируйте `.env` и укажите настройки базы данных:

```env
DATABASE_URL=postgresql://user:password@host:5432/database
SESSION_SECRET=your-secret-key
PORT=8000
CORS_ORIGINS=http://localhost:5173,http://localhost:5000
```

## Запуск

### Development режим (с hot reload)

```bash
poetry run uvicorn main:app --reload --port 8000
```

### Production режим

```bash
poetry run uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Альтернативный запуск через Python

```bash
poetry run python main.py
```

## API Документация

После запуска сервера документация доступна по адресам:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI JSON**: http://localhost:8000/openapi.json

## Структура проекта

```
backend/
├── main.py              # Точка входа FastAPI
├── config.py            # Настройки из env
├── database.py          # Пул соединений asyncpg
├── dependencies.py      # FastAPI dependencies
├── middleware.py        # Логирование, CORS, обработка ошибок
├── models.py            # Pydantic модели
├── session_backend.py   # PostgreSQL session store
├── routes/              # API endpoints
│   ├── brands.py
│   ├── categories.py
│   ├── vehicle_types.py
│   ├── products.py
│   ├── cart.py
│   ├── settings.py
│   └── sync.py
└── services/            # Бизнес-логика
    ├── storage.py       # SQL запросы
    ├── search.py        # Поиск с Cyrillic↔Latin
    ├── transforms.py    # Трансформация данных
    └── external_db.py   # Синхронизация с внешней БД
```

## API Endpoints

### Brands
- `GET /api/brands` - Список брендов
- `GET /api/brands/{slug}` - Бренд по slug
- `POST /api/brands` - Создать бренд
- `PATCH /api/brands/{id}` - Обновить бренд
- `DELETE /api/brands/{id}` - Удалить бренд

### Categories
- `GET /api/categories` - Список категорий
- `POST /api/categories` - Создать категорию
- `PATCH /api/categories/{id}` - Обновить категорию
- `DELETE /api/categories/{id}` - Удалить категорию

### Vehicle Types
- `GET /api/vehicle-types` - Список типов транспорта
- `POST /api/vehicle-types` - Создать тип
- `PATCH /api/vehicle-types/{id}` - Обновить тип
- `DELETE /api/vehicle-types/{id}` - Удалить тип

### Products
- `GET /api/products` - Список товаров с фильтрацией
- `GET /api/products/featured` - Рекомендуемые товары
- `GET /api/products/search?q=query` - Поиск товаров
- `GET /api/products/{slug}` - Товар по slug
- `POST /api/products` - Создать товар
- `PATCH /api/products/{id}` - Обновить товар
- `DELETE /api/products/{id}` - Удалить товар
- `GET /api/products/{slug}/compatible-models` - Совместимые модели
- `POST /api/products/{id}/compatible-models` - Добавить модель

### Cart
- `GET /api/cart` - Корзина текущей сессии
- `POST /api/cart` - Добавить товар в корзину
- `PATCH /api/cart/{id}` - Обновить количество
- `DELETE /api/cart/{id}` - Удалить товар
- `DELETE /api/cart` - Очистить корзину

### Settings
- `GET /api/settings` - Все настройки
- `GET /api/settings/{key}` - Настройка по ключу
- `POST /api/settings` - Создать/обновить настройку
- `DELETE /api/settings/{key}` - Удалить настройку

### Sync
- `POST /api/sync/test-connection` - Тест подключения к внешней БД
- `POST /api/sync/products` - Синхронизация товаров

## Особенности

### Поиск с Cyrillic↔Latin эквивалентностью

Поиск автоматически находит товары независимо от раскладки:
- "масло" найдет "масло" и "macло" (если случайно набрано на латинице)
- Поддерживаются символы: а/a, в/b, е/e, к/k, м/m, н/h, о/o, р/p, с/c, т/t, у/y, х/x

### Session-based корзина

- Сессии хранятся в PostgreSQL
- Cookie с 30-дневным сроком действия
- Автоматическое создание сессии при первом добавлении в корзину
- Cascade delete при удалении сессии

### Синхронизация с внешней БД

Поддержка импорта товаров из таблицы `smart` с русскими названиями колонок:
- Автоматическое создание брендов, категорий, типов транспорта
- Парсинг comma-separated полей (бренды, артикулы)
- Обновление существующих товаров по `smart_article`

## Разработка

### Добавление нового endpoint

1. Создайте Pydantic модели в `models.py`
2. Добавьте SQL запросы в `services/storage.py`
3. Создайте роутер в `routes/`
4. Подключите роутер в `main.py`

### Тестирование

```bash
# Установите dev зависимости
poetry install --with dev

# Запустите тесты
poetry run pytest
```

## Миграция с Express.js

Этот бэкенд является полной заменой Express.js версии с обратной совместимостью API:
- Идентичные URL paths
- Те же форматы request/response
- Сохранена логика работы с сессиями и корзиной
- Портирована логика поиска и синхронизации

## Production Deployment

### С Docker

```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY pyproject.toml poetry.lock ./
RUN pip install poetry && poetry install --no-dev

COPY . .
CMD ["poetry", "run", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### С systemd

```ini
[Unit]
Description=SmartRecipeBook FastAPI
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/smartrecipebook/backend
ExecStart=/usr/local/bin/poetry run uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
Restart=always

[Install]
WantedBy=multi-user.target
```

## Переменные окружения

| Переменная | Описание | По умолчанию |
|-----------|----------|--------------|
| `DATABASE_URL` | PostgreSQL connection string | *required* |
| `SESSION_SECRET` | Секрет для session cookies | *required* |
| `PORT` | Порт сервера | `8000` |
| `HOST` | Хост сервера | `0.0.0.0` |
| `ENV` | Окружение (development/production) | `development` |
| `CORS_ORIGINS` | Разрешенные CORS origins (через запятую) | `http://localhost:5173` |

## Troubleshooting

### Ошибка подключения к БД

Проверьте DATABASE_URL в .env файле и доступность PostgreSQL сервера.

### CORS ошибки

Убедитесь, что фронтенд origin добавлен в `CORS_ORIGINS` в .env.

### Session не сохраняется

Проверьте, что таблица `cart_sessions` создана (автоматически при старте).

## Лицензия

MIT
