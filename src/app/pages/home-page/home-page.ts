import { afterRenderEffect, Component, effect, OnInit, signal } from '@angular/core';
import { Title } from '../../components/title/title';

const log = (...messages: string[]) => {
  console.log(`${messages[0]} %c${messages.slice(1).join(', ')}`, 'color: #baba55')
}

@Component({
  selector: 'app-home-page',
  imports: [Title],
  templateUrl: './home-page.html',
})
export class HomePage implements OnInit {

  traditionalProperty = 'JuanDa'

  signalProperty = signal('JuanDa')

  constructor() {
    log('Constructor llamado')
  }

  changeTraditional() {
    this.traditionalProperty = 'Juan Hernández'
  }

  changeSignal() {
    this.signalProperty.set('Juan Hernández')
  }

  basicEffect = effect(( onCleanup) => {
    console.log('effect', 'Disparar efectos secundarios')

    onCleanup(() => {
      log('onCleanup', 'Se ejecuta cuando el efecto se va a destruir')
    })
  })

  ngOnInit() {
    log('ngOnInit', "Runs once after Angular has initialized all the component's inputs.")
  }
  ngOnChanges() {
    log('ngOnChanges', "Runs every time the component's inputs have changed.")
  }
  ngDoCheck() {
    log('ngDoCheck', "Runs every time this component is checked for changes.")
  }
  ngAfterContentInit() {
    log('ngAfterContentInit', "Runs once after the component's content has been initialized.")
  }
  ngAfterContentChecked() {
    log('ngAfterContentChecked', "Runs every time this component content has been checked for changes.")
  }
  ngAfterViewInit() {
    log('ngAfterViewInit', "Runs once after the component's view has been initialized.")
  }
  ngAfterViewChecked() {
    log('ngAfterViewChecked', "Runs every time the component's view has been checked for changes.")
  }

  ngOnDestroy() {
    log('ngOnDestroy', "Runs once before the component is destroyed.")
  }

  afterNextRenderEffect = afterRenderEffect(() => {
    log('afterNextRender', "Runs once the next time that all components have been rendered to the DOM.")
  })

}
