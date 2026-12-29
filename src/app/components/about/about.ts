import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

  statistics = [
    { value: '05+', label: 'Projects Built' },
    { value: '10+', label: 'Technologies' },
    { value: '100%', label: 'Learning Mindset' }
  ];

}