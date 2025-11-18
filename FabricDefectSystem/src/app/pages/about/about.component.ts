import { Component } from '@angular/core';

@Component({
  selector: 'about-page',
  standalone: true,
  template: `
    <div class="min-h-screen bg-white p-6">
      <div class="max-w-4xl mx-auto prose">
        <h1 class="text-4xl font-bold mb-6">How It Works</h1>

        <h2>1. Image Processing</h2>
        <p>Uploaded images are preprocessed with contrast enhancement, noise reduction, and normalization to improve detection accuracy.</p>

        <h2>2. AI Model (Reinforcement Learning)</h2>
        <p>The core model is trained using reinforcement learning with human feedback (RLHF). It learns to:</p>
        <ul>
          <li>Accurately classify defect types</li>
          <li>Estimate severity levels</li>
          <li>Localize defects with bounding boxes</li>
        </ul>

        <h2>3. Continuous Improvement</h2>
        <p>Every analysis contributes to model retraining, making it smarter over time.</p>
      </div>
    </div>
  `
})
export class AboutComponent {}
