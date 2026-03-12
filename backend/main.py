from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from router import router as todo_router

app = FastAPI()


origins = [
    "http://localhost:4200"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(todo_router)

@app.get("/")
def home():
    return {"message": "Todo API running"}