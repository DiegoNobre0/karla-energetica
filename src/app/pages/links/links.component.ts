import { Component } from '@angular/core';

@Component({
  selector: 'app-links',
  templateUrl: './links.component.html',
  styleUrls: ['./links.component.scss']
})
export class LinksComponent {
  readonly phoneNumber = '5571987141078';
  readonly whatsappMessage =
    'Olá! Vim pelo Instagram e gostaria de saber mais sobre seus atendimentos.';

  get whatsappUrl(): string {
    return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  }
}
