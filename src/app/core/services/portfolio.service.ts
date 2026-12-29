import { Injectable, signal, computed } from '@angular/core';

import { Project } from '../../models/project.model';
import { Skill } from '../../models/skill.model';

@Injectable({
    providedIn: 'root'
})
export class PortfolioService {

    // Project Data

    private readonly projectData: Project[] = [

        {
            id: 1,
            title: 'NOYA',
            category: 'E-Commerce',
            description:
                'A modern full-stack e-commerce platform.',
            longDescription:
                'NOYA is a full-stack e-commerce application built with ASP.NET Core and SQL Server. It includes product management, customer authentication, order processing and administrative functionality.',
            technologies: [
                'C#',
                'ASP.NET Core',
                'SQL Server',
                'Razor Pages',
                'Bootstrap'
            ],
            featured: true,
            githubUrl: 'https://github.com/',
            liveUrl: '',
            image: 'images/projects/noya.jpg',
            status: 'In Progress'
        },

        {
            id: 2,
            title: 'NEXUS',
            category: 'Artificial Intelligence',
            description:
                'A local AI-powered personal voice assistant.',
            longDescription:
                'NEXUS is designed as a personal AI assistant with local AI integration, voice transcription, speech synthesis and coding productivity features.',
            technologies: [
                'Next.js',
                'Python',
                'FastAPI',
                'Ollama',
                'Whisper'
            ],
            featured: true,
            githubUrl: 'https://github.com/',
            liveUrl: '',
            image: 'images/projects/nexus.jpg',
            status: 'In Progress'
        },

        {
            id: 3,
            title: 'DocuMind AI',
            category: 'Artificial Intelligence',
            description:
                'AI-powered document intelligence application.',
            longDescription:
                'DocuMind AI is designed to process documents and support intelligent information retrieval using modern AI infrastructure.',
            technologies: [
                'Next.js',
                'Python',
                'PostgreSQL',
                'Redis',
                'Qdrant'
            ],
            featured: true,
            githubUrl: 'https://github.com/',
            liveUrl: '',
            image: 'images/projects/documind.jpg',
            status: 'In Progress'
        },

        {
            id: 4,
            title: 'FITNOVA',
            category: 'Web Application',
            description:
                'A modern fitness and workout platform.',
            longDescription:
                'FITNOVA is a fitness application concept focused on modern user experience and fitness-related digital services.',
            technologies: [
                'Next.js',
                'TypeScript',
                'Tailwind CSS',
                'Supabase'
            ],
            featured: false,
            githubUrl: 'https://github.com/',
            liveUrl: '',
            image: 'images/projects/fitnova.jpg',
            status: 'In Progress'
        }

    ];

    // Reactive Project State

    private readonly projectsState = signal<Project[]>(
        this.projectData
    );

    readonly projects = this.projectsState.asReadonly();

    readonly featuredProjects = computed(() =>
        this.projects().filter(project => project.featured)
    );

    // Skill Data

    private readonly skillData: Skill[] = [

        {
            name: 'HTML5',
            category: 'Frontend',
            level: 90,
            experience: 'Advanced'
        },

        {
            name: 'CSS3',
            category: 'Frontend',
            level: 85,
            experience: 'Advanced'
        },

        {
            name: 'JavaScript',
            category: 'Frontend',
            level: 80,
            experience: 'Intermediate'
        },

        {
            name: 'TypeScript',
            category: 'Frontend',
            level: 75,
            experience: 'Intermediate'
        },

        {
            name: 'Angular',
            category: 'Frontend',
            level: 65,
            experience: 'Learning'
        },

        {
            name: 'React',
            category: 'Frontend',
            level: 75,
            experience: 'Intermediate'
        },

        {
            name: 'C#',
            category: 'Backend',
            level: 85,
            experience: 'Advanced'
        },

        {
            name: 'ASP.NET Core',
            category: 'Backend',
            level: 80,
            experience: 'Intermediate'
        },

        {
            name: 'Node.js',
            category: 'Backend',
            level: 65,
            experience: 'Learning'
        },

        {
            name: 'SQL Server',
            category: 'Database',
            level: 80,
            experience: 'Intermediate'
        },

        {
            name: 'PostgreSQL',
            category: 'Database',
            level: 65,
            experience: 'Learning'
        }

    ];

    private readonly skillsState = signal<Skill[]>(
        this.skillData
    );

    readonly skills = this.skillsState.asReadonly();

    // Project Filtering

    getProjectsByCategory(category: string): Project[] {

        if (category === 'All') {
            return this.projects();
        }

        return this.projects().filter(
            project => project.category === category
        );

    }

    // Project Details

    getProjectById(id: number): Project | undefined {

        return this.projects().find(
            project => project.id === id
        );

    }

    // Skills Filtering

    getSkillsByCategory(category: string): Skill[] {

        return this.skills().filter(
            skill => skill.category === category
        );

    }

}