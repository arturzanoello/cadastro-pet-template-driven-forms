import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-two-way-data-binding',
  imports: [FormsModule],
  templateUrl: './two-way-data-binding.html',
})
export class TwoWayDataBinding {
  nomeDoCachorro = 'Teddy';
  racaDoCachorro = 'Maltês';

  onInputChange(valorDigitado: string) {
    this.nomeDoCachorro = valorDigitado;
  }

  update() {
    console.log(this.nomeDoCachorro);
    console.log(this.racaDoCachorro);
  }
}
