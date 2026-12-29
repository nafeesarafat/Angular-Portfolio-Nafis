import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {

  email = 'your-email@example.com';

  visitorName = '';

  visitorEmail = '';

  visitorMessage = '';

  submitForm(): void {

    const subject = encodeURIComponent(
      `Portfolio Contact from ${this.visitorName}`
    );

    const body = encodeURIComponent(
      `Name: ${this.visitorName}\n` +
      `Email: ${this.visitorEmail}\n\n` +
      `Message:\n${this.visitorMessage}`
    );

    window.location.href =
      `mailto:${this.email}?subject=${subject}&body=${body}`;

  }

}