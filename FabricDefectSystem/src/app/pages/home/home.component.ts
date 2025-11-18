import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'home-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div class="max-w-4xl text-center">
        <h1 class="text-5xl font-bold text-gray-800 mb-6">
          Fabric Defect Detection
        </h1>
        <p class="text-xl text-gray-600 mb-10">
          Detect tears, holes, stains, and more with advanced machine learning.
          Trained using reinforcement learning for continuous improvement.
        </p>
        <button
          routerLink="/analyze"
          class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-lg text-lg shadow-lg transition"
        >
          Start Analysis
        </button>
      </div>
    </div>
  `
})
export class HomePageComponent {
  constructor(private router: Router) {}

  goToAnalysis() {
    this.router.navigate(['/analyze']);
  }
}
