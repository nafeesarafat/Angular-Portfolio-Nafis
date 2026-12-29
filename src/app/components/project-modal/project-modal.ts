import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [],
  templateUrl: './project-modal.html',
  styleUrl: './project-modal.scss'
})
export class ProjectModal {

  @Input({ required: true })
  project!: Project;

  @Output()
  close = new EventEmitter<void>();

  closeModal(): void {

    this.close.emit();

  }

}