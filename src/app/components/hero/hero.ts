import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {

  name = 'Nafis Arafat';

  designation = 'Full Stack Developer';

  description =
    'I design and develop modern, scalable web applications with a focus on performance, usability and clean architecture.';

  technologies = [
    'C#',
    'ASP.NET Core',
    'Angular',
    'React',
    'Node.js',
    'SQL Server'
  ];

}