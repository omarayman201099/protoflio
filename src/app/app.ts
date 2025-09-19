import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxParticlesModule } from '@tsparticles/angular';

import { AboutComponent } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { Navbar } from './components/navbar/navbar';
import { Projects } from './components/projects/projects';
import { CommonModule } from '@angular/common';
import { BackgroundComponent } from './components/background/background';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NgxParticlesModule,
    Navbar,
    Hero,
    AboutComponent,
    Projects,
    Contact,
    Footer,
    CommonModule,
    BackgroundComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
}
