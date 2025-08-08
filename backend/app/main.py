from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  # ✅ Добавь это
from app.api import routes

app = FastAPI()

# ✅ Добавь этот блок — разрешаем запросы с фронта (React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # или ["*"] для отладки
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# подключаем роуты
app.include_router(routes.router)
