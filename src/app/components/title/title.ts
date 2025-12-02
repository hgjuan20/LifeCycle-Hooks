import { Component, input, effect } from '@angular/core';

@Component({
  selector: 'app-title',
  template: ` <h2>{{ title() }}</h2> `,
})
export class Title {

  title = input.required<string>();

  constructor() {
    effect(() => {
      console.log('Nuevo valor en title:', this.title());
    });
  }
}
