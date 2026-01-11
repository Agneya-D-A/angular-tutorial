import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.type';

@Injectable({
  providedIn: 'root', 
})
export class TodoService {
  todoItems: Array<Todo> = [{
    userId:1,
    completed: false,
    id: 1,
    title: 'groceries'
  },{
    userId: 1,
    completed: false,
    id: 2,
    title: 'workout'
  }
]
  constructor(){}
}
