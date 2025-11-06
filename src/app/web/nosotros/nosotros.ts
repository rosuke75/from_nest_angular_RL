import { Component } from '@angular/core';

@Component({
  selector: 'app-nosotros',
  standalone:true,
  imports: [],
  template: `
    <p>
      nosotros works!
    </p>
  `,
  styles: `
  h1{
    color:#00f;
  }`,
})
export class NosotrosComponet {
  public titulo:string="acerca de nosotros"

}
