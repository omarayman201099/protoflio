import { Component,AfterViewInit  } from '@angular/core';
import { AnimationOptions ,LottieComponent } from 'ngx-lottie';
import Typewriter from 'typewriter-effect/dist/core';
@Component({
  selector: 'app-hero',
  imports: [LottieComponent],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {

  ngAfterViewInit() {
    const typewriter = new Typewriter(document.getElementById('typewriter'), {
      loop: true,          // عشان يكرر الكتابة
      delay: 75,           // سرعة الكتابة
    });


      typewriter
        .typeString('Welcome to my Portfolio')
        .pauseFor(1500)
        .deleteAll()
        .typeString('I am a Frontend Developer')
        .pauseFor(1500)
        .deleteAll()
        .pauseFor(1500)
        .start();
    }

 options: AnimationOptions = {
    path: '/assets/XcnEYeSsTX.json', // مكان الملف
    loop: true,
    autoplay: true,
  };
}

