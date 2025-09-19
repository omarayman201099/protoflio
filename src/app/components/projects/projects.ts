import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  activeTab: string = 'projects'; // التبويب المفتوح افتراضياً

  setActive(tab: string) {
    this.activeTab = tab;
  }




projects = [
  {
    title: 'Mealify',
    description: 'Description 1',
    link: 'https://omarayman201099.github.io/Mealify/',
   image: 'assets/projects-photo/Screenshot-2025-09-19-171646.png',
    tags: ['Angular', 'TypeScript', 'Frontend']
  },
  {
    title: 'Mealify',
    description: 'Description 1',
    link: 'https://omarayman201099.github.io/Mealify/',
   image: 'assets/projects-photo/Screenshot-2025-09-19-171646.png',
    tags: ['Angular', 'TypeScript', 'Frontend']
  },
  {
    title: 'Mealify',
    description: 'Description 1',
    link: 'https://omarayman201099.github.io/Mealify/',
   image: 'assets/projects-photo/Screenshot-2025-09-19-171646.png',
    tags: ['Angular', 'TypeScript', 'Frontend']
  },

];




// Example Tech Stack Array
techStack = [
  {
    name: 'Angular',
    icon: 'assets/icons/angualr.svg'
  },
  {
    name: 'TypeScript',
    icon: 'assets/icons/typescript-svgrepo-com.svg'
  },
  {
    name: 'Tailwind Css',
    icon: 'assets/icons/taliwand.svg'
  },
  {
    name: 'Bootstrap',
    icon: 'assets/icons/bootstrap.svg'
  },
  {
    name: 'css',
    icon: 'assets/icons/css.svg'
  },
  {
    name: 'JavaScript',
    icon: 'assets/icons/js.svg'
  },
  {
    name: 'HTML',
    icon: 'assets/icons/html.svg'
  }
];






}
