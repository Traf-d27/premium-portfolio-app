import { Project } from '../components/ProjectCard';

export interface ProjectData extends Project {
  category: string;
}

export const ProjectsData: ProjectData[] = [
  {
    id: '1',
    title: 'E-Commerce Mobile App',
    description: 'A full-featured e-commerce application built with React Native, Redux, and Firebase. Features real-time inventory tracking and secure payment gateways.',
    techStack: ['React Native', 'Firebase', 'Redux', 'Stripe'],
    imageUrl: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=800&auto=format&fit=crop',
    category: 'Mobile'
  },
  {
    id: '2',
    title: 'Finance Dashboard',
    description: 'A responsive web dashboard for visualizing financial metrics, integrating d3.js for interactive charts and a Node.js backend.',
    techStack: ['React', 'TypeScript', 'Node.js', 'D3.js'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    category: 'Web'
  },
  {
    id: '3',
    title: 'Distributed Message Queue',
    description: 'A highly available distributed message queue system written in Java and Python to handle high-throughput microservices communication.',
    techStack: ['Java', 'Python', 'Redis', 'Docker'],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
    category: 'Backend'
  },
  {
    id: '4',
    title: 'AI Image Generator',
    description: 'Implemented a diffusion model pipeline wrapping around stable diffusion APIs, complete with a clean UI for prompt engineering.',
    techStack: ['React', 'Python', 'FastAPI', 'Tailwind'],
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop',
    category: 'Featured'
  }
];

export const ProjectCategories = ['All', 'Featured', 'Mobile', 'Web', 'Backend'];
