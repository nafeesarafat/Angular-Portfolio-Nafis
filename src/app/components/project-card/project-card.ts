import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss'
})
export class ProjectCard {

  @Input({ required: true })
  project!: Project;

  @Output()
  viewDetails = new EventEmitter<Project>();

  onViewDetails(): void {

    this.viewDetails.emit(this.project);

  }

}