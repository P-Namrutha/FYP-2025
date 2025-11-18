import { Component, OnInit } from '@angular/core';
import { Result_Analysis } from '../../models/defect.model';
import { HighlightDefectComponent } from '../../components/highlight-defect/highlight_defect.component';
import {NgClass, PercentPipe, TitleCasePipe} from '@angular/common';

@Component({
  selector: 'results-page',
  standalone: true,
  imports: [HighlightDefectComponent, NgClass, TitleCasePipe, PercentPipe],
  template: `
    <div class="min-h-screen bg-gray-50 p-6">
      <div class="max-w-6xl mx-auto">
        <h1 class="text-3xl font-bold mb-6">Analysis Results</h1>

        <div *ngIf="result; else noData" class="grid md:grid-cols-2 gap-8">
          <div>
            <h2 class="text-xl font-semibold mb-4">Detected Image</h2>
            <image-defect-highlight
              [imageUrl]="result.imageUrl"
              [defects]="result.defects"
            ></image-defect-highlight>
          </div>

          <div>
            <h2 class="text-xl font-semibold mb-4">Defect Summary</h2>
            <div class="bg-white p-6 rounded-lg shadow">
              <p class="text-lg mb-4">
                <strong>Overall Status:</strong>
                <span [ngClass]="{
                  'text-green-600': result.overallSeverity === 'clean',
                  'text-yellow-600': result.overallSeverity === 'minor',
                  'text-orange-600': result.overallSeverity === 'moderate',
                  'text-red-600': result.overallSeverity === 'severe'
                }">
                  {{ result.overallSeverity | titlecase }}
                </span>
              </p>

              <h3 class="font-medium mt-4 mb-2">Detected Defects:</h3>
              <ul class="space-y-2">
                <li *ngFor="let d of result.defects" class="flex justify-between text-sm">
                  <span>{{ d.type | titlecase }} ({{ d.severity }})</span>
                  <span class="text-gray-500">{{ d.confidence | percent }}</span>
                </li>
                <li *ngIf="result.defects.length === 0" class="text-green-600">
                  No defects detected!
                </li>
              </ul>
            </div>

            <button
              routerLink="/analyze"
              class="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded"
            >
              Analyze Another Image
            </button>
          </div>
        </div>

        <ng-template #noData>
          <p class="text-red-600">No analysis data found. Please upload an image first.</p>
        </ng-template>
      </div>
    </div>
  `
})
export class ResultsComponent implements OnInit {
  result: Result_Analysis = {} as any;

  ngOnInit() {
    const data = sessionStorage.getItem('analysisResult');
    if (data) {
      try {
        this.result = JSON.parse(data);

        // Safely set imageUrl with fallback (no ! needed)
        if (!this.result.imageUrl) {
          this.result!.imageUrl = sessionStorage.getItem('lastImage') || '';
        }
      } catch (error) {
        console.error('Failed to parse analysis result:', error);
      }
    }
  }
}
