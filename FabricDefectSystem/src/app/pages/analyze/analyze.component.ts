import { Component } from '@angular/core';
import { Upload_imageService } from '../../services/upload_image.service';
import { Analysis_defectService } from '../../services/analysis_defect.service';
import { Router } from '@angular/router';
import { PreviewImageComponent } from '../../components/preview_image/preview_image.component';
import { LoadingImageComponent } from '../../components/loading_preview/loading_preview.component';

@Component({
  selector: 'analyze-page',
  standalone: true,
  imports: [PreviewImageComponent, LoadingImageComponent],
  template: `
    <div class="min-h-screen bg-gray-50 p-6">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-bold mb-8">Upload Image for Analysis</h1>

        <input
          #fileInput
          type="file"
          accept="image/*"
          (change)="onFileSelected($event)"
          class="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 p-3"
        />

        <div *ngIf="previewUrl" class="mt-6">
          <upload-image-preview [imageUrl]="previewUrl"></upload-image-preview>
        </div>

        <button
          *ngIf="previewUrl && !analyzing"
          (click)="analyze()"
          class="mt-6 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg"
        >
          Analyze Image
        </button>

        <app-loading-spinner *ngIf="analyzing"></app-loading-spinner>
      </div>
    </div>
  `
})
export class AnalyzeComponent {
  previewUrl: string | null = null;
  analyzing = false;
  private file: File | null = null;

  constructor(
    private fileUpload: Upload_imageService,
    private analysis: Analysis_defectService,
    private router: Router
  ) {}

  onFileSelected(event: any) {
    this.file = event.target.files[0];
    if (this.file) {
      this.fileUpload.toBase64(this.file).then(url => this.previewUrl = url);
    }
  }

  analyze() {
    if (!this.previewUrl) return;
    this.analyzing = true;

    this.analysis.analyze(this.previewUrl).subscribe(result => {
      this.analyzing = false;
      sessionStorage.setItem('analysisResult', JSON.stringify(result));
      this.router.navigate(['/results']);
    });
  }
}
