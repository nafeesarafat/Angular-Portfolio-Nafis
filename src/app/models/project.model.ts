export interface Project {

    id: number;

    title: string;

    category: string;

    description: string;

    longDescription: string;

    technologies: string[];

    featured: boolean;

    githubUrl: string;

    liveUrl: string;

    image: string;

    status: 'Completed' | 'In Progress' | 'Coming Soon';

}