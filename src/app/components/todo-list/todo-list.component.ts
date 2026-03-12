import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { TodoFormComponent } from '../todo-form/todo-form.component';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoFormComponent],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent implements OnInit {

  todos: any[] = [];

  api = "http://localhost:8000/todos/";

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.http.get<any[]>(this.api).subscribe(data => {
      this.todos = data;
    });
  }

  addTodo(title: string) {

    const todo = { title: title };

    this.http.post(this.api, todo).subscribe((response) => {

      // this.loadTodos();
      this.todos.push(response); 

    });

  }

  deleteTodo(id: number) {

    this.http.delete(`${this.api}${id}`).subscribe(() => {

      // this.loadTodos();
      this.todos = this.todos.filter(todo => todo.id !== id);
    });

  }

}