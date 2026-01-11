import { Component, input } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  counterValue: number = 0;

  incrementCounter(){
    this.counterValue +=1;
  }

  decrementCounter(){
    this.counterValue -= 1;
  }

  resetCounter(){
    this.counterValue = 0;
  }
}
