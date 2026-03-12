from fastapi import APIRouter
from db import todos
from schema import TodoCreate

router = APIRouter(prefix="/todos", tags=["Todos"])

@router.get("/")
def get_todos():
    return todos


@router.post("/")
def add_todo(todo: TodoCreate):

    new_todo = {
        "id": len(todos) + 1,
        "title": todo.title,
        "completed": False
    }

    todos.append(new_todo)

    return new_todo


@router.delete("/{todo_id}")
def delete_todo(todo_id: int):

    global todos
    todos[:] = [t for t in todos if t["id"] != todo_id]

    return {"message": "Todo deleted"}