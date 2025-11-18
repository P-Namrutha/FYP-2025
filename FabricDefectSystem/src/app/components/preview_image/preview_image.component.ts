import { Component, Input } from '@angular/core';

@Component({
  selector: 'upload-image-preview',
  standalone: true,
  template: `
    <div class="border-2 border-dashed rounded-xl p-4">
      <img [src]="imageUrl" alt="Preview" class="max-w-full h-auto rounded" />
    </div>
  `
})
export class PreviewImageComponent {
  @Input() imageUrl: string|null = null;

}
