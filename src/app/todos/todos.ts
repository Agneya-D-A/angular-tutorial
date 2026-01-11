import { Component, inject } from '@angular/core';
import { TodoService } from '../services/todos.service';
import { Todo } from '../models/todo.type';

@Component({
  selector: 'app-todos',
  imports: [],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos {
  todoService = inject(TodoService);
  todoItems: Array<Todo> = this.todoService.todoItems;
}
